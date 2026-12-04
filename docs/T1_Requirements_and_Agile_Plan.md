# TSIS #01 — Vibe-Coded Personal Website
## Task 1. Requirements Baseline and Agile Plan

**Course:** Software Engineering
**Student:** Asset Nurdilla · Information Systems, KBTU
**Version:** 1.0 (baseline before code generation)
**Date:** 28.11.2026

> Text in square brackets is to be replaced with your own details before submission.

---

## 1. Project Overview

The project is a personal website that presents me as a KBTU student. It shows my education, studied subjects, interests, achievements, projects and future plans. The website is available in Kazakh, Russian and English, works on desktop and mobile devices, and is hosted for free on an InfinityFree subdomain over HTTPS.

The website is built through a documented vibe-coding workflow: I write the requirements and design first, then use an AI coding assistant to generate the code, and after that I review, test and deploy it myself.

---

## 2. Target Audience

| ID | Audience | What they need |
|----|----------|----------------|
| AUD-01 | Course teacher / assessor | Check that the website meets the requirements and that every requirement is traceable to a test |
| AUD-02 | Potential employers and internship recruiters | Quickly understand my skills, projects and contact links |
| AUD-03 | Classmates and university community | Learn about my interests, activities and projects |
| AUD-04 | Kazakh-, Russian- and English-speaking visitors | Read all content in their preferred language |

---

## 3. User Goals

| ID | User goal |
|----|-----------|
| UG-01 | Understand who I am within 10 seconds of opening the home page |
| UG-02 | Read the website in Kazakh, Russian or English and switch language at any time |
| UG-03 | Find my education (KBTU, major, previous high school) |
| UG-04 | See the subjects I have completed and the projects I have built |
| UG-05 | Learn about my hobbies, achievements and extracurricular activities |
| UG-06 | Contact me through a safe professional channel |
| UG-07 | Use the website comfortably on a phone, tablet or laptop |

---

## 4. Project Scope

### 4.1 In scope

- A static multi-page website with these pages: **Home, Education, Subjects & Portfolio, Activities, Projects, Future Plans, Contact & Privacy**
- Full content in three languages: Kazakh (`kk`), Russian (`ru`), English (`en`)
- A language selector on every page
- Responsive layout for mobile (≥ 360 px), tablet and desktop (≥ 1280 px)
- Light animations that respect the user's "reduced motion" setting
- Contact through professional links (e.g. a study e-mail, LinkedIn, GitHub)
- A short privacy statement
- Deployment on InfinityFree with a free subdomain and HTTPS
- A Git repository with README.md and AGENTS.md

### 4.2 Exclusions (out of scope)

| ID | Excluded item | Reason |
|----|---------------|--------|
| EX-01 | Login / authentication | Optional in the brief; a cosmetic login gets no credit, and a secure one adds risk without much value for a public portfolio |
| EX-02 | Private photos or restricted content | No authenticated area, so nothing private is stored on the server |
| EX-03 | Database and admin panel | All content is static; a database is not needed |
| EX-04 | Server-side contact form that sends e-mail | The InfinityFree free plan limits outgoing mail; a form would also attract spam |
| EX-05 | Grades, transcripts, ID numbers, home address, phone number | Forbidden by the brief and a privacy risk |
| EX-06 | Paid domain, hosting or AI subscription | Forbidden by the brief |
| EX-07 | Blog or comment system | Not required; would need moderation |

---

## 5. Constraints

| ID | Constraint |
|----|-----------|
| CON-01 | Hosting must be InfinityFree with a free subdomain (used: `assetnurdilla.site.je`); no purchases |
| CON-02 | Only free tokens of a vibe-coding platform / AI assistant may be used |
| CON-03 | The website must support Kazakh, Russian and English completely |
| CON-04 | Only truthful information; no fabricated achievements or skills |
| CON-05 | Individual work; the design and content must be original |
| CON-06 | Deadline: **06 December 2026, 23:59:59** |
| CON-07 | Upload is done through the InfinityFree File Manager or FTP into `htdocs` |
| CON-08 | Technology: HTML5, CSS3 and vanilla JavaScript (a CSS framework may be used) |

