# TSIS #01 — Vibe-Coded Personal Website
## Task 4. Vibe-Coded Implementation

**Student:** Asset Nurdilla · Information Systems, KBTU
**AI tool:** Claude Code (desktop app, Code tab), model **Claude Opus 5.5** (`claude-opus-5-5`)
**Date of first generation:** 28.11.2026

---

## 1. Initial Prompt and First Usable Output

### 1.1 How the first version was generated

The first version was **not** generated from a one-line request. Requirements (T1), the privacy rules (T2) and the design (T3) were written first. The AI assistant then generated the code *from those documents*, which is the context-engineering approach required in T7.

**Exact prompts sent to the assistant (in order):**

| # | Exact prompt | What it produced |
|---|--------------|------------------|
| P1 | *(attached the TSIS #01 PDF)* `делаем б1 англсииски` | T1 requirements baseline (the assistant read "б1" as task T1 and said so) |
| P2 | `Yes, do T2` | T2 content, privacy and ethics review |
| P3 | `все сделай` | T3 design + UML, then the first full version of the site, tests and docs |

> ⚠️ **Honest note for the report:** P1–P3 are short. The assistant made up for this by reading the full assignment PDF and the already-written T1/T2/T3 documents before writing code. In your own report, say this openly, and add the better prompt below as the template you will use from now on (T7 asks for context engineering).

### 1.2 Context-engineered prompt (template for next iterations)

```
ROLE: You are a senior front-end engineer working in my repository.
CONTEXT:
- Read AGENTS.md first; follow its conventions and acceptance criteria.
- Requirements: docs/T1_Requirements_and_Agile_Plan.md (FR-01..FR-12, NFR-01..NFR-09, AC-01..AC-17).
- Privacy rules: docs/T2_Content_Privacy_and_Ethics.md §2 (never publish omitted/private data).
- Design: docs/T3_Design_and_UML.md (sitemap, wireframes, DD-01..DD-05).
- Repository map: site/*.html (structure), site/assets/js/lang/{en,ru,kk}.js (content),
  site/assets/js/i18n.js + main.js (behaviour), site/assets/css/style.css (presentation).
TASK: <one specific change, e.g. "add a Certificates group to activities.groups">
CONSTRAINTS: static HTML/CSS/JS only; no innerHTML; keys identical in all three dictionaries;
  no external requests; WCAG AA contrast; works at 360 px; respects prefers-reduced-motion.
DONE WHEN: `node tests/check.mjs` passes and the affected acceptance criteria still hold.
OUTPUT: list of changed files, then the diff, then how you verified it.
```

### 1.3 First usable output

The first usable output is the `site/` folder in the commit *"feat: trilingual static site …"*. The Git repository was created after the first working session, so this commit already contains the fixes for DEF-01 … DEF-04 (described in T6 §6). From now on, every change gets its own commit. The first generated version already had:

- 8 pages with a shared header, nav, language switch and footer
- `i18n.js` with detection order URL → localStorage → browser → English
- `main.js` with data-driven rendering of timeline, cards, groups and projects
- 3 dictionaries with identical keys and `[placeholders]` for personal facts
- `.htaccess` with HTTPS redirect, 404 page and security headers

Two defects were found when it was tested in the browser (DEF-01, DEF-02 in T6). Both were fixed before the next commit.

---

## 2. Code Quality

| Requirement from the brief | How it is met |
|----------------------------|---------------|
| Semantic HTML | `header`, `nav[aria-label]`, `main#main`, `section[aria-labelledby]`, `footer`, ordered list for the timeline, one `h1` per page, skip link |
| Maintainable CSS | One file split into 8 numbered sections; design tokens (`--paper`, `--ink`, `--accent`, type scale `--step-*`, spacing `--space-*`) at the top; dark mode only overrides tokens |
| Appropriate JavaScript | Two small IIFE modules with no globals except `window.SiteI18n`; no dependencies; ES5-style syntax that runs without a build step |
| Content separate from presentation | All text lives in `lang/*.js`. The HTML holds only keys and the English fallback. Lists are rendered from data (DD-03). |
| Security in code | No `innerHTML`/`eval`; `textContent` only; project links rendered only if they match `^https://`; `?lang=` checked against a whitelist |

---

## 3. Repository

- **Hosting:** GitHub, public repository: `https://github.com/AssetNurdila/tsis01-personal-website` (release tag `v1.0`)
- **Required files:** `README.md` (overview, commands, deployment), `AGENTS.md` (scope, commands, conventions, acceptance criteria), `LICENSES.md`
- **Commit style:** Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:`). One logical change per commit.

To view the history:

```bash
git log --oneline
```

---

## 4. Inspection of Generated Files

Every generated file was read and checked against this list before the commit:

| Check | Result |
|-------|--------|
| Unused code | None. Every function in `main.js` and `i18n.js` is called. An `initYear` helper is used by the footer. |
| Placeholder text | Intentional `[placeholders]` remain only where personal facts are needed. `tests/check.mjs` reports them (A9) and `--release` fails until they are replaced. |
| Fabricated claims | The AI did **not** invent subjects, achievements or skills. The only filled-in facts are KBTU's name and city, and the Software Engineering course with this website as its project, which are true for this assignment. |
| Exposed secrets | None. No keys, tokens or passwords in the repository (automated check A7). Hosting credentials are never stored in files. |
| Unnecessary packages | None. No `package.json`, no CDN, no framework. `tests/check.mjs` uses only built-in Node modules. |
| Generator scripts | The one-off script that produced the 8 HTML files was **not** committed. The HTML files are now the source of truth and are edited directly. |
