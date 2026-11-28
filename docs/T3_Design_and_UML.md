# TSIS #01 — Vibe-Coded Personal Website
## Task 3. Software Design and UML Models

**Student:** Asset Nurdilla · Information Systems, KBTU
**Version:** 1.0
**Related requirements:** FR-01 … FR-12, NFR-01 … NFR-09

Editable diagram sources are in [`docs/diagrams/`](diagrams/). They are written in Mermaid, and you can render them at <https://mermaid.live>, in VS Code, or directly on GitHub.

---

## 1. Sitemap

```mermaid
flowchart TD
    H["/index.html<br/>Home"]
    H --> E["/education.html<br/>Education"]
    H --> S["/subjects.html<br/>Subjects & Portfolio"]
    H --> A["/activities.html<br/>Activities"]
    H --> P["/projects.html<br/>Projects"]
    H --> F["/plans.html<br/>Future Plans"]
    H --> C["/contact.html<br/>Contact & Privacy"]
    X["/404.html<br/>Not found"] -.-> H
```

- The site is flat: every page is **one click** from any other page through the main menu, which satisfies NFR-02 (≤ 2 clicks).
- The language selector (ҚАЗ · РУС · ENG) is in the header of **every** page (FR-02).
- `404.html` is served by `.htaccess` for any unknown address (FR-11).

| Page | Purpose | Requirements |
|------|---------|--------------|
| Home | Name, role, short introduction, avatar, links to sections | FR-01 |
| Education | Timeline: KBTU (major, year) and previous high school | FR-04 |
| Subjects & Portfolio | Cards with completed subjects and short descriptions | FR-05 |
| Activities | Three groups: hobbies, achievements, extracurricular | FR-06 |
| Projects | Project cards: title, description, technologies, safe link | FR-07 |
| Future Plans | Short-term (study) and long-term (career) goals | FR-08 |
| Contact & Privacy | Professional links and privacy statement | FR-09 |
| 404 | Friendly error and a link to Home | FR-11 |

---

## 2. Low-Fidelity Wireframes

### 2.1 Desktop (≥ 900 px)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ ✦ Asset Nurdilla   Home Education Subjects Activities Projects Plans Contact│
│                                                       [ҚАЗ][РУС][ENG]    │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│   ┌──────────┐   HELLO, I'M                                              │
│   │  avatar  │   Asset Nurdilla                                             │
│   │  (svg)   │   [Major] student at KBTU                                 │
│   └──────────┘                                                           │
│                  Short introduction, 2–4 sentences …                     │
│                  [ See my projects ]  [ Contact me ]                     │
│                                                                          │
│   ── Explore ──────────────────────────────────────────────────────────  │
│   ┌────────────┐ ┌────────────┐ ┌────────────┐                           │
│   │ Education  │ │ Subjects   │ │ Activities │                           │
│   │ 1 line     │ │ 1 line     │ │ 1 line     │                           │
│   └────────────┘ └────────────┘ └────────────┘                           │
│   ┌────────────┐ ┌────────────┐ ┌────────────┐                           │
│   │ Projects   │ │ Plans      │ │ Contact    │                           │
│   └────────────┘ └────────────┘ └────────────┘                           │
├──────────────────────────────────────────────────────────────────────────┤
│ © 2026 Asset Nurdilla · Privacy                                             │
└──────────────────────────────────────────────────────────────────────────┘
```

**Inner page (e.g. Education), desktop**

```
┌──────────────────────────────────────────────────────────────────────────┐
│ header (same on every page, current page underlined)                     │
├──────────────────────────────────────────────────────────────────────────┤
│  EDUCATION                                                               │
│  Page title (H1)                                                         │
│  Lead paragraph                                                          │
│                                                                          │
│   20XX – now ●── Kazakh-British Technical University (KBTU)              │
│              │   Almaty · [Faculty], [Major], [N] year                   │
│              │                                                           │
│   20XX–20XX  ●── [High school name]                                      │
│                  [City] · one sentence                                   │
├──────────────────────────────────────────────────────────────────────────┤
│ footer                                                                   │
└──────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Mobile (360–899 px), single column

```
┌──────────────────────────┐        ┌──────────────────────────┐
│ ✦ Asset Nurdilla       [☰] │        │ ✦ Asset Nurdilla       [✕] │
│ [ҚАЗ][РУС][ENG]          │        │ [ҚАЗ][РУС][ENG]          │
├──────────────────────────┤        ├──────────────────────────┤
│      ┌────────┐          │        │  Home                    │
│      │ avatar │          │        │  Education               │
│      └────────┘          │        │  Subjects                │
│  HELLO, I'M              │        │  Activities              │
│  Asset Nurdilla             │        │  Projects                │
│  [Major] student at KBTU │        │  Plans                   │
│  Intro text …            │        │  Contact                 │
│  [ See my projects ]     │        │                          │
│  [ Contact me ]          │        │  (menu open, AC-12)      │
│  ┌────────────────────┐  │        └──────────────────────────┘
│  │ Education          │  │
│  └────────────────────┘  │
│  …                       │
│  footer                  │
└──────────────────────────┘
```

