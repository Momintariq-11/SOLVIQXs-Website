# solviqx.com

A static website. You edit the files in `src/`, run one command, and the finished pages appear in `public/`.
Saving to the `main` branch on GitHub publishes `public/` through Cloudflare.

```bash
python3 tools/build.py
```

## Folders

| Folder or file | What it is |
|---|---|
| `src/pages/<page>/` | One folder per web address, with that page's files |
| `src/pages/home/` | The home page, one numbered folder per section, in the order they appear |
| `src/shared/` | Things many pages use: top bar, footer, buttons, headings, scrolling |
| `public/` | What goes online. Pages here are **built**: do not edit them |
| `tools/build.py` | Puts the pages together. It also sets the order of the style and script files |
| `wrangler.jsonc` | Tells Cloudflare to publish `public/` |

Every folder and file is described in [src/README.md](src/README.md).

## Where to change things

| To change | Open this folder |
|---|---|
| Top bar, footer | `src/shared/top-bar/`, `src/shared/footer/` |
| A home page section | `src/pages/home/`, then the section's folder (for example `07-measures/`) |
| Pictures on the capability cards | `src/pages/home/05-capabilities/` |
| Another page | `src/pages/<page>/` |
| Questions on the home page | `src/pages/home/09-questions/` **and** the search data in `src/pages/home/home.html` |
| Colours | the top of `src/shared/foundations/foundations.css` |
| Logo | `public/assets/wordmark.svg` and `wordmark-colour.svg` |

## How screen sizes work

Each style file holds its own rules for tablets, phones, short and sideways screens, below its main rules.

## Adding a page

1. Make `src/pages/<address>/<address>.html`, starting from a similar page, and change its text and search details.
   It is published at `solviqx.com/<address>/`.
2. If it needs its own look or behaviour, add `<address>.css` or `.js` beside it and list it in `tools/build.py`.
3. Add the address to `public/sitemap.xml` and `public/llms.txt`.
4. Link to it from another page.
5. Run the build command.

## Other published files

`public/assets/` (icons, share image, logo), `public/email/` (pictures used by email signatures: keep them),
`public/_redirects` (old addresses), `public/robots.txt`, and the long-named `.txt` file (search engine notification key).

## Preview on your computer

```bash
python3 -m http.server 8000 --directory public
```

Then open http://localhost:8000.

The contact form is delivered by email through Web3Forms (free plan). Its key is `FORM_KEY` in
`src/pages/home/10-contact/contact.js`.
