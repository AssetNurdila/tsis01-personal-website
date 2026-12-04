# TSIS #01 — Vibe-Coded Personal Website
## Task 2. Content, Privacy and Ethical Review

**Course:** Software Engineering
**Student:** Asset Nurdilla · Information Systems, KBTU
**Version:** 1.0
**Date:** 28.11.2026 (updated 04.12.2026)
**Related requirements:** FR-09, NFR-04, NFR-05, RSK-01, RSK-03, RSK-06, EX-05

> Text in square brackets is to be replaced with your own details. Delete any row that does not apply to you, and add rows for any extra item you publish.

---

## 1. Content Inventory (three languages)

Status legend: ✅ ready · ✏️ draft · ⬜ not started

### 1.1 Text content

| ID | Page | Content item | EN | RU | KZ | Source of text | Reviewed by |
|----|------|--------------|----|----|----|----------------|-------------|
| CI-01 | All | Page titles and `<meta name="description">` | ✅ | ✅ | ✅ | Written by me | Me |
| CI-02 | All | Navigation labels (Home, Education, Subjects, Activities, Projects, Plans, Contact) | ✅ | ✅ | ✅ | Written by me | Me |
| CI-03 | All | Buttons and UI text (language selector, menu button, "Back to Home", "Open project") | ✅ | ✅ | ✅ | Written by me | Me |
| CI-04 | Home | Name and short introduction (2–4 sentences) | ✅ | ✅ | ✅ | Written by me, AI-assisted editing | Me |
| CI-05 | Education | KBTU, faculty/school, major, year of study | ✅ | ✅ | ✅ | My own knowledge | Me |
| CI-06 | Education | Previous high school (name and city only) | ✅ | ✅ | ✅ | My own knowledge | Me |
| CI-07 | Subjects | Completed subjects with 1–2 sentence descriptions | ✅ | ✅ | ✅ | KBTU course titles + my own summary | Me |
| CI-08 | Activities | Hobbies | ✅ | ✅ | ✅ | Written by me | Me |
| CI-09 | Activities | Achievements (competitions, olympiads, awards) | ✅ | ✅ | ✅ | Written by me; verified against my certificates | Me |
| CI-10 | Activities | Extracurricular activities (clubs, volunteering, sports) | ✅ | ✅ | ✅ | Written by me | Me |
| CI-11 | Projects | Project titles, descriptions, technologies, links | ✅ | ✅ | ✅ | Written by me | Me |
| CI-12 | Plans | Study and career goals | ✅ | ✅ | ✅ | Written by me | Me |
| CI-13 | Contact | Contact links and short introduction text | ✅ | ✅ | ✅ | Written by me | Me |
| CI-14 | Contact | Privacy statement (Section 5 of this document) | ✅ | ✅ | ✅ | Written by me | Me |
| CI-15 | 404 | "Page not found" message and link | ✅ | ✅ | ✅ | Written by me | Me |
| CI-16 | All | Image alt text | ✅ | ✅ | ✅ | Written by me | Me |

**Translation process (as it actually happened):** I gave the facts in Russian and English in the chat. The AI assistant wrote the texts in English, Russian, Kazakh and Uzbek. `tests/check.mjs` (A1) proves that all four dictionaries have the same keys. I check the meaning of the RU and EN texts myself. **A native-speaker check of the Kazakh and Uzbek texts is still open** (see T5). The Uzbek version is an extra, optional language.

### 1.2 Media and external items

