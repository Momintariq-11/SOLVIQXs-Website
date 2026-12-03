"""Builds the website: reads the editable files in src/ and writes the finished pages into public/.

    python3 tools/build.py          build every page
    python3 tools/build.py --check  only report pages in public/ that are out of date

Edit files in src/ only. Cloudflare publishes the public/ folder exactly as it is, so build before saving to git.

How a page is put together
  src/pages/<name>/<name>.html   one folder per web address: pages/about/about.html becomes solviqx.com/about/
  <!-- include: x.html -->        is replaced by src/x.html (top bar, footer, home page sections ...)
  <!-- styles -->                 is replaced by the files in STYLES below
  <!-- script -->                 is replaced by the files in SCRIPTS below

Styles, script and logo are written inside every page, so a page looks and works right even when a phone
or network fails to fetch any other file.
"""
import datetime
import html
import json
import pathlib
import re
import sys
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PUBLIC = ROOT / 'src', ROOT / 'public'

HOME = 'pages/home'

# Style files, in order. Order matters: when two rules are equally specific, the later file wins.
STYLES = [
    'shared/foundations/foundations', 'shared/buttons/buttons', f'{HOME}/01-welcome-screen/welcome-screen',
    'shared/scrolling/reveal-on-scroll', 'shared/top-bar/top-bar', 'shared/pull-to-reload/pull-to-reload', 'shared/section-headings/section-headings',
    f'{HOME}/02-first-screen/first-screen',
    f'{HOME}/05-capabilities/sample-pictures-phones', f'{HOME}/05-capabilities/sample-pictures-computers',
    f'{HOME}/05-capabilities/sample-pictures-boards',
    f'{HOME}/03-what-we-do/what-we-do', f'{HOME}/05-capabilities/capabilities', f'{HOME}/04-approach/approach',
    f'{HOME}/08-founder/founder', f'{HOME}/09-questions/questions', f'{HOME}/10-contact/contact',
    'shared/footer/footer', 'pages/privacy/privacy', 'shared/content-pages/content-pages', f'{HOME}/06-work/work',
    'pages/partnership/partnership', f'{HOME}/07-measures/measures', 'shared/scrolling/menu-link-landings',
    'shared/silver-headings/silver-headings', 'shared/reduced-motion/reduced-motion',
]

# Script files, in order. A pair (condition, files) runs those files only on pages that match.
SCRIPTS = [
    'shared/foundations/shared-helpers', f'{HOME}/01-welcome-screen/welcome-screen',
    'shared/section-headings/big-section-words', 'shared/top-bar/menu-highlight', 'shared/scrolling/smooth-wheel-scroll', 'shared/pull-to-reload/pull-to-reload',
    'shared/scrolling/reveal-on-scroll', 'shared/number-counting/counting-numbers', 'shared/footer/footer-name',
    ("$('.hero')", [
        f'{HOME}/05-capabilities/sample-pictures-phones', f'{HOME}/05-capabilities/sample-pictures-computers',
        f'{HOME}/05-capabilities/sample-pictures-boards', f'{HOME}/02-first-screen/service-plates',
        f'{HOME}/09-questions/questions', f'{HOME}/10-contact/sent-animation', f'{HOME}/10-contact/contact',
        f'{HOME}/used-by-several-sections/word-by-word-text', f'{HOME}/08-founder/founder',
        f'{HOME}/03-what-we-do/what-we-do', f'{HOME}/05-capabilities/capability-cards',
        f'{HOME}/04-approach/approach', f'{HOME}/used-by-several-sections/section-links',
    ]),
    ("$('.p-doc')", ['pages/privacy/privacy']),
    'shared/page-wiring/page-wiring', 'shared/scrolling/remember-place',
]

# Pages whose web address is not simply their folder name
SPECIAL_ADDRESSES = {'home': 'index.html', 'privacy': 'privacy.html', 'not-found': '404.html'}


GOOGLE_TAG = """<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KF6CWN9G"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
"""


def read(path):
    return (SRC / path).read_text()


def compact_css(text):
    """Drops comments and indentation, so pages stay light however well the sources are explained."""
    text = re.sub(r'/\*.*?\*/', '', text, flags=re.S)
    return '\n'.join(line.strip() for line in text.splitlines() if line.strip())


