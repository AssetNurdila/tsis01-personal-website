# TSIS #01 — Vibe-Coded Personal Website
## Task 8. Deployment, Launch Evidence and Reflection

**Student:** Asset Nurdilla · Information Systems, KBTU

---

## 1. Deployment Procedure (InfinityFree)

| Step | Action | Done |
|------|--------|------|
| 1 | Sign up at <https://www.infinityfree.com> (free plan only; **buy nothing**) | ☐ |
| 2 | **Hosting Accounts → Create Account** → choose a free subdomain, `assetnurdilla.site.je` was used. Do **not** use your student ID (T2, PD-11). | ☐ |
| 3 | **SSL Certificates** → request the free certificate for the subdomain → wait until the status is *Active*. Do this **before** uploading `.htaccess`, otherwise the HTTPS redirect will fail. | ☐ |
| 4 | **Manage → File Manager → `htdocs/`** → delete the default file(s) | ☐ |
| 5 | Upload **the contents** of `site/` (not the folder itself): `index.html` … `404.html`, `.htaccess`, `assets/`. Easiest: zip the contents, then use *Upload & Unzip*. Make sure hidden `.htaccess` is included. | ☐ |
| 6 | Open `https://<subdomain>` and run tests T-15, T-20 … T-26 from T6 | ☐ |
| 7 | Tag the release in Git and push: `git tag -a v1.0` → `git push --follow-tags` | ☑ |
| 8 | Fill in §2 and `submission/04_Demo.txt` | ☐ |

**FTP alternative:** FileZilla with the host, user and port from *FTP Details*. Type the FTP password from the dashboard straight into FileZilla, and never save it in the repository or report.

---

## 2. Launch Evidence

| Item | Value |
|------|-------|
| Public HTTPS URL | `https://assetnurdilla.site.je` |
| Launch date | 28.11.2026 |
| Release tag | `v1.0` |
| Final commit ID | `6bbd6d4` (tag `v1.0`) |
| Repository | `https://github.com/AssetNurdila/tsis01-personal-website` |

**Screenshots to attach** (from the *deployed* site, not localhost):

1. Home, desktop, English, with the browser address bar showing the padlock and URL
2. Education, desktop, Kazakh
3. Projects, mobile (DevTools 360 px or a real phone), Russian, menu open
4. Contact & Privacy, mobile, Kazakh
5. Custom 404 page
6. Lighthouse report (Accessibility and Performance scores)
7. InfinityFree File Manager showing the uploaded files in `htdocs/` (hide account details)

**Hosting limitations (InfinityFree free plan):**

- Shared hosting with daily limits on hits and CPU. Under heavy traffic the site may show a temporary "resource limit" page.
- Pages may occasionally be slow, and the panel shows ads.
- The free subdomain belongs to a shared parent domain, so HSTS preload and a custom e-mail domain are not possible.
- Sending mail from PHP is restricted (one reason why there is no contact form, EX-04).
- The account may be suspended after long inactivity. Log in occasionally and keep the Git copy as the backup.
- No server-side language negotiation is used; translation happens in the browser (DD-01).
- Scripts and styles are cached for 7 days and their URLs carry no version number, so after an update a returning visitor may see old text until the cache expires. Found during the re-upload on 29.11.2026; next release adds `?v=` versioning.

---

## 3. Reflection (400–600 words)

> ✏️ **This is a draft based on what actually happened while building the project.** Rewrite it in your own words, add your real experience (deployment, user test, translation review), and keep it between 400 and 600 words. The current draft is about 520 words.

**From first prompt to launch**

My first prompt to the AI assistant was very short. I attached the assignment PDF and asked it to do the first task in English. Because I gave the whole PDF, the assistant could turn the assignment into a structured requirements baseline: twelve functional and nine non-functional requirements, nine user stories and seventeen acceptance criteria, each with a stable ID. This was the most important change in how I worked. Before this project I would have asked an AI to "make me a website" and then fixed whatever came out. Here the requirements, the privacy rules and the design came first. The code was generated from them, so every line can be traced back to a reason.

The first generated version already worked in three languages, but it was not finished. Testing it in a real browser found a serious defect: after reloading the page in Kazakh, the education timeline and the project cards stayed invisible. The animation code had started observing elements while the page was still hidden, so they were never revealed. A second defect broke the mobile header at 360 pixels. An agentic review then found three more problems: the menu button's screen-reader label stayed in English, old Safari versions would crash the menu, and the language buttons had no full names. I accepted these fixes, changed one suggestion about HSTS because my domain is shared, and rejected the idea of using Google Fonts, because it would send visitors' data to a third party and conflict with my privacy requirement.

**What I verified**

I did not trust the generated code just because it looked correct. An automated script checks that all three dictionaries have the same keys, that every link and image exists, that every image has translated alternative text, and that no phone number, ID number or secret is published. I tested language switching, persistence, the mobile menu, keyboard navigation, error handling and both colour themes in the browser. [Add: what you checked on the deployed site, the Lighthouse scores, and what your test participant struggled with.]

**Remaining limitations**

The translations are done in the browser, so search engines mainly see the English version, and lists such as subjects and projects need JavaScript. The free hosting has resource limits and can be slow. [Add any test that is still failing or untested, for example an older iPhone.]

**Next improvement**

The next step is to generate separate static pages for each language during a build step. That would keep one source of content while giving every language its own URL for search engines and visitors without JavaScript. I would also add a small gallery of my projects with screenshots, and ask a second native speaker to review the Kazakh text.

The biggest lesson is that vibe coding is fast only when the engineering around it is careful. The AI wrote most of the code in minutes, but the value came from clear requirements, honest testing and deciding which AI suggestions to reject.
