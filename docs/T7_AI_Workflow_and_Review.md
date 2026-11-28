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
| E-7 | [date] | **Content** | *(your next prompt: use the context-engineered template in T4 §1.2 to polish your real text and translations)* | | | | |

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
**My verification:** I must open each file at the cited place and confirm the evidence myself before accepting. *(Tick the boxes once you have done this.)*

| ID | Finding (suggestion) | Decision | Reason and evidence | Verified by me |
|----|----------------------|----------|--------------------|----------------|
| REV-01 | `main.js`: `matchMedia(...).addEventListener` does not exist in Safari < 14; the menu script would throw | ✅ **Accepted** | NFR-08 requires older iOS to work. Added an `addListener` fallback. | ☐ |
| REV-02 | `main.js`: on first load in RU/KZ the menu button's `aria-label` stays English, because the first `i18n:change` fires before `initMenu()` registers its listener | ✅ **Accepted** | Reproduced: label was "Open menu" on a Russian page. After the fix: "Открыть меню". | ☐ |
| REV-03 | Language buttons read as "ҚАЗ / РУС / ENG" by screen readers; give them full names | ✅ **Accepted** | Added `aria-label="Қазақша" / "Русский" / "English"` to all 8 pages (each in its own language, with the matching `lang`). | ☐ |
| REV-04 | Add `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` | ✏️ **Corrected** | HSTS is good, but `includeSubDomains`/`preload` are wrong here: the parent domain (`freedev.app`) is shared by many users and cannot be preloaded by me. I used `max-age=31536000` only. | ☐ |
| REV-05 | Load a Google Font (e.g. Inter) for nicer typography | ❌ **Rejected** | It would send every visitor's IP to a third party (privacy, NFR-04), break the CSP `default-src 'self'`, add weight (NFR-06) and need licence tracking. The system font stack supports Kazakh letters (T-15). | ☐ |
| REV-06 | Replace the 8 duplicated headers with a JavaScript-injected header | ❌ **Rejected** | Without JS the site would lose its navigation (graceful failure, T6 §5). The trade-off is already documented as DD-02. | ☐ |

Requirement met: **≥ 3 accepted** (REV-01, 02, 03), **≥ 1 corrected** (REV-04), **≥ 1 rejected** (REV-05, REV-06), each with reasons and evidence.

---

## 3. My Evaluation of the AI Workflow

*(Write this in your own words. The prompts below help you write a real evaluation, not a generic one.)*

- **What the AI did well:** [e.g. turning the assignment PDF into structured, traceable IDs; writing semantic, safe code; finding its own defects by testing in a real browser]
- **Where it was wrong or risky:** [e.g. the ambiguous first prompt; generic placeholders; the visibility bug it introduced and then had to fix; suggestions like Google Fonts that conflicted with my privacy requirement]
- **What I verified myself:** [list the files you read line by line, the tests you re-ran, the translations you checked]
- **How context engineering changed the results:** short prompts worked only because the AI could read the PDF and the earlier documents. For the next iterations I use the template in T4 §1.2.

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