---

## 6. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|-----------|--------|-----------|
| RSK-01 | AI generates false or exaggerated claims about me | High | High | Review every sentence; keep only facts I can prove |
| RSK-02 | Poor or incomplete Kazakh translation | Medium | High | Check translations myself and ask a native speaker to read them |
| RSK-03 | Oversharing personal data | Medium | High | Classify every detail as public / private / omitted (Task 2) before publishing |
| RSK-04 | InfinityFree downtime or slow response | Medium | Medium | Keep a backup in the Git repository; test the live site before the deadline |
| RSK-05 | Free AI tokens run out | Medium | Medium | Write precise prompts with full context; do small fixes by hand |
| RSK-06 | Copyright problems with images or icons | Low | Medium | Use only my own photos or openly licensed icons and record their licences |
| RSK-07 | Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display incorrectly | Low | Medium | Use UTF-8 everywhere and test on the deployed site |
| RSK-08 | Not enough time before the deadline | Medium | High | Work in two short iterations with a prioritised backlog (Must first) |

---

## 7. Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | The system shall display a **Home page** with my name, a short introduction (2–4 sentences), a photo or avatar and links to the other sections. | Must |
| FR-02 | The system shall provide a **language selector** (KZ / RU / EN) on every page. Switching shall keep the visitor on the same page. | Must |
| FR-03 | The system shall remember the selected language for later visits and shall use English by default when no choice has been made. | Should |
| FR-04 | The system shall display an **Education page** with KBTU, my major, my year of study and my previous high school. | Must |
| FR-05 | The system shall display a **Subjects & Portfolio page** that lists completed subjects, each with a short and accurate description. | Must |
| FR-06 | The system shall display an **Activities page** with hobbies, achievements and extracurricular activities. | Must |
| FR-07 | The system shall display a **Projects page**. Each project shall have a title, a short description, the technologies used and a link only if it is safe to publish. | Must |
| FR-08 | The system shall display a **Future Plans page** with my study and career goals. | Must |
| FR-09 | The system shall display a **Contact & Privacy page** with professional contact links and a short privacy statement. | Must |
| FR-10 | The system shall provide a **navigation menu** on every page. On small screens it shall collapse into a menu button. | Must |
| FR-11 | The system shall show a custom **404 page** in the current language with a link back to Home. | Should |
| FR-12 | The system shall show light entrance animations for page sections and shall turn them off when the user prefers reduced motion. | Could |

---

## 8. Non-Functional Requirements

| ID | Category | Requirement | How it is measured |
|----|----------|-------------|--------------------|
| NFR-01 | Responsiveness | The layout shall work without horizontal scrolling from 360 px to 1920 px wide. | Manual check in browser DevTools at 360, 768, 1280 and 1920 px |
| NFR-02 | Usability | A first-time visitor shall reach any section in **no more than 2 clicks** from the Home page. | Manual test with another person |
| NFR-03 | Accessibility | The website shall follow WCAG 2.1 level AA basics: alt text for all images, text contrast ≥ 4.5 : 1, keyboard navigation, visible focus, correct `lang` attribute. | Lighthouse Accessibility score **≥ 90**; keyboard-only test |
| NFR-04 | Privacy | The website shall not publish ID numbers, home address, phone number, grades or official documents, and shall not use tracking cookies or analytics. | Content review against the Task 2 inventory |
| NFR-05 | Security | The website shall be served only over **HTTPS**, shall contain no secrets in the source code and shall load no unnecessary third-party scripts. | Check the padlock / HTTP→HTTPS redirect; search the repository for keys |
| NFR-06 | Performance | Each page shall load in under **3 seconds** on a 4G connection; total page weight ≤ 1.5 MB; images compressed (WebP/JPEG). | Lighthouse Performance score **≥ 85** |
| NFR-07 | Maintainability | Translations shall be stored separately from layout (one file per language), and CSS shall use shared variables, so that text can be changed without editing HTML structure. | Code review; adding a new string requires editing only the language files |
| NFR-08 | Compatibility | The website shall work in the latest versions of Chrome, Firefox, Safari and Edge, and on Android and iOS browsers. | Manual cross-browser test |
| NFR-09 | Localisation | All pages shall use UTF-8 and display Kazakh and Russian Cyrillic letters correctly. | Visual check on the deployed site |