| ID | Item | Where used | Source | Owner / author | Licence / permission | Status |
|----|------|-----------|--------|----------------|----------------------|--------|
| MI-01 | Avatar (drawing, no photo) | Home | `assets/img/avatar.svg`, made in this project | Me (AI-assisted) | Own work, MIT (LICENSES.md) | ✅ |
| MI-02 | KBTU name / logo | Education | kbtu.edu.kz | KBTU | **Name used as text only; logo not used** (no permission to reuse university branding) | ✅ decided |
| MI-03 | Icons (star logo, favicon, menu) | Header | `favicon.svg` and CSS shapes, made in this project | Me (AI-assisted) | Own work, MIT | ✅ |
| MI-04 | Web font | All pages | **None.** The system font stack is used (REV-05) | — | Nothing to license; no visitor data goes to font servers | ✅ |
| MI-05 | CSS framework | All pages | **None.** Hand-written CSS | — | — | ✅ |
| MI-06 | Project screenshots | Projects | Not used | — | — | ✅ N/A |
| MI-07 | Hobby / activity photos | Activities | Not used (volleyball is described in text only) | — | — | ✅ N/A |
| MI-08 | Certificates | Activities | Not used | Issuer + me | **Not published as images**; only the title and year are listed as text | ✅ decided |
| MI-09 | External links | Projects, Contact | My own GitHub profile and the project repository | Me | Only public, safe-to-publish pages; LinkedIn not used | ✅ |

**Rule:** every image, icon, font or library on the website must have a row in this table. Its licence must also be listed in the repository (`LICENSES.md` or the README) before launch.

---

## 2. Personal Data Classification

- **Public:** shown on the website.
- **Private:** kept, but never put on the server or into the repository.
- **Omitted:** not collected or used at all.

| ID | Personal detail | Class | Reason |
|----|-----------------|-------|--------|
| PD-01 | First name and last name | Public | Needed to identify the portfolio owner |
| PD-02 | Profile photo | Public | Optional, but helps recruiters; only one neutral photo |
| PD-03 | University (KBTU), faculty, major | Public | Required content of the brief |
| PD-04 | Year of study | Public | Useful context for internships; low risk |
| PD-05 | Previous high school — name and city | Public | Required by the brief; low risk without dates or class number |
| PD-06 | Completed subjects (titles only) | Public | Required by the brief |
| PD-07 | Hobbies, achievements, extracurricular activities | Public | Required by the brief; only verifiable facts |
| PD-08 | Project descriptions and public repository links | Public | Evidence of skills |
| PD-09 | Contact e-mail (separate study/professional address) | Public | Safe contact channel (see Section 6) |
| PD-10 | LinkedIn / GitHub profile links | Public | Professional links |
| PD-11 | Student ID number | Omitted | Private identifier — forbidden by the brief. The subdomain will **not** use the student ID; a neutral name is used instead (`assetnurdilla.site.je`) |
| PD-12 | IIN (individual identification number) | Omitted | Government identifier |
| PD-13 | Date of birth / exact age | Omitted | Helps identity theft; not needed |
| PD-14 | Home address, dormitory room | Omitted | Physical safety risk — forbidden by the brief |
| PD-15 | Personal phone number | Omitted | Spam and harassment risk — forbidden by the brief |
| PD-16 | Grades, GPA, transcripts | Omitted | Forbidden by the brief |
| PD-17 | Scans of certificates, diplomas, passport, ID card | Omitted | Contain identifiers and signatures; forbidden by the brief |
| PD-18 | Personal e-mail used for banking / main accounts | Private | Would expose my main accounts to phishing |
| PD-19 | Family members' names and photos | Omitted | Third-party data; not needed |
| PD-20 | Health, religion, political views | Omitted | Sensitive personal data; not relevant |
| PD-21 | Hosting, FTP, e-mail and repository passwords | Private | Stored only in a password manager; never in code, screenshots or the report |
| PD-22 | Exact location data in photo files (EXIF GPS) | Omitted | Metadata is removed from every photo before upload |

---

## 3. Third-Party Information and Permission

Before I publish any information or photograph about another person, I must have their permission.

| ID | Person / group | What would be published | Permission obtained? | How / date |
|----|----------------|-------------------------|----------------------|-----------|
| TP-01 | Photographer | — | Not needed: no photos are published | — |
| TP-02 | Teammates | — | Not needed: no other person is named on the site | — |
| TP-03 | People in photos | — | Not needed: no photos are published | — |
| TP-04 | Native-speaker translation reviewer | Thanks in README (optional) | Not yet: no reviewer so far | — |

