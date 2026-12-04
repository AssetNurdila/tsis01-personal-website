# Multilingual Personal Website — TSIS #01 (Software Engineering, KBTU)

A personal portfolio website in **Kazakh, Russian and English** (required) plus **Uzbek** (additional), built with a documented vibe-coding workflow and hosted on InfinityFree over HTTPS.

- **Live site:** `https://assetnurdilla.site.je`
- **Repository:** <https://github.com/AssetNurdila/tsis01-personal-website> (release tags `v1.0`, `v1.1`)
- **Author:** Asset Nurdilla · Information Systems, KBTU
- **Stack:** HTML5, CSS3, vanilla JavaScript — no frameworks, no build step, no database

## Repository map

```
.
├── site/                     ← upload the CONTENTS of this folder to InfinityFree htdocs/
│   ├── index.html … contact.html, 404.html
│   ├── .htaccess             HTTPS redirect, 404, UTF-8, security headers
│   └── assets/
│       ├── css/style.css     design tokens, layout, dark mode, reduced motion
│       ├── img/              avatar.svg, favicon.svg (own work)
│       └── js/
│           ├── i18n.js       language detection, switching, persistence
│           ├── main.js       menu, active link, list rendering, reveal, e-mail
│           └── lang/         en.js · ru.js · kk.js · uz.js ← ALL TEXT CONTENT LIVES HERE
├── tests/check.mjs           automated checks (Node 18+, no dependencies)
├── docs/                     T1–T8 report sections + diagrams/*.mmd (Mermaid)
├── submission/04_Demo.txt    public URL, commit, limitations
├── AGENTS.md                 instructions for AI coding agents
└── LICENSES.md               licences of reused components
```

## Commands

Preview locally (any static server works):

```bash
python3 -m http.server 8765 --directory site
```

Then open <http://localhost:8765>.

Run the automated checks:

```bash
node tests/check.mjs
```

Run the release check, which also fails on leftover `[placeholder]` text:

```bash
node tests/check.mjs --release
```

## Submission files

| File | How it is made |
|------|----------------|
| `submission/01_Report.pdf` | Run `cd tools && npm install` once, then `node tools/build-report.mjs` (needs Google Chrome). Rebuild after you fill in the deployment results in T6/T8. |
| `submission/05_presentation.pptx` | `node tools/build-presentation.cjs`. The committed file already has the theme colours applied; a rebuild without the theme step falls back to Office's default palette. |
| `submission/04_Demo.txt` | Edit by hand after deployment. |
| `submission/02_Repository_Link.txt` | The public repository URL and release tag. |
| `submission/03_AI_Evidence.pdf` | `node tools/build-evidence.mjs <session transcript .jsonl>`. It copies every prompt and AI reply exactly, lists the AI's actions, and adds the evaluation from T7 §3. |

## How to edit content

1. Open `site/assets/js/lang/en.js`, `ru.js` and `kk.js`.
2. Replace every `[placeholder]` with your own truthful text, in **all three** files.
3. To add a subject or project, add an item to the same array in all three files.
4. The HTML files keep English fallback text (shown when JavaScript is off). If you change the name, the intro or the contact links, update them in the HTML too.
5. Run `node tests/check.mjs --release` and fix anything it reports.

## Deployment (InfinityFree)

1. Create a free account and hosting account with a free subdomain. Do **not** use your student ID in the name.
2. Go to **SSL Certificates** and issue the free certificate for the subdomain. Wait until it is active.
3. Open **File Manager** → `htdocs/`, delete the default `index2.html`, and upload everything inside `site/`, including `.htaccess`.
4. Open `https://<subdomain>` and run the deployed-site tests in `docs/T6_Testing_and_Quality.md`.

## Documentation

| Task | File |
|------|------|
| T1 Requirements & Agile plan | [docs/T1_Requirements_and_Agile_Plan.md](docs/T1_Requirements_and_Agile_Plan.md) |
| T2 Content, privacy & ethics | [docs/T2_Content_Privacy_and_Ethics.md](docs/T2_Content_Privacy_and_Ethics.md) |
| T3 Design & UML | [docs/T3_Design_and_UML.md](docs/T3_Design_and_UML.md) |
| T4 Implementation | [docs/T4_Implementation.md](docs/T4_Implementation.md) |
| T5 Multilingual & accessible experience | [docs/T5_Multilingual_and_Accessibility.md](docs/T5_Multilingual_and_Accessibility.md) |
| T6 Testing, security & quality | [docs/T6_Testing_and_Quality.md](docs/T6_Testing_and_Quality.md) |
| T7 AI workflow & agentic review | [docs/T7_AI_Workflow_and_Review.md](docs/T7_AI_Workflow_and_Review.md) |
| T8 Deployment, launch & reflection | [docs/T8_Deployment_and_Reflection.md](docs/T8_Deployment_and_Reflection.md) |

## Licence

Code: MIT © 2026 Asset Nurdilla. Personal content (text, photos) © Asset Nurdilla, all rights reserved. See [LICENSES.md](LICENSES.md).