---

## 9. User Stories and Acceptance Criteria

### US-01 — First impression
**As a** recruiter, **I want** to see a short introduction on the Home page **so that** I quickly understand who the student is.

- **AC-01** — *Given* I open the website URL, *when* the Home page loads, *then* I see the student's name, a 2–4 sentence introduction and links to the other sections without scrolling on a desktop screen.
- **AC-02** — *Given* I am on the Home page, *when* I click any section link, *then* the correct page opens.

### US-02 — Language switching
**As a** Kazakh-, Russian- or English-speaking visitor, **I want** to switch the language on any page **so that** I can read everything in the language I understand best.

- **AC-03** — *Given* I am on any page in English, *when* I select "ҚАЗ", *then* all text, menu items, buttons and the page title change to Kazakh and I stay on the same page.
- **AC-04** — *Given* I chose Russian earlier, *when* I come back to the website later, *then* it opens in Russian.
- **AC-05** — *Given* any page in any language, *when* I inspect the HTML, *then* the `<html lang>` attribute matches the selected language (`kk`, `ru` or `en`).

### US-03 — Education
**As a** teacher, **I want** to see the student's education **so that** I can check that the required content is present.

- **AC-06** — *Given* I open the Education page, *when* it loads, *then* I see KBTU, the major, the year of study and the previous high school, and I do not see any grades or documents.

### US-04 — Subjects and projects
**As a** recruiter, **I want** to see completed subjects and projects **so that** I can judge the student's skills.

- **AC-07** — *Given* I open the Subjects & Portfolio page, *when* it loads, *then* each subject has a name and a short description.
- **AC-08** — *Given* I open the Projects page, *when* I click a project link, *then* it opens in a new tab and leads to a working, public page.

### US-05 — Activities and plans
**As a** classmate, **I want** to read about the student's hobbies, achievements and plans **so that** I know them better.

- **AC-09** — *Given* I open the Activities page, *when* it loads, *then* hobbies, achievements and extracurricular activities are shown in separate, clearly titled groups.
- **AC-10** — *Given* I open the Future Plans page, *when* it loads, *then* I see at least one study goal and one career goal.

### US-06 — Mobile use
**As a** mobile user, **I want** the website to fit my phone screen **so that** I can read it without zooming.

- **AC-11** — *Given* a screen 360 px wide, *when* I open any page, *then* there is no horizontal scrolling and the text is readable without zoom.
- **AC-12** — *Given* a screen narrower than 768 px, *when* I tap the menu button, *then* the navigation menu opens, and it closes after I choose a page.

### US-07 — Safe contact
**As a** recruiter, **I want** a clear way to contact the student **so that** I can offer an internship.

- **AC-13** — *Given* I open the Contact page, *when* it loads, *then* I see professional links (e-mail / GitHub) and no phone number or home address.
- **AC-14** — *Given* I open the Contact page, *when* I read it, *then* I find a short privacy statement explaining what data the website collects (none) and what is published.

### US-08 — Accessibility
**As a** visitor who uses only a keyboard or a screen reader, **I want** accessible pages **so that** I can use the website without a mouse.

- **AC-15** — *Given* any page, *when* I press Tab repeatedly, *then* every link and button receives a visible focus outline in a logical order.
- **AC-16** — *Given* any image, *when* a screen reader reads it, *then* it announces meaningful alt text in the current language.

### US-09 — Wrong address
**As a** visitor who typed a wrong URL, **I want** a helpful error page **so that** I don't get lost.

- **AC-17** — *Given* I open a page that does not exist, *when* the server responds, *then* I see a custom 404 page with a link back to Home.

---

## 10. Prioritised Product Backlog (MoSCoW)

