# launchkite.in

The Launchkite website: a static site hosted on GitHub Pages.

## Stack

- Plain HTML, CSS and JavaScript. No framework, no build step, no npm packages.
- Fonts: Open Sans from Google Fonts.
- Enquiry form: [Web3Forms](https://web3forms.com), which sends answers to hello@launchkite.in. The access key in `js/site.js` is public by design.
- Booking: Google Calendar appointment page (linked from the thank-you screen).
- Hosting: GitHub Pages, served from the `main` branch root. The domain is at Hostinger; email (Zoho) DNS records are separate and must not be changed.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page: all sections, plus the booking form, privacy policy and terms (full-screen pages opened by `#book`, `#privacy`, `#terms`) |
| `css/site.css` | All styles (light and dark theme) |
| `js/theme.js` | Sets the saved light/dark theme before the page paints |
| `js/site.js` | Hero kite, scroll animations, rocket frames, service carousels, FAQ, form, full-screen pages |
| `kite.jpg`, `kite-light.png` | Hero kite (dark / light theme) |
| `rocket-hd/`, `rocket-lt/` | 94 frames each for the scroll-driven rocket (dark / light theme) |
| `work/` | Service tiles: images, videos and video posters |
| `swathi.jpg` | About photo |
| `og.jpg` | Link preview image (1200×630) |
| `404.html`, `robots.txt`, `sitemap.xml`, `CNAME`, `.nojekyll` | GitHub Pages housekeeping |

## Making changes

1. Work on a branch, open a pull request, and merge into `main`. Merging to `main` puts the change live in a minute or two.
2. Preview locally: `python3 -m http.server 8000` in the repo folder, then open http://localhost:8000. (The form only sends from launchkite.in.)
3. When you replace an image, video, `css/site.css` or `js/site.js` under the same name, bump its `?v=` number in `index.html` so phones don't keep the cached copy.
4. Check phones too (360×640, 390×844) and both themes.

## Security

- No server, database or admin panel. The site is static files only.
- A Content Security Policy in `index.html` allows only this site's own files, Google Fonts and the Web3Forms API. If you add a new outside service (analytics, a chat widget, an embed), add its host to the policy or it will be blocked.
- Keep scripts in `js/` files. Inline `<script>` blocks and `onclick=` attributes are blocked by the policy.
- Never commit passwords, tokens or private data. This repository is public.
- Keep 2-step verification on for GitHub, Hostinger, Zoho, Google and Web3Forms.
- In GitHub: verify launchkite.in under Settings → Pages (prevents domain takeover), enforce HTTPS, and protect the `main` branch.
