# solviqx.com

Static site, no build step. Pushing to `main` publishes it through Cloudflare.

| File | What it is |
|---|---|
| `index.html` | Home page |
| `privacy.html` | Privacy Policy, ownership and terms |
| `software-house-pakistan/`, `software-house-faisalabad/` | Search landing pages |
| `404.html` | Page not found |
| `styles.css`, `script.js` | Look and behaviour, shared by every page |
| `assets/wordmark.svg` | The logo in the top bar and footer |
| `assets/`, `email/` | Icons and share image; images used by email signatures (keep) |

The header and footer are repeated in each HTML file: change them in all five. After editing `styles.css` or `script.js`, change the `?v=` number where the pages load them.

Run locally: `python3 -m http.server 8000`, then open http://localhost:8000.

The contact form is delivered by email through Web3Forms (free plan). Its key is `FORM_KEY` in `script.js`.

## Changing text

- Headlines, cards, steps, founder note: `index.html` (each part is labelled).
- Questions, front page plates, form key: `script.js`, search for `EDIT:`.
- Colours: the top of `styles.css`.