| Rank | Backlog item | Linked to | Priority | Estimate (h) | Iteration |
|------|--------------|-----------|----------|--------------|-----------|
| 1 | Project skeleton: repository, README.md, AGENTS.md, folder structure | NFR-07 | Must | 1 | 1 |
| 2 | Shared layout: header, navigation, footer, CSS variables | FR-10, NFR-01 | Must | 2 | 1 |
| 3 | Language switching mechanism + EN/RU/KZ dictionaries | FR-02, FR-03, NFR-09 | Must | 3 | 1 |
| 4 | Home page content | FR-01 | Must | 1 | 1 |
| 5 | Education page | FR-04 | Must | 1 | 1 |
| 6 | Subjects & Portfolio page | FR-05 | Must | 1.5 | 1 |
| 7 | Activities page | FR-06 | Must | 1 | 1 |
| 8 | Projects page | FR-07 | Must | 1.5 | 1 |
| 9 | Future Plans page | FR-08 | Must | 0.5 | 1 |
| 10 | Contact & Privacy page | FR-09, NFR-04 | Must | 1 | 1 |
| 11 | First deployment to InfinityFree with HTTPS | NFR-05 | Must | 1 | 1 |
| 12 | Responsive mobile menu and layout fixes | FR-10, NFR-01 | Must | 2 | 2 |
| 13 | Accessibility pass (alt text, contrast, focus, ARIA) | NFR-03 | Must | 2 | 2 |
| 14 | Translation review by a native speaker | NFR-09, RSK-02 | Must | 1.5 | 2 |
| 15 | Image optimisation and performance tuning | NFR-06 | Should | 1 | 2 |
| 16 | Custom 404 page | FR-11 | Should | 0.5 | 2 |
| 17 | Agentic code review and fixes | Task 7 | Should | 2 | 2 |
| 18 | Entrance animations with reduced-motion support | FR-12 | Could | 1 | 2 |
| 19 | Extra language (e.g. Turkish) | — | Won't (this release) | — | — |
| 20 | Secure login with private gallery | EX-01 | Won't (this release) | — | — |

---

## 11. Iteration Plan

### Iteration 1 — "Working multilingual skeleton"
**Dates:** [start] – [end]
**Goal:** All Must pages exist in three languages and the first version is online.
**Backlog items:** 1–11
**Done when:** the site opens over HTTPS, every page is reachable from the menu, and the language switch works on every page.
**Review:** Checkpoint #03 — Prototype review.

### Iteration 2 — "Quality and launch"
**Dates:** [start] – [end]
**Goal:** The website meets all non-functional requirements and is ready for launch.
**Backlog items:** 12–18
**Done when:** Lighthouse Accessibility ≥ 90 and Performance ≥ 85, all 17 acceptance criteria pass, translations are reviewed, and the final version is deployed and tagged.
**Review:** Checkpoint #04 — Quality review, then Checkpoint #05 — Launch review.

---

## 12. Teacher Supervision Checkpoint Log

Fill in this table after each meeting with the teacher. **No meeting had been recorded when this report was built (04.12.2026).** The rows are filled in only after a real meeting, never in advance.

| Checkpoint | Date | Teacher feedback | What I changed | Affected IDs |
|------------|------|------------------|----------------|--------------|
| #01 Requirements approval | — | — | — | — |
| #02 Design approval | — | — | — | — |
| #03 Prototype review | — | — | — | — |
| #04 Quality review | — | — | — | — |
| #05 Launch review | — | — | — | — |

---

## 13. Requirements Change Log

| Version | Date | Change | Reason |
|---------|------|--------|--------|
| 1.0 | 28.11.2026 | Initial baseline: 12 FR, 9 NFR, 9 user stories, 17 AC | Created before code generation |
| 1.1 | 28.11.2026 | Uzbek (Latin) added as a fourth, optional language. Kazakh, Russian and English stay mandatory. | Recommended by the brief; my request |
| 1.2 | 29.11.2026 | The project card links to the public GitHub repository. Asset URLs are versioned (`?v=`). | Evidence for FR (projects); DEF-07 |
| 1.3 | 04.12.2026 | Lighthouse findings DEF-08 and DEF-09 added to the backlog for v1.2 | T-24 |
