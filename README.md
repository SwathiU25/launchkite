# launchkite.in

The website for **Launchkite**, a product and growth studio run by Swathi Unni.
Live at **https://launchkite.in** (hosted on GitHub Pages from the `main` branch).

> **Not open source.** This repository is public only so the site can be published.
> All content is © Launchkite, all rights reserved. See [LICENSE](LICENSE).

---

## At a glance

| | |
|---|---|
| What it is | One static web page with full-screen sub-pages for the booking form, privacy policy and terms |
| Built with | Plain HTML, CSS and JavaScript. No framework, no build step, no npm packages |
| Hosting | GitHub Pages, branch `main`, folder `/` (root) |
| Domain | launchkite.in, registered at Hostinger (DNS stays there) |
| Email | Zoho Mail. Its DNS records are separate: never change them when editing website records |
| Enquiry form | [Web3Forms](https://web3forms.com) sends answers to hello@launchkite.in |
| Call booking | Google Calendar appointment page, shown after the form is sent |
| Backend / database | None |

## Files

| Path | What it is |
|---|---|
| `index.html` | The page and all its sections. `#book` opens the booking form, `#privacy` the privacy policy, `#terms` the terms of use |
| `css/site.css` | All styles, light and dark theme |
| `js/theme.js` | Applies the saved light/dark theme before the page paints |
| `js/site.js` | Hero kite, scroll effects, rocket animation, service carousels, FAQ, booking form, full-screen pages |
| `kite.jpg`, `kite-light.png` | Hero kite (dark / light theme) |
| `rocket-hd/`, `rocket-lt/` | 94 frames each for the scroll-driven rocket (dark / light theme) |
| `work/` | Service examples: images, videos and video posters |
| `swathi.jpg` | About photo |
| `og.jpg` | Link preview image for WhatsApp, LinkedIn etc. (1200×630) |
| `404.html` | "Page not found" page |
| `CNAME` | Tells GitHub Pages to serve the site on launchkite.in |
| `.nojekyll`, `robots.txt`, `sitemap.xml` | GitHub Pages and search engine housekeeping |
| `LICENSE` | All rights reserved notice |

## How changes go live

`main` is protected: nothing reaches it without a pull request.

1. Make changes on a new branch (for example `update-faq`).
2. Open a pull request into `main` and review the changes.
3. Merge the pull request. GitHub Pages publishes it in a minute or two.

**Before merging, check:**
- The page locally: run `python3 -m http.server 8000` in this folder and open http://localhost:8000.
  (The form only sends from launchkite.in.)
- A phone size (360×640 and 390×844) and both light and dark theme.
- If you replaced an image, video, `css/site.css` or `js/site.js` under the same name, bump its `?v=` number in `index.html`, so phones don't keep showing the old copy.

## Security

- The site is static files only: no server, database, login or admin panel to attack.
- A Content Security Policy at the top of `index.html` allows only this site's own files, Google Fonts and the Web3Forms API.
  If you add an outside service (analytics, chat widget, video embed), add its address to the policy or the browser will block it.
- Keep all scripts in `js/` files. Inline `<script>` blocks and `onclick=` attributes are blocked by the policy.
- The Web3Forms access key in `js/site.js` is meant to be public. It can only send enquiries to hello@launchkite.in.
- **This repository is public: never commit passwords, tokens, client files or private notes.**
- Keep 2-step verification on for GitHub, Hostinger, Zoho, Google and Web3Forms.
- GitHub settings: launchkite.in verified under Settings → Pages, HTTPS enforced, `main` branch protected.

## Contact

hello@launchkite.in · [Instagram](https://www.instagram.com/launchkite/) · [LinkedIn](https://www.linkedin.com/company/launchkite/)
