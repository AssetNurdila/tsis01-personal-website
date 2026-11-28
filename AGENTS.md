# AGENTS.md — instructions for AI coding agents

You are working on a **static, trilingual (kk / ru / en) personal portfolio website** for a KBTU student. It is hosted on InfinityFree (Apache, free plan) and served over HTTPS.

## Scope

- **In scope:** the 8 pages in `site/`, the styles, the two scripts, the three dictionaries, `.htaccess`, `tests/check.mjs` and `docs/`.
- **Out of scope:** login/authentication, databases, server-side code (PHP), contact forms, analytics, cookies, external fonts or CDNs, npm packages, build tools. See EX-01…EX-07 in `docs/T1_Requirements_and_Agile_Plan.md`.

## Repository map

- `site/*.html` holds **structure only**. All visible text uses `data-i18n="section.key"`, and the English fallback text is written inside the element.
- `site/assets/js/lang/{en,ru,kk}.js` holds **all content**. The three files must have identical keys and identical array lengths.
- `site/assets/js/i18n.js`: detection (`?lang=` → localStorage `site-lang` → browser → `en`), `t()`, `setLang()`, the `i18n:change` event.
- `site/assets/js/main.js`: menu, `aria-current`, collection renderers (`timeline`, `cards`, `groups`, `projects`), reveal, e-mail assembly.
- `site/assets/css/style.css`: design tokens at the top. Use variables; do not hard-code colours.

## Commands

| Purpose | Command |
|---------|---------|
| Local preview | `python3 -m http.server 8765 --directory site` |
| Checks | `node tests/check.mjs` |
| Release gate | `node tests/check.mjs --release` (must exit 0) |

## Conventions

1. **Never use `innerHTML`, `outerHTML`, `eval` or `document.write`.** Build DOM nodes with `createElement` and set text with `textContent`.
2. Every new text string must get a key in **all three** dictionaries in the same position. Kazakh text must use the correct letters (ә ғ қ ң ө ұ ү һ і).
3. Every page keeps: `<html lang>`, `<meta charset="utf-8">`, viewport, translated `<title>` and description, a skip link, exactly one `<h1>`, the 7-item nav with `data-nav`, the language switch, and the footer.
4. External links: `https://` only, plus `target="_blank" rel="noopener noreferrer"` and a visually hidden "(opens in a new tab)" text.
5. Images need translated `alt` via `data-i18n-attr="alt:…"`.
6. Colours used for text must reach a contrast of at least 4.5:1. `--gold` is for decoration only.
7. Animations must respect `prefers-reduced-motion`.
8. Do **not** invent facts about the student. Leave `[placeholders]` for anything you do not know.
9. Do not add personal data that is classified as private or omitted in `docs/T2_Content_Privacy_and_Ethics.md` (phone, address, IIN, student ID, grades, documents).
10. No inline `<script>` or `style=""` attributes: the Content-Security-Policy in `.htaccess` only allows files from the site itself.
11. On every release raise the `?v=` number on all CSS/JS links in the 8 pages (e.g. `?v=1.1` → `?v=1.2`), otherwise returning visitors keep the cached old files for 7 days.

## Acceptance criteria

A change is done when:

- `node tests/check.mjs` passes (A1–A8 PASS; A9 may WARN until release).
- AC-01…AC-17 in T1 still hold. In particular, switching language keeps the visitor on the same page, the layout has no horizontal scroll at 360 px, and the menu works with mouse, touch, keyboard and Escape.
- No new console errors appear.
- Any new reused asset or library is added to `LICENSES.md` and T3 §6.