**Default rule:** if permission is not obtained, the person is removed. I crop or blur them out of photos, or I leave their name out of the text. Group photos with people who did not agree are not used.

---

## 4. Privacy and Ethical Risk Assessment

Likelihood and impact use a 1–3 scale (1 = low, 3 = high). Risk score = L × I.

| ID | Risk area | Description | L | I | Score | Mitigation | Residual risk |
|----|-----------|-------------|---|---|-------|-----------|---------------|
| ER-01 | **Oversharing** | The website reveals too much personal data, e.g. phone, address, student ID in the URL, photo GPS metadata or the school class. This could lead to spam, stalking or identity theft. | 2 | 3 | 6 | Use the data classification in Section 2 as a checklist before every deployment. Strip EXIF data. Choose a neutral subdomain. Check the deployed site for the omitted items (test case in Task 6). | Low |
| ER-02 | **Copyright** | The website uses images, logos, icons, fonts or code snippets without permission, e.g. the KBTU logo, stock photos found on Google, or a copied template. | 2 | 2 | 4 | Use only my own photos and openly licensed assets. Record every item in Section 1.2. List licences in the repository. Do not use the university logo. Do not copy other students' designs (the brief fails both authors for similar sites). | Low |
| ER-03 | **False claims** | The website contains invented or exaggerated achievements, skills or experience, e.g. "expert in machine learning", awards I did not receive, or fake project results. This is dishonest and could mislead recruiters. | 3 | 3 | 9 | Every claim must be something I can prove (certificate, repository, course list). I describe skills by level ("basic", "used in a course project") instead of using marketing words. I delete any AI-generated claim I cannot prove. | Low |
| ER-04 | **Bias in generated text** | AI-generated text may use stereotypes, a one-sided cultural view, gendered wording, overly formal or "Western" tone, or poorer quality in Kazakh than in English. Then the three language versions would not be equal. | 2 | 2 | 4 | Review all AI text manually. Write the core content in my own words. Use neutral wording. Make sure the KZ, RU and EN versions say the same thing at the same quality, with a native-speaker check of the Kazakh. Record any bias I find in the AI evidence (Task 7). | Low |
| ER-05 | **Account security** | Someone takes over my InfinityFree, e-mail, GitHub or AI-platform accounts. They could deface the website, publish harmful content or steal data. Passwords could also leak through screenshots, commits or the report. | 2 | 3 | 6 | Use unique strong passwords in a password manager. Turn on two-factor authentication on e-mail and GitHub. Keep no credentials in code or in `04_Demo.txt`, and hide passwords in screenshots. Search the repository for secrets before each push. Use the HTTPS version of the site only. | Low |
| ER-06 | **Privacy of visitors** | The website collects visitors' data without telling them, e.g. through analytics, tracking cookies, or third-party embeds that track users. | 1 | 2 | 2 | No analytics, cookies or contact form. Only `localStorage` is used, to remember the chosen language, and this is explained in the privacy statement. Fonts are self-hosted where practical. | Very low |
| ER-07 | **AI over-reliance** | I publish code or text that I do not understand, which breaks the "student is responsible for every line" rule. | 2 | 2 | 4 | Read and understand every generated file. Remove unused code and placeholder text. Be ready to explain the code during the demonstration. | Low |

**Summary:** the highest risk is **false claims (ER-03)**, because AI assistants tend to write impressive but untrue text. The next highest are **oversharing (ER-01)** and **account security (ER-05)**. All three are reduced to a low level through manual review, the data classification checklist and basic account security.

---

## 5. Privacy Statement (for the Contact page)

The statement must be published in all three languages.

