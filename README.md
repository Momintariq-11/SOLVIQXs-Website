# solviqx.com

Static site, no build step. Pushing to `main` publishes it through Cloudflare.

| File | What it is |
|---|---|
| `index.html` | Home page |
| `privacy.html` | Privacy Policy, ownership and terms |
| `services/`, `_redirects` | All services on one page; other addresses that lead there |
| `about/` | About SOLVIQX: company facts and founder |
| `mobile-app-development/`, `pos-desktop-software/`, `website-development/`, `saas-web-app-development/`, `ai-automation/`, `branding-design/`, `digital-marketing/` | One page per service |
| `software-house-pakistan/`, `software-house-faisalabad/` | Search landing pages |
| `llms.txt`, `sitemap.xml` | Company facts for AI tools; page list for search engines (add new pages to both) |
| `404.html` | Page not found |
| `styles.css`, `script.js` | Look and behaviour, shared by every page |
| `assets/wordmark.svg` | The logo in the top bar and footer |
| `assets/`, `email/` | Icons and share image; images used by email signatures (keep) |

The header and footer are repeated in each HTML file: change them in all of them. After editing `styles.css` or `script.js`, change the `?v=` number where the pages load them.

Run locally: `python3 -m http.server 8000`, then open http://localhost:8000.

The contact form is delivered by email through Web3Forms (free plan). Its key is `FORM_KEY` in `script.js`.

The home page opens with a short welcome (once per visit): markup in `index.html`, animation in `script.js`, look in `styles.css`.

## Changing text

- Headlines, cards, steps, founder note: `index.html` (each part is labelled).
- Questions: `index.html`, part 6 and the search data at the top.
- Front page plates, form key: `script.js`, search for `EDIT:`.
- Colours: the top of `styles.css`.

## After editing styles.css, script.js or the logo

Run `python3 tools/inline.py`. It copies them into every page, so a page still looks right if a phone fails to fetch other files.
