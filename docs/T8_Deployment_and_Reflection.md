# TSIS #01 — Vibe-Coded Personal Website
## Task 8. Deployment, Launch Evidence and Reflection

**Student:** Asset Nurdilla · Information Systems, KBTU

---

## 1. Deployment Procedure (InfinityFree)

| Step | Action | Done |
|------|--------|------|
| 1 | Sign up at <https://www.infinityfree.com> (free plan only; **buy nothing**) | ☑ |
| 2 | **Hosting Accounts → Create Account** → choose a free subdomain, `assetnurdilla.site.je` was used. Do **not** use your student ID (T2, PD-11). | ☑ |
| 3 | **SSL Certificates** → request the free certificate for the subdomain → wait until the status is *Active*. Do this **before** uploading `.htaccess`, otherwise the HTTPS redirect will fail. | ☑ |
| 4 | **Manage → File Manager → `htdocs/`** → delete the default file(s) | ☑ |
| 5 | Upload **the contents** of `site/` (not the folder itself): `index.html` … `404.html`, `.htaccess`, `assets/`. Easiest: zip the contents, then use *Upload & Unzip*. Make sure hidden `.htaccess` is included. | ☑ |
| 6 | Open `https://<subdomain>` and run tests T-15, T-20 … T-26 from T6 | ☑ |
| 7 | Tag the release in Git and push: `git tag -a v1.0` → `git push --follow-tags` | ☑ |
| 8 | Fill in §2 and `submission/04_Demo.txt` | ☑ |

**FTP alternative:** FileZilla with the host, user and port from *FTP Details*. Type the FTP password from the dashboard straight into FileZilla, and never save it in the repository or report.

---

## 2. Launch Evidence

| Item | Value |
|------|-------|
| Public HTTPS URL | `https://assetnurdilla.site.je` |
| Launch date | 28.11.2026 |
| Release tag | `v1.1` (first launch: `v1.0`) |
| Final commit ID | `0a2dc20` (tag `v1.1`) |
| Repository | `https://github.com/AssetNurdila/tsis01-personal-website` |

**Screenshots** (taken on 04.12.2026 from the *deployed* site; in `docs/screenshots/live-*.png` and Appendix B of the report). Screenshots 1–6 come from Chrome; the WebKit (Safari engine) screenshot is extra. The address bar is not part of an automated screenshot. The URL is shown in each caption, and HTTPS is proved by T-20. Screenshot 7 is not included because it would show my hosting account.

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
- Resolved in v1.1: scripts and styles are cached for 7 days, so their URLs now carry a version (`?v=1.1`) that is raised on every release (DEF-07).

---

## 3. Reflection (400–600 words)

> ✏️ **This is a draft based on what actually happened while building the project.** Rewrite it in your own words, add your real experience (deployment, user test, translation review), and keep it between 400 and 600 words. The current draft is about 520 words.

**From first prompt to launch**

My first prompt to the AI assistant was very short. I attached the assignment PDF and asked it to do the first task in English. Because I gave the whole PDF, the assistant could turn the assignment into a structured requirements baseline: twelve functional and nine non-functional requirements, nine user stories and seventeen acceptance criteria, each with a stable ID. This was the most important change in how I worked. Before this project I would have asked an AI to "make me a website" and then fixed whatever came out. Here the requirements, the privacy rules and the design came first. The code was generated from them, so every line can be traced back to a reason.

The first generated version already worked in three languages, but it was not finished. Testing it in a real browser found a serious defect: after reloading the page in Kazakh, the education timeline and the project cards stayed invisible. The animation code had started observing elements while the page was still hidden, so they were never revealed. A second defect broke the mobile header at 360 pixels. An agentic review then found three more problems: the menu button's screen-reader label stayed in English, old Safari versions would crash the menu, and the language buttons had no full names. I accepted these fixes, changed one suggestion about HSTS because my domain is shared, and rejected the idea of using Google Fonts, because it would send visitors' data to a third party and conflict with my privacy requirement.

**What I verified**

I did not trust the generated code just because it looked correct. An automated script checks that all three dictionaries have the same keys, that every link and image exists, that every image has translated alternative text, and that no phone number, ID number or secret is published. I tested language switching, persistence, the mobile menu, keyboard navigation, error handling and both colour themes in the browser. On the deployed site I checked the HTTPS redirect, the security headers, the custom 404 page and every file's status. Lighthouse gave the Home page 100 for accessibility, best practices and SEO, and the page became visible in 0.7 seconds even on a throttled phone connection. The same pages also worked in the Safari engine. Deployment itself found two problems that local tests had missed: the hosting sets its own cookie, so my privacy statement had to change, and browsers kept old files after a re-upload. Finally, a friend tested the site on an iPhone without any help: all six tasks, such as switching to Kazakh, finding my school and opening a project link, took one or two taps, and there were no questions.

**Remaining limitations**

The translations are done in the browser, so search engines mainly see the English version, and lists such as subjects and projects need JavaScript. The free hosting has resource limits and can be slow. Lighthouse found two small accessibility issues, a skipped heading level and short language-button labels, which are planned for the next version. Firefox and Android phones are still not tested.

**Next improvement**

The next step is to generate separate static pages for each language during a build step. That would keep one source of content while giving every language its own URL for search engines and visitors without JavaScript. I would also add a small gallery of my projects with screenshots, and ask native speakers to check every new text before it is published, as they did for the Kazakh and Uzbek versions.

The biggest lesson is that vibe coding is fast only when the engineering around it is careful. The AI wrote most of the code in minutes, but the value came from clear requirements, honest testing and deciding which AI suggestions to reject.