**English**
> **Privacy.** This is a personal portfolio website. The site itself does not use analytics, tracking or its own cookies, and it does not collect any personal data from visitors. The hosting provider (InfinityFree) sets one technical security cookie (__test) to block bots; it is not used for tracking. Your browser only stores your chosen language (in local storage) so that the site opens in the same language next time. All information on this site is published by me voluntarily. If you would like something about you removed, please contact me at the e-mail below.

**Русский**
> **Конфиденциальность.** Это личный сайт-портфолио. Сам сайт не использует аналитику, отслеживание и собственные cookie и не собирает персональные данные посетителей. Хостинг-провайдер (InfinityFree) ставит одну техническую cookie безопасности (__test) для защиты от ботов; она не используется для отслеживания. Ваш браузер сохраняет только выбранный язык (в local storage), чтобы при следующем визите сайт открылся на том же языке. Вся информация на сайте опубликована мной добровольно. Если вы хотите, чтобы информация о вас была удалена, напишите мне по адресу ниже.

**Қазақша**
> **Құпиялылық.** Бұл — жеке портфолио сайты. Сайттың өзі аналитиканы, бақылау құралдарын немесе өз cookie файлдарын қолданбайды және келушілердің жеке деректерін жинамайды. Хостинг провайдері (InfinityFree) боттардан қорғау үшін бір техникалық қауіпсіздік cookie файлын (__test) орнатады; ол бақылау үшін қолданылмайды. Келесі жолы сайт сол тілде ашылуы үшін браузеріңіз тек таңдалған тілді (local storage-та) сақтайды. Сайттағы барлық ақпаратты мен өз еркіммен жарияладым. Егер сіз туралы ақпаратты өшіруді қаласаңыз, төмендегі электрондық пошта арқылы хабарласыңыз.

> ⚠️ Ask a native Kazakh speaker to proofread the Kazakh text before publishing (RSK-02).

---

## 6. Contact Method

| Channel | Shown on website? | Why |
|---------|-------------------|-----|
| Separate study/professional e-mail, e.g. `[name].portfolio@gmail.com` or KBTU student e-mail | ✅ Yes, as a `mailto:` link | Clear and professional, and it does not expose my main personal inbox. If it attracts spam, I can replace it. |
| LinkedIn profile | ✅ Yes (if I have one) | Professional network for recruiters |
| GitHub profile | ✅ Yes | Shows my code and projects |
| Telegram username | ⚪ Optional | Only a username, never the phone number. The Telegram setting "Who can see my phone number" must be set to **Nobody**. |
| Phone number | ❌ No | Forbidden by the brief |
| Contact form | ❌ No | Excluded (EX-04): mail limits on free hosting, spam risk, and it would collect visitors' data |

To lower spam from bots, the e-mail address can be added to the page by JavaScript or written in a simple obfuscated form, while still working as a link for real visitors.

---

## 7. Pre-Publication Checklist

Run this before every deployment. It is also used as a test in Task 6.

- [x] No student ID, IIN, date of birth, address or phone number on any page, in any language (A7 scan + live check)
- [x] No grades, transcripts or scanned documents
- [x] The subdomain does not contain my student ID (`assetnurdilla.site.je`)
- [x] All photos have EXIF/GPS metadata removed (no photos published; SVG only)
- [x] Every image, icon and font is listed in Section 1.2 with a licence
- [x] Permission is recorded for every other person mentioned or shown (Section 3: nobody else is named or shown)
- [x] Every achievement and skill can be proved; no AI-invented claims (the AI refused to invent achievements, see 03_AI_Evidence)
- [ ] The KZ, RU and EN versions have the same meaning and no untranslated text. *Same keys and no untranslated text: ✅ (A1, T-05). Same meaning in KZ/UZ: waiting for a native speaker.*
- [x] The privacy statement is published in all three languages (plus Uzbek)
- [x] No passwords, API keys or tokens in the source code, repository history or screenshots (A7; `git log -p` searched 04.12.2026)
- [ ] Two-factor authentication is on for e-mail and GitHub *(only I can check and switch this on in my account settings)*