---

## 3. UML Models

### 3.1 Use-case diagram — [`diagrams/use-case.mmd`](diagrams/use-case.mmd)

```mermaid
flowchart LR
    visitor(["👤 Visitor"])
    owner(["👤 Site owner"])
    subgraph site["Personal website"]
        UC1(("Read introduction"))
        UC2(("Switch language"))
        UC3(("View education"))
        UC4(("Browse subjects"))
        UC5(("Browse activities"))
        UC6(("Open project link"))
        UC7(("Read plans"))
        UC8(("Contact"))
        UC9(("Read privacy statement"))
        UC10(("Recover from 404"))
        UC11(("Edit content files"))
        UC12(("Deploy release"))
    end
    visitor --- UC1 & UC2 & UC3 & UC4 & UC5 & UC6 & UC7 & UC8 & UC10
    UC8 -. includes .-> UC9
    owner --- UC11 & UC12
```

### 3.2 Sequence diagram: language switching — [`diagrams/sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd)

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor
    participant B as Browser
    participant I as i18n.js
    participant D as Dictionaries
    participant M as main.js
    participant S as localStorage
    V->>B: Open a page
    B->>I: run i18n.js in head
    I->>S: read "site-lang"
    S-->>I: "ru" or null
    I->>B: set html lang, hide body
    B->>I: DOMContentLoaded
    I->>D: look up keys
    I->>B: replace text, title, meta, alt
    I-->>M: event i18n:change
    M->>B: render lists
    I->>B: show body
    V->>B: click "ҚАЗ"
    B->>I: setLang("kk")
    I->>S: save "kk"
    I->>B: re-apply keys
    I-->>M: event i18n:change
    M->>B: re-render lists
```

### 3.3 Component diagram — [`diagrams/components.mmd`](diagrams/components.mmd)

```mermaid
flowchart TB
    HT[".htaccess"]
    subgraph Pages["HTML pages - structure"]
        P["index · education · subjects · activities · projects · plans · contact · 404"]
    end
    CSS["style.css - presentation"]
    subgraph Content["Content"]
        EN["en.js"]
        RU["ru.js"]
        KK["kk.js"]
    end
    I18N["i18n.js"]
    MAIN["main.js"]
    LS[("localStorage")]
    HT -.-> Pages
    Pages --> CSS & I18N & MAIN
    I18N --> EN & RU & KK
    I18N <--> LS
    MAIN --> I18N
```

---

## 4. Architecture

### 4.1 Style

The website is a **static, client-side rendered site**: plain HTML5, CSS3 and vanilla JavaScript. It has no build step, no database and no server code. This fits free InfinityFree hosting, where the files are copied straight into `htdocs/`.

| Layer | Files | Responsibility |
|-------|-------|---------------|
| Structure | `*.html` | Semantic page skeleton: `header`, `nav`, `main`, `section`, `footer`. Text elements carry `data-i18n` keys. |
| Content | `assets/js/lang/en.js`, `ru.js`, `kk.js` | All visible text and the repeating lists (subjects, projects …), one file per language. |
| Presentation | `assets/css/style.css` | Design tokens (CSS variables), layout, responsive rules, dark mode, reduced motion. |
| Behaviour | `assets/js/i18n.js`, `assets/js/main.js` | Language detection and switching; mobile menu, active link, list rendering, scroll reveal, e-mail assembly. |
| Server config | `.htaccess` | HTTPS redirect, custom 404, UTF-8, no directory listing, basic security headers. |

### 4.2 Page and component structure

Every page has the same frame:

1. **Skip link** ("Skip to main content") for keyboard users
2. **Header**: brand (name), main `nav` with 7 links, menu button (mobile only), language switch
3. **`main#main`**: page title (one `h1`), lead paragraph and page sections
4. **Footer**: copyright, link to the privacy section

Repeating content is rendered into **collection containers** such as `<div data-collection="subjects" data-type="cards">`. `main.js` reads the matching array from the current dictionary and builds the DOM with `createElement` and `textContent`. It never uses `innerHTML`, so content cannot inject HTML or scripts.

### 4.3 Navigation

- A flat menu with seven items. The current page is marked with `aria-current="page"` and an underline.
- Below 900 px the menu collapses behind a ☰ button. The button uses `aria-expanded` and `aria-controls`; Escape closes the menu, and it also closes after a link is chosen (AC-12).
- Every page links to every other page, so a visitor is never more than one click away from any section.

### 4.4 Language-switching mechanism

