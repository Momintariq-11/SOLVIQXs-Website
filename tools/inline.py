"""Puts styles.css, script.js and the logo inside every page, so a page looks and works right even when
the phone or network fails to fetch any other file.

Run after editing styles.css, script.js or the wordmark pictures:  python3 tools/inline.py
Do not edit between <style id="site-css"> or <script id="site-js"> in the pages: it is overwritten here.
"""
import pathlib
import re
import urllib.parse

R = pathlib.Path(__file__).resolve().parent.parent
css = (R / 'styles.css').read_text().strip()
js = (R / 'script.js').read_text().strip()
assert '</style' not in css.lower() and '</script' not in js.lower(), 'a closing tag inside styles.css or script.js would cut the page short'
symbol = re.search(r'<symbol id="wm".*?</symbol>', (R / 'assets/wordmark.svg').read_text(), re.S).group(0)
sheet = f'<svg id="site-logo" width="0" height="0" style="position:absolute" aria-hidden="true">{symbol}</svg>'
colour = 'data:image/svg+xml,' + urllib.parse.quote((R / 'assets/wordmark-colour.svg').read_text().strip(), safe=" =:/,.-'()#").replace('"', '%22').replace('#', '%23')

STYLE = re.compile(r'<link rel="stylesheet" href="/styles\.css[^"]*">|<style id="site-css">.*?</style>', re.S)
SCRIPT = re.compile(r'<script src="/script\.js[^"]*"></script>|<script id="site-js">.*?</script>', re.S)

pages = 0
for page in sorted(R.rglob('*.html')):
    t = page.read_text()
    if not STYLE.search(t):
        continue
    t, a = STYLE.subn(lambda m: f'<style id="site-css">\n{css}\n</style>', t)
    t, b = SCRIPT.subn(lambda m: f'<script id="site-js">\n{js}\n</script>', t)
    assert a == 1 and b == 1, (page, a, b)
    if '<svg id="site-logo"' in t:
        t = re.sub(r'<svg id="site-logo".*?</svg>', lambda m: sheet, t, flags=re.S)
    else:
        t, n = re.subn(r'<body[^>]*>', lambda m: m.group(0) + '\n' + sheet, t, count=1)
        assert n == 1, page
    t = t.replace('<use href="/assets/wordmark.svg#wm"/>', '<use href="#wm"/>')
    t, n = re.subn(r'(<img class="low" src=")[^"]*(")', lambda m: m.group(1) + colour + m.group(2), t)
    assert n == 1, (page, 'footer logo', n)
    page.write_text(t)
    pages += 1
assert pages, 'no pages found'
print('built', pages, 'pages')