def compact_js(text):
    """Drops comments that stand on their own lines. Code lines are left exactly as written."""
    kept, inside = [], False
    for line in text.splitlines():
        bare = line.strip()
        if inside:
            inside = '*/' not in bare
        elif bare.startswith('/*'):
            inside = '*/' not in bare
            assert inside or bare.endswith('*/'), f'keep code off a comment line: {bare[:60]}'
        elif bare and not bare.startswith('//'):
            kept.append(line.rstrip())
    return '\n'.join(kept)


def all_styles():
    return compact_css('\n'.join(read(f'{name}.css') for name in STYLES))


def all_script():
    parts = ['(() => {']
    for item in SCRIPTS:
        if isinstance(item, str):
            parts.append(read(f'{item}.js'))
        else:
            condition, names = item
            parts += [f'  if ({condition}) {{', *(read(f'{name}.js') for name in names), '  }']
    parts.append('})();')
    return compact_js('\n'.join(parts))


def logo():
    """The wordmark used by the top bar (a hidden drawing) and the large footer name (a picture)."""
    symbol = re.search(r'<symbol id="wm".*?</symbol>', (PUBLIC / 'assets/wordmark.svg').read_text(), re.S).group(0)
    sheet = f'<svg id="site-logo" width="0" height="0" style="position:absolute" aria-hidden="true">{symbol}</svg>'
    colour = (PUBLIC / 'assets/wordmark-colour.svg').read_text().strip()
    colour = 'data:image/svg+xml,' + urllib.parse.quote(colour, safe=" =:/,.-'()#").replace('"', '%22').replace('#', '%23')
    return sheet, colour


def page_sources():
    """A page is the .html file named after its own folder: pages/about/about.html. Home sections are not pages."""
    return sorted(f for f in (SRC / 'pages').rglob('*.html') if f.stem == f.parent.name)


def company_details():
    """Company and website details for pages other than the home page, copied from the home page so they never differ."""
    blocks = [json.loads(b) for b in re.findall(r'<script type="application/ld\+json">\s*(.*?)\s*</script>',
                                                read(f'{HOME}/home.html'), re.S)]
    org = next(b for b in blocks if 'Organization' in b.get('@type', ''))
    keep = ('@context', '@type', '@id', 'name', 'url', 'logo', 'description', 'email', 'telephone', 'address', 'contactPoint', 'sameAs')
    site = next(b for b in blocks if b.get('@type') == 'WebSite')
    return '\n'.join(f'<script type="application/ld+json">\n{json.dumps(b, ensure_ascii=False)}\n</script>'
                     for b in (site, {k: org[k] for k in keep}))


def full_text(pages):
    """public/llms-full.txt: the readable text of every page, for AI tools."""
    parts = []
    for name, page in pages:
        main_part = re.search(r'<main.*?</main>', page, re.S)
        if name == '404.html' or not main_part:
            continue
        text = re.sub(r'<(script|style|svg|form)\b.*?</\1>', ' ', main_part.group(0), flags=re.S)
        text = re.sub(r'</(p|h\d|li|div|summary|dt|dd)>', '\n', text)
        text = html.unescape(re.sub(r'<[^>]+>', ' ', text))
        lines = [' '.join(line.split()) for line in text.splitlines()]
        address = 'https://solviqx.com/' + name.replace('index.html', '').replace('.html', '')
        parts.append(f'## {address}\n\n' + '\n'.join(line for line in lines if line))
    (PUBLIC / 'llms-full.txt').write_text('# SOLVIQX: full site text\n\n' + '\n\n'.join(parts) + '\n')


