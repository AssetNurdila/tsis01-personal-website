# TSIS #01 — Vibe-Coded Personal Website
## Task 6. Testing, Security and Quality Improvement

**Student:** Asset Nurdilla · Information Systems, KBTU
**Test environment (local):** macOS, Python `http.server` on `localhost:8765`, Chromium-based browser pane in the Claude desktop app, Node.js v20.20.2
**Test date (local run):** 28.11.2026

Result legend: ✅ PASS · ❌ FAIL · ⚠️ WARN · ⬜ PENDING (must be run by me, usually on the deployed site)

> Only tests that were really executed are marked PASS. Deployed-site, cross-browser and human tests are PENDING until you run them. Never mark a test PASS without evidence.

---

## 1. Test Cases

| ID | Area | Test steps | Expected result | Actual result | Status |
|----|------|-----------|-----------------|---------------|--------|
| T-01 | Navigation | Open each of the 7 pages; check the menu has 7 links with `data-nav`; check that every internal link and asset resolves (A3, A4) | All pages reachable in 1 click; no broken links | A3 and A4 PASS for 8 pages | ✅ |
| T-02 | Language switching | On `education.html` in RU, click **ҚАЗ** | All text, `<title>` and the timeline change to Kazakh; URL stays `/education.html` | Title became "Білім — [Атыңыз]", timeline in Kazakh, path unchanged | ✅ |
| T-03 | Language persistence | After T-02, reload the page | Page opens in Kazakh | `localStorage.site-lang = "kk"`, page reopened in Kazakh | ✅ |
| T-04 | `lang` attribute | Check `<html lang>` after T-02 | `kk` | `kk` | ✅ |
| T-05 | Translation completeness | `node tests/check.mjs` → A1, A2 | Identical keys in KZ/RU/EN; all used keys exist | PASS / PASS | ✅ |
| T-06 | Responsive layout | Load all 7 pages at 360 × 740 px; compare `scrollWidth` with `clientWidth` | No horizontal scroll | 356 = 356 on all 7 pages | ✅ |
| T-07 | Mobile menu | At 360 px: tap ☰ → menu opens; press Escape → closes and focus returns to button; tap a link → menu closes | Works as described (AC-12) | `aria-expanded` true → false; focus on `.menu-toggle`; link click closes | ✅ |
| T-08 | Keyboard and focus | On `contact.html` press Tab once | Skip link appears with visible outline | Skip link focused, outline `solid`, moved into view | ✅ |
| T-09 | Alt text | A5 | Every `<img>` has translated alt | PASS | ✅ |
| T-10 | Links | A6 (external links HTTPS + `noopener`) | No unsafe links | PASS | ✅ |
| T-11 | Privacy | A7 scans for phone, IIN, password, keys, address words | None found | PASS | ✅ |
| T-12 | Security of rendering | A8: no `innerHTML`/`eval`/`document.write` | None | PASS | ✅ |
| T-13 | Error handling: missing key | In console: `SiteI18n.t('does.not.exist')` | Returns the key, logs a warning, no crash | Returned `"does.not.exist"` | ✅ |
| T-14 | Error handling: storage blocked | Make `localStorage.setItem` throw, then switch to KZ | Switch still works | Switched, `lang = kk` | ✅ |
| T-15 | Kazakh/Cyrillic glyphs | Visual check of ә ғ қ ң ө ұ ү һ і in light and dark mode | No boxes or wrong letters | Correct locally | ✅ local · ✅ deployed (Education page in KZ, 28.11.2026) |
| T-16 | Themes | View in light and dark colour scheme | Readable in both | Verified with screenshots | ✅ |
| T-17 | Console errors | Read browser console on all tested pages | No errors | "No console logs" | ✅ |
| T-18 | Placeholders | A9 / `--release` | No `[...]` left | First run: 54–55 placeholders per dictionary (WARN). After the content was filled in: 0, `--release` exits 0 | ✅ |
| T-19 | Forms | — | The site has **no forms** by design (EX-04). Contact is via links; test T-23 covers them. | N/A | — |
| T-20 | HTTPS (deployed) | Open `http://<subdomain>` | Redirects 301 to `https://`; padlock shown | `http://assetnurdilla.site.je/` opened as `https://assetnurdilla.site.je/`; HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy headers present | ✅ |
| T-21 | 404 (deployed) | Open `https://<subdomain>/nope` | Custom 404 page in the current language with link to Home | `/does-not-exist-xyz` → HTTP 404 with the custom page in Russian, link to `/index.html` | ✅ |
| T-22 | Assets (deployed) | DevTools → Network on every page | No 404 responses for CSS/JS/SVG | All 17 files (8 pages, CSS, 2 scripts, 4 dictionaries, 2 SVG) return 200 with UTF-8; network log of real page loads shows only 200 | ✅ |
| T-23 | Contact links (deployed) | Click e-mail and GitHub | Mail client opens with the correct address; profiles open in a new tab | `mailto:a_nurdilla@kbtu.kz` built correctly; GitHub link `https://github.com/AssetNurdila` opens in a new tab with `noopener noreferrer`. Opening the mail client itself: check manually | ✅ |
| T-24 | Lighthouse | Chrome DevTools → Lighthouse (mobile) on Home and Projects | Accessibility ≥ 90, Performance ≥ 85 | 04.12.2026, live site, mobile. **Home:** Accessibility 100, Best Practices 100, SEO 100. **Projects:** Accessibility 98 (heading order → DEF-08), Best Practices 100, SEO 100. Performance measured with a Chrome performance trace (Slow 4G, 4× CPU slowdown): LCP 0.70 s, CLS 0.00 ("good" limits: 2.5 s and 0.1). Lighthouse also warned that InfinityFree's anti-bot redirect (`?i=1` → `?i=2`) happens before the page loads. | ✅ |
| T-25 | Cross-browser | Chrome, Firefox, Safari/iOS, Android Chrome | Same layout and behaviour | 04.12.2026, live site. **Chromium** (Chrome + the app's browser): ✅. **WebKit, the Safari engine** (macOS WKWebView): Home KZ, Education RU, Projects UZ, Contact EN at 360 px and 1280 px. Results: correct `lang` and title, 1 `<h1>`, 7 nav links, translated menu label, no horizontal scroll ✅. **Real iPhone 15 Pro Max** (iOS Safari, during T-26): all 6 tasks worked ✅. **Firefox and a real Android phone: not tested.** | ⚠️ partial |
| T-26 | User test | Another person completes the tasks in §4 | All tasks done in ≤ 2 clicks without help | 04.12.2026, live site, iPhone 15 Pro Max. The participant (Feruza) did all 6 tasks without help, in 1–2 clicks each, and had no questions (§4) | ✅ |

**Executed so far:** 25 tests with real results: T-01 … T-18 locally, and T-20 … T-26 on the deployed site. That is above the 12 required, and it covers navigation, language switching, responsive layout, links, accessibility, performance, error handling, security, two browser engines, a real iPhone and a test with another person. **Still open:** the Firefox and Android parts of T-25.

---

## 2. Automated Checks (`tests/check.mjs`)

Output of `node tests/check.mjs --release` on 28.11.2026 (after content, Uzbek added; A1–A2 cover KZ, RU, EN, UZ):

```
A1   PASS  All dictionaries (KZ, RU, EN, UZ) have identical keys and list lengths
A2   PASS  Every translation key used by pages and scripts exists in KZ, RU, EN and UZ
A3   PASS  Every page has lang, UTF-8, viewport, title, description, one h1, skip link, menu and language switch
A4   PASS  All internal links and assets exist (no broken links / missing assets)
A5   PASS  All images have translated alternative text
A6   PASS  External links use HTTPS and rel="noopener noreferrer"
A7   PASS  No phone numbers, IIN, passwords, keys or addresses in published files
A8   PASS  Scripts do not use innerHTML, eval or document.write (XSS-safe rendering)
A9   PASS  No placeholder text left ([...])
9 passed, 0 warning(s), 0 failed
```

Re-run it after every change and before deployment.

---

## 3. Requirements Traceability Matrix

| AC | User story | Requirement(s) | Test(s) | Result |
|----|-----------|----------------|---------|--------|
| AC-01 | US-01 | FR-01 | T-01, T-06 (visual on desktop screenshot) | ✅ |
| AC-02 | US-01 | FR-01, FR-10 | T-01 | ✅ |
| AC-03 | US-02 | FR-02 | T-02 | ✅ |
| AC-04 | US-02 | FR-03 | T-03 | ✅ |
| AC-05 | US-02 | FR-02, NFR-03 | T-04, A3 | ✅ |
| AC-06 | US-03 | FR-04, NFR-04 | T-01, T-11, T-18 | ✅ |
| AC-07 | US-04 | FR-05 | T-05, T-18 | ✅ |
| AC-08 | US-04 | FR-07 | T-10, T-23 | ✅ (live: "Source code" opens the GitHub repo in a new tab, 29.11.2026) |
| AC-09 | US-05 | FR-06 | T-01 (three titled groups render) | ✅ |
| AC-10 | US-05 | FR-08 | T-01 | ✅ |
| AC-11 | US-06 | NFR-01 | T-06 | ✅ |
| AC-12 | US-06 | FR-10 | T-07 | ✅ |
| AC-13 | US-07 | FR-09, NFR-04 | T-11, T-23 | ✅ |
| AC-14 | US-07 | FR-09 | T-01 (privacy section present in 3 languages, A2) | ✅ |
| AC-15 | US-08 | NFR-03 | T-08, T-07 | ✅ |
| AC-16 | US-08 | NFR-03 | T-09 | ✅ |
| AC-17 | US-09 | FR-11 | T-21 | ✅ |

Non-functional requirements:

| NFR | Test(s) | Result |
|-----|---------|--------|
| NFR-01 Responsiveness | T-06, T-07 | ✅ |
| NFR-02 Usability (≤ 2 clicks) | T-01, T-26 | ✅ structure · ✅ user test: 6/6 tasks in 1–2 clicks (T-26) |
| NFR-03 Accessibility | T-08, T-09, T-24 | ✅ manual · ✅ Lighthouse 100 / 98 |
| NFR-04 Privacy | T-11 | ✅ |
| NFR-05 Security | T-10, T-12, T-20, §5 | ✅ |
| NFR-06 Performance | T-24 (all files in `site/` together ≈ 91 KB uncompressed, far below the 1.5 MB budget) | ✅ LCP 0.70 s, CLS 0 |
| NFR-07 Maintainability | A1, code review §5 of T7 | ✅ |
| NFR-08 Compatibility | T-25 | ✅ Chromium, WebKit, real iPhone · ⬜ Firefox, Android |
| NFR-09 Localisation | T-05, T-15 | ✅ local · ✅ deployed (Education page in KZ, 28.11.2026) |

---

## 4. Manual User Testing (with another person)

**Participant:** Feruza (first name only) · **Date:** 04.12.2026 · **Device:** iPhone 15 Pro Max, live site https://assetnurdilla.site.je

Give these tasks without help and write down what happens:

| # | Task | Clicks | Success? | Comments / problems seen |
|---|------|--------|----------|--------------------------|
| 1 | Switch the site to Kazakh | 1–2 | ✅ | No questions |
| 2 | Find which school I attended | 1–2 | ✅ | No questions |
| 3 | Find one of my projects and open its link | 1–2 | ✅ | No questions |
| 4 | Find out how to contact me | 1–2 | ✅ | No questions |
| 5 | Find what data the site collects about you | 1–2 | ✅ | No questions |
| 6 | On a phone: open the menu and go to Plans | 1–2 | ✅ | No questions |

**Result:** 6/6 tasks done without help, each in 1–2 clicks. This meets NFR-02 (≤ 2 clicks). The participant reported nothing to change.

---

## 5. Security and Dependability Review

| Area | Status | Evidence |
|------|--------|----------|
| HTTPS | `.htaccess` forces a redirect to HTTPS and sends HSTS (`max-age=31536000`) | ✅ verified on the live site (T-20) |
| Input validation | The only input is `?lang=`, which is checked against the whitelist `kk/ru/en` and never written into the page. Project links render only if they match `^https://`. No forms. | Code review: `i18n.js isSupported()`, `main.js isSafeUrl()` |
| XSS | All dynamic text uses `textContent`; CSP `script-src 'self'` blocks inline or injected scripts | A8 PASS; CSP header in `.htaccess` |
| Secret handling | No secrets in code (A7). Hosting/FTP passwords are kept in a password manager and never in the repo, report or `04_Demo.txt`. | A7 PASS |
| Authentication | Not used (EX-01), so there is no login to attack | — |
| Graceful failure | Missing key → English or key fallback (T-13); storage blocked → still works (T-14); JS off → English text and a `<noscript>` note; i18n failure → page shown after 1.5 s; custom 404 | T-13, T-14 |
| Clickjacking / sniffing | `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `frame-ancestors 'self'` | `.htaccess` |
| Backup of source files | Git repository on GitHub + local copy. The site can be redeployed from `site/` at any time. | ✅ https://github.com/AssetNurdila/tsis01-personal-website (tags `v1.0`, `v1.1`) |

---

## 6. Defects Found and Corrected

| ID | Found by | Description | Severity | Fix | Verified |
|----|----------|-------------|----------|-----|----------|
| DEF-01 | Browser test T-02/T-03 | After reloading the page in KZ or RU, the timeline/project items stayed invisible (`opacity: 0`). They were rendered while the body was hidden, and the IntersectionObserver never reported them. | **High**: content missing | `observeReveal()` now marks items already in the viewport as visible on the next animation frame and observes only items below the fold | Reloaded `projects.html` in KZ → opacity `1` on all items ✅ |
| DEF-02 | Browser test T-07 at 360 px | The menu button wrapped onto its own line under the name, so the header looked broken | Medium: layout | Below 600 px: name and ☰ on row 1, full-width language switch on row 2 | Screenshot at 360 px ✅ |
| DEF-03 | Agentic review REV-02 | On first load in RU/KZ the menu button's screen-reader label stayed English ("Open menu") | Medium: accessibility | `initMenu()` sets the translated label once on start | `aria-label` = "Открыть меню" on RU load ✅ |
| DEF-04 | Agentic review REV-01 | `MediaQueryList.addEventListener` is missing in Safari < 14, so the menu script would crash | Low: compatibility | Fall back to `addListener` | Code review ✅ · ⬜ test on old Safari |
| DEF-05 | `tests/check.mjs` first run | A9 counted JSON arrays (`[{…}]`) as placeholders (a false positive in the test itself) | Low: test bug | Scan only string values | Count dropped to real placeholders ✅ |
| DEF-06 | Live-site test (T-20) | InfinityFree sets a technical anti-bot cookie `__test`, but the privacy statement said the site uses no cookies | Medium: inaccurate privacy claim | Privacy statement in KZ/RU/EN/UZ now says the site has no own cookies and names the hosting security cookie | Re-uploaded; text checked on the live Contact page ✅ |
| DEF-07 | Re-upload on the live site | Scripts and styles were cached for 7 days without a version in their URLs, so a returning visitor kept seeing the old privacy text | Low: stale content | All asset links now end in `?v=1.1`; the version is raised on every release | Live pages load `?v=1.1` files; new project link visible immediately ✅ |
| DEF-08 | Lighthouse T-24 (Projects) | List titles (timeline, cards, projects) are `<h3>` directly under the page `<h1>`, so one heading level is skipped | Low: accessibility (score 98) | Planned for v1.2: render these titles as `<h2>` and keep their current size with CSS | ⬜ open: the fix changes the deployed files and needs a re-upload |
| DEF-09 | Lighthouse T-24 (label-in-name) | Language buttons show "ҚАЗ / РУС / ENG / UZB", but their accessible names are "Қазақша / Русский / English / O‘zbekcha". Voice-control users who say the visible text may not match the button (WCAG 2.5.3) | Low: accessibility | Planned for v1.2: start each name with the visible text, e.g. `aria-label="ҚАЗ — Қазақша"` | ⬜ open: needs a re-upload |