1. **Detection order:** `?lang=` in the URL → saved choice in `localStorage` (`site-lang`) → browser language (`kk`, `ru`, `en`) → English by default (FR-03).
2. `i18n.js` runs in `<head>` and immediately sets `<html lang="…">`. If the language is not English, it hides the body for a moment to avoid a flash of English text. A 1.5-second safety timeout always shows the page, even if a script fails.
3. On `DOMContentLoaded`, every element with `data-i18n="section.key"` gets its text replaced. `data-i18n-attr="alt:key;aria-label:key"` translates attributes. The `<title>` and `<meta name="description">` are translated too.
4. Pressing ҚАЗ / РУС / ENG calls `setLang()`. This saves the choice, re-applies all keys and fires an `i18n:change` event so that `main.js` re-renders the lists. **The visitor stays on the same page** (AC-03).
5. The language buttons use `aria-pressed`, and each label has its own `lang` attribute so screen readers pronounce it correctly.

### 4.5 Storage approach

| Data | Where it is stored | Why |
|------|-------------------|-----|
| Site content (all languages) | Static JS files on the server | No database needed; easy to version in Git |
| Visitor's language choice | Browser `localStorage`, key `site-lang` | No cookies, nothing sent to the server (NFR-04) |
| Personal / sensitive data | **Not stored anywhere on the server** | See T2 data classification |
| Source code backup | Git repository (GitHub) + local copy | Recovery if hosting fails (RSK-04) |

---

## 5. Design Decisions and Trade-offs

### DD-01 — Client-side translation with one dictionary per language (chosen) vs. separate HTML files per language

| | Option A: JS dictionaries ✅ | Option B: `/en/`, `/ru/`, `/kk/` copies of every page |
|--|--|--|
| Maintainability | One HTML structure; text lives in 3 files | 3 × 8 = 24 HTML files to keep in sync |
| Language switch | Instant, same page, no reload | Needs a mapping between URLs |
| Without JavaScript | Shows the English fallback text written in the HTML | Fully works |
| Search engines | Indexes English mainly | Indexes all languages |

**Decision:** Option A. For a personal portfolio, maintainability and consistent structure across languages (a T5 requirement) matter more than SEO in three languages. To limit the downside, the HTML keeps real English text as a no-JS fallback, and `?lang=ru` links can be shared.

### DD-02 — Static HTML/JS (chosen) vs. PHP templates

| | Static ✅ | PHP includes |
|--|--|--|
| Hosting | Works anywhere, including opening the files locally | Needs a PHP server to test |
| Header duplication | Header markup repeated in 8 pages | One `header.php` |
| Security surface | No server code → no server-side vulnerabilities | Must validate inputs, handle errors |

**Decision:** static. There is no form, login or database, so server code would only add attack surface. The duplicated header is a known cost; it is reduced by keeping header text in the dictionaries, so only the markup is repeated.

### DD-03 — Data-driven lists vs. hard-coded HTML lists

Subjects, projects, activities and the timeline are arrays in the dictionaries, and `main.js` renders them. **Benefit:** to add a subject, you edit only the language files, which keeps content separate from presentation (T4). **Cost:** these lists need JavaScript. A `<noscript>` message explains this. The main page text still shows without JS.

### DD-04 — No CSS framework, no external fonts

**Benefit:** no third-party requests (privacy, NFR-04/05), small page weight (NFR-06), nothing to license. **Cost:** more hand-written CSS. This is reduced by using design tokens (CSS custom properties) for colours, spacing and type.

### DD-05 — No contact form

The site uses a `mailto:` link built by JavaScript, plus profile links. **Benefit:** no visitor data is collected, there is no spam and no mail limits. **Cost:** the visitor needs an e-mail client. This trade-off was accepted in T1 (EX-04).

---

## 6. Reuse and Licensing

| Reused component | Where | Licence | Notes |
|------------------|-------|---------|-------|
| Mermaid syntax (diagrams only, not shipped to the website) | `docs/diagrams/` | MIT | Used only to render the diagrams |
| System font stacks (Georgia, system-ui …) | `style.css` | Fonts installed on the visitor's device | Nothing is downloaded |
| Icons and avatar | `assets/img/*.svg`, inline SVG | Own work, drawn for this project | — |
| No CSS/JS frameworks, no npm packages | — | — | Removes dependency risk |

If you later add a photo, icon set or framework, add it here and in `LICENSES.md`.

---

## 7. Multilingual Plan (summary for Checkpoint #02)

- Languages: `kk` (Kazakh), `ru` (Russian), `en` (English). UTF-8 everywhere.
- Every key exists in all three dictionaries. This is checked automatically by `tests/check.mjs` (see T6).
- A shared glossary keeps the terms consistent across languages (see T5).
- The Kazakh text is proofread by a native speaker before launch.