def build_page(source, css, js, sheet, colour):
    folder = source.parent.relative_to(SRC / 'pages').as_posix()
    name = SPECIAL_ADDRESSES.get(folder, f'{folder}/index.html')
    home = name == 'index.html'
    date = re.search(r'"dateModified": "([\d-]+)"', source.read_text())
    byline = ''
    if date:
        d = datetime.date.fromisoformat(date.group(1))
        byline = ('<span>By <a href="/about/#founder" rel="author">Muhammad Momin Tariq</a>, Founder · '
                  f'Updated <time datetime="{d}">{d.day} {d:%B %Y}</time></span>')
    values = {
        'byline': byline,
        # the home page links to its own sections; every other page links back to the home page
        'home': '#top' if home else '/',
        'section': '#' if home else '/#',
        'privacy-current': ' aria-current="page"' if name == 'privacy.html' else '',
        'footer-logo': colour,
    }

    def include(match):
        given = dict(re.findall(r'([\w-]+)="([^"]*)"', match.group(2)))
        text = read(match.group(1)).rstrip('\n')
        for key, value in {**values, **given}.items():
            text = text.replace('{{' + key + '}}', value)
        return text

    page = source.read_text()
    page = re.sub(r'<!-- include: (\S+?\.html)((?: [\w-]+="[^"]*")*) -->', include, page)
    left = re.findall(r'\{\{[\w-]+\}\}', page)
    assert not left, (name, 'unfilled', left)
    for marker, text in (('<!-- styles -->', f'<style id="site-css">\n{css}\n</style>'),
                         ('<!-- script -->', f'<script id="site-js">\n{js}\n</script>')):
        assert page.count(marker) == 1, (name, marker)
        page = page.replace(marker, text)
    page, count = re.subn(r'<body[^>]*>', lambda m: m.group(0) + '\n' + sheet, page, count=1)
    assert count == 1, (name, 'no <body>')
    if not home and name != '404.html':
        page = page.replace('</head>', company_details() + '\n</head>', 1)
    # Google tag (Analytics), straight after <head> on every page. The Privacy page describes it.
    page, count = re.subn(r'<head>\n', lambda m: m.group(0) + GOOGLE_TAG, page, count=1)
    assert count == 1, (name, 'no <head>')
    note = '<!-- Built by tools/build.py from src/. Change the files in src/, not this one. -->'
    return name, page.replace('<!doctype html>\n', f'<!doctype html>\n{note}\n', 1)


def write_map():
    """src/README.md: every folder and file, each described by its own first comment."""
    def about(f):
        text = f.read_text()
        if f.suffix == '.html':
            m = re.search(r'<!--\s*(.*?)\s*-->', text, re.S)
            found = re.split(r'\.? (?:Look|Address):', m.group(1))[0] if m else ''
        else:
            m = re.search(r'/\*\s*[\w-]+\.(?:css|js)\s*\n?(.*?)\*/', text, re.S)
            found = m.group(1) if m else ''
        found = ' '.join(found.split()).rstrip('.')
        assert found, f'{f}: start the file with a comment saying what it is for'
        return found

    pages = SRC / 'pages'
    groups = [
        ('Shared by many pages (`shared/`)', sorted({f.parent for f in (SRC / 'shared').rglob('*') if f.is_file()})),
        ('Home page (`pages/home/`)', [pages / 'home', *sorted(d for d in (pages / 'home').iterdir() if d.is_dir())]),
        ('Other pages (`pages/`)', sorted({f.parent for f in pages.rglob('*.html') if 'home' not in f.parts})),
    ]
    order = ['.html', '.css', '.js']
    lines = ['# What is inside src/', '', "One folder for each item. A folder holds that item's content (`.html`), look (`.css`) and behaviour (`.js`).",
             '', 'This map is written by `python3 tools/build.py` from the first comment in each file: do not edit it by hand.']
    for title, folders in groups:
        lines += ['', f'## {title}']
        for folder in folders:
            files = sorted((f for f in folder.iterdir() if f.suffix in order), key=lambda f: (order.index(f.suffix), f.name))
            lines += ['', f'### `{folder.relative_to(SRC).as_posix()}/`', '']
            lines += [f'- [`{f.name}`]({f.relative_to(SRC).as_posix()}): {about(f)}' for f in files]
    (SRC / 'README.md').write_text('\n'.join(lines) + '\n')


def main():
    css, js = all_styles(), all_script()
    assert '</style' not in css.lower() and '</script' not in js.lower(), 'a closing tag would cut the page short'
    sheet, colour = logo()
    sources = page_sources()
    assert sources, 'no pages in src/pages'
    # every style and script file must be listed above, or it would silently be left out
    listed = {f'{n}.css' for n in STYLES} | {f'{n}.js' for i in SCRIPTS for n in ([i] if isinstance(i, str) else i[1])}
    unused = {f.relative_to(SRC).as_posix() for f in SRC.rglob('*') if f.suffix in ('.css', '.js')} - listed
    assert not unused, f'add these to STYLES or SCRIPTS: {sorted(unused)}'
    stale, built = [], []
    for source in sources:
        name, page = build_page(source, css, js, sheet, colour)
        built.append((name, page))
        out = PUBLIC / name
        if '--check' in sys.argv:
            if not out.exists() or out.read_text() != page:
                stale.append(name)
        else:
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_text(page)
    if '--check' in sys.argv:
        print('out of date:', ', '.join(stale) if stale else 'none')
        sys.exit(1 if stale else 0)
    full_text(built)
    write_map()
    print('built', len(sources), 'pages into public/')


if __name__ == '__main__':
    main()
