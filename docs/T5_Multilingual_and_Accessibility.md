# TSIS #01 — Vibe-Coded Personal Website
## Task 5. Multilingual and Accessible Experience

**Student:** Asset Nurdilla · Information Systems, KBTU
**Related requirements:** FR-02, FR-03, NFR-03, NFR-09, AC-03, AC-04, AC-05, AC-15, AC-16

---

## 1. Coverage of the Three Languages

| What must be translated (brief) | Where it lives | KZ | RU | EN |
|--------------------------------|----------------|----|----|----|
| Essential content (all 7 pages) | `home`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact` | ✅ | ✅ | ✅ |
| Navigation labels | `nav.*` | ✅ | ✅ | ✅ |
| Buttons | `home.cta*`, `projects.open`, `notFound.back`, language switch, `ui.menuOpen/Close` | ✅ | ✅ | ✅ |
| Validation / error messages | `notFound.*` (404). The site has no forms (EX-04), so there are no form validation messages. | ✅ | ✅ | ✅ |
| Page metadata | `meta.<page>.title`, `meta.<page>.description`, `<html lang>` | ✅ | ✅ | ✅ |
| Accessibility text | `ui.skip`, `ui.navLabel`, `ui.langLabel`, `ui.newTab`, `profile.avatarAlt` | ✅ | ✅ | ✅ |

**Proof:** `node tests/check.mjs` → A1 *"All three dictionaries have identical keys and list lengths"* PASS, and A2 *"Every translation key used by pages and scripts exists in KZ, RU and EN"* PASS.

**Still to do before release:** replace the `[placeholders]` with real content in all three languages (A9). A placeholder left in the site counts as an untranslated, incomplete requirement.

---

### 1.1 Additional language: Uzbek

The brief encourages extra languages beyond the three required ones. **Uzbek (`uz`, Latin script, the official alphabet)** was added as a fourth language in `site/assets/js/lang/uz.js`:

- It has the same keys and list lengths as KZ/RU/EN (test A1 now checks all four).
- The UZB button follows ҚАЗ · РУС · ENG, with `aria-label="O‘zbekcha"` and `lang="uz"`.
- Browsers set to Uzbek open the site in Uzbek automatically.
- It uses the correct letters o‘ and g‘ (U+2018) and the apostrophe ’ (U+2019).
- Tested locally: the switch on `education.html` keeps the page; title, timeline and menu label are in Uzbek; there is no horizontal scroll at 360 px.
- ✅ Native speakers read the Uzbek text (`uz.js`) and approved it on 04.12.2026 (§4).

## 2. Switching Without Getting Lost

- The language switch (ҚАЗ · РУС · ENG) is in the header of **every** page, including 404.
- Switching **does not reload or change the page**. Text, title and description update in place, so the visitor stays where they are (AC-03, verified in T6 test T-02).
- The choice is remembered in `localStorage` (AC-04, test T-03). A link can force a language: `…/projects.html?lang=kk`.
- The active language button has `aria-pressed="true"` and a dark fill. Each button has a full accessible name in its own language (`aria-label="Қазақша"`, `"Русский"`, `"English"`) and its own `lang` attribute.
- On phones the switch is a full-width row under the name, so it is always visible and never hidden in the menu (fix DEF-02).

---

## 3. Consistent Structure and Terminology

Every language uses the **same keys, the same page structure and the same number of list items**, which is enforced by test A1. The glossary below keeps terms identical across pages:

| Concept | English | Русский | Қазақша |
|---------|---------|---------|---------|
| Home | Home | Главная | Басты бет |
| Education | Education | Образование | Білім |
| Subjects | Subjects | Предметы | Пәндер |
| Activities | Activities | Активность | Белсенділік |
| Projects | Projects | Проекты | Жобалар |
| Plans | Plans | Планы | Жоспарлар |
| Contact | Contact | Контакты | Байланыс |
| Privacy | Privacy | Конфиденциальность | Құпиялылық |
| KBTU | Kazakh-British Technical University (KBTU) | Казахстанско-Британский технический университет (КБТУ) | Қазақстан-Британ техникалық университеті (ҚБТУ) |
| Software Engineering | Software Engineering | Программная инженерия | Бағдарламалық инженерия |
| Hobbies | Hobbies | Увлечения | Қызығушылықтар |
| Achievements | Achievements | Достижения | Жетістіктер |
| Extracurricular activities | Extracurricular activities | Внеучебная деятельность | Сабақтан тыс іс-әрекет |
| E-mail | E-mail | Эл. почта | Электрондық пошта |

---

## 4. Language Declaration and UTF-8

- Every page starts with `<meta charset="utf-8">`, and `.htaccess` sends `AddDefaultCharset UTF-8`.
- `<html lang>` is set to `kk`, `ru` or `en` **before the page is painted**, and it is updated on every switch (AC-05).
- The Kazakh-specific letters **ә ғ қ ң ө ұ ү һ і** were checked visually in the local browser in both light and dark mode. They render correctly with the system font stack, with no fallback boxes.
- ⬜ **Deployed check:** repeat this on the InfinityFree URL (T6 test T-15).

---

## 5. Translation Review Process

1. The English text was written first. The Russian and Kazakh versions were drafted with the AI assistant.
2. **I reviewed the Russian and Kazakh strings myself** and checked that each one means the same as the English.
3. ✅ Native speakers read the Kazakh (`kk.js`) and Uzbek (`uz.js`) texts on the live site. Their names are not published (T2, privacy). Results:

| Date | Reviewer | Changes made |
|------|----------|--------------|
| 04.12.2026 | Native Kazakh and Uzbek speakers (names not published) | Approved as written; no corrections needed |

4. After your real content replaces the placeholders, repeat steps 2–3. New text is the most likely place for translation errors.

---

## 6. Accessibility Features

| Feature | Implementation | Requirement |
|---------|----------------|-------------|
| Skip link | First focusable element; jumps to `main#main` | AC-15 |
| Keyboard navigation | All controls are native `<a>` / `<button>`; logical tab order; Escape closes the menu and returns focus to the button | AC-15 |
| Visible focus | 3 px `:focus-visible` outline in the accent colour | AC-15 |
| Alt text | The avatar's `alt` is translated via `data-i18n-attr`; decorative SVGs have `aria-hidden="true"` | AC-16 |
| Landmarks and headings | `header`, `nav` with translated `aria-label`, `main`, `footer`; one `h1` per page; `section`s labelled by their `h2` | NFR-03 |
| Current page | `aria-current="page"` on the active nav link | NFR-03 |
| Menu button state | `aria-expanded`, `aria-controls`, translated `aria-label` | AC-12 |
| New-tab links | Visually hidden "(opens in a new tab)" in all languages | NFR-03 |
| Colour contrast | Text colours: ink ≈ 15.5:1, muted ≈ 6.9:1, accent ≈ 5.6:1 (calculated with the WCAG relative-luminance formula) on the light background; gold is decorative only | NFR-03 |
| Reduced motion | `prefers-reduced-motion` turns off reveal animations and transitions | FR-12 |
| Dark mode | `prefers-color-scheme: dark` swaps the design tokens | Usability |
| Zoom / text size | `rem`-based fluid type; no fixed heights on text containers | NFR-01 |
