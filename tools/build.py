"""Build the single-file offline app (Scarlet-Thread.html) from source/.

Inlines the stylesheets and scripts named in source/index.html, embeds the map
GeoJSON so the app works from file://, and copies the downloadable boundary data
next to the output, along with the standalone resource pages. Also gathers the website's files into site/
for the Cloudflare Worker (worker/).

    python3 tools/build.py
"""
import json, os, pathlib, re, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'source'
OUT = ROOT / 'Scarlet-Thread.html'
MAPS = {'land': 'land.json', 'herod': 'herod.json', 'provinces200': 'provinces200.json'}

# fetch() calls that cannot work from file:// and their embedded replacements.
OFFLINE = {
    'map.js': ("fetch(key+'.json')", "Promise.resolve({ok:true,json:()=>embeddedMaps[key]})"),
    'app.js': ("fetch('land.json')", "Promise.resolve({json:()=>embeddedMaps.land})"),
}


def script(name):
    js = (SRC / name).read_text()
    if name in OFFLINE:
        old, new = OFFLINE[name]
        if old not in js:
            raise SystemExit(f'{name}: expected {old!r} to inline map data')
        js = js.replace(old, new)
    return js


# The site's public address, for the absolute links that link previews and search results need.
SITE = 'https://scarlet-thread.jtford727.workers.dev'
DEFAULT_DESCRIPTION = 'Explore the people, places, and unfolding story of Scripture.'


def head_tags(html, name):
    """Give a page the site icons (tools/build_icons.py) and the Open Graph and Twitter tags that show the logo,
    title, and description when it is searched or shared. Replaces the inline SVG icon the source pages carry."""
    title = re.search(r'<title>(.*?)</title>', html, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', html)
    title = title.group(1).strip() if title else 'Scarlet Thread'
    desc = desc.group(1) if desc else DEFAULT_DESCRIPTION
    # Cloudflare serves pages without .html, and the app at the root.
    url = SITE + '/' + ('' if name == OUT.name else name.removesuffix('.html'))
    tags = f'''<link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48">
<link rel="icon" type="image/svg+xml" href="favicon.svg">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<meta name="theme-color" content="#1D2230">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Scarlet Thread">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Scarlet Thread: a scarlet thread wound around a cross">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{SITE}/og-image.png">'''
    html = re.sub(r'<link rel="icon"[^>]*>\n?', '', html)
    if '</title>' not in html:
        raise SystemExit(f'{name}: no <title> to put the icon and share tags after')
    return html.replace('</title>', '</title>\n' + tags, 1)


def main():
    html = (SRC / 'index.html').read_text()
    html = re.sub(r'<link rel="stylesheet" href="([\w.-]+\.css)">',
                  lambda m: f'<style>{(SRC / m.group(1)).read_text()}</style>', html)
    maps = {k: json.loads((SRC / f).read_text()) for k, f in MAPS.items()}
    embedded = '<script>const embeddedMaps=' + json.dumps(maps, separators=(',', ':')) + ';</script>'
    first = True

    def inline(m):
        nonlocal first
        tag = f'<script>{script(m.group(1))}</script>'
        if first:
            first = False
            return embedded + tag
        return tag

    html = re.sub(r'<script src="([\w.-]+\.js)"></script>', inline, html)
    if '</script>' in html.split('<script>')[0]:
        raise SystemExit('unexpected markup before first script')
    OUT.write_text(head_tags(html, OUT.name) + '\n')
    for f in PAGES:
        if f.endswith('.html'):
            (ROOT / f).write_text(head_tags((SRC / f).read_text(), f))
        else:
            shutil.copyfile(SRC / f, ROOT / f)
    for d in DATA_DIRS:
        shutil.rmtree(ROOT / d, ignore_errors=True)
        shutil.copytree(SRC / d, ROOT / d)
    publish()
    print(f'Built {OUT.name}: {len(html) // 1024} KB, and site/ for Cloudflare')


def publish():
    """Gather what the website serves into site/, which the Cloudflare Worker publishes (worker/wrangler.jsonc).
    Hard links, so it takes no extra disk space. A folder of its own keeps source/, tools/ and the Worker's local
    database out of the published site."""
    site = ROOT / 'site'
    shutil.rmtree(site, ignore_errors=True)
    site.mkdir()
    for f in (OUT.name,) + PAGES:
        os.link(ROOT / f, site / f)
    for d in DATA_DIRS:
        shutil.copytree(ROOT / d, site / d, copy_function=os.link)


# Files copied beside Scarlet-Thread.html: the standalone pages, their scripts, and the downloadable map data.
PAGES = ('herod.json', 'provinces200.json', 'gospels-in-parallel.html', 'deep-dives.html', 'church-history.html',
         'about-the-bible.html', 'the-bible.html', 'ologies.html', 'bible-translations.html', 'word-study.html', 'connections.html', 'connections-data.js', 'apologetics.html', 'apologetics-data.js', 'apologetics-texts.js', 'apologetics-papers.js', 'theologians.html', 'theologians-data.js', 'theology-data.js', 'about.html', 'privacy.html', 'terms.html', 'kit.css', 'kit.js', 'nav.js', 'theme.js', 'reftagger.js',
         'wordlink.js', 'favicon.ico', 'favicon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'og-image.png',
         'site.webmanifest')
# Data loaded on demand from folders beside the pages: Word Study (tools/build_words.py), Study's chapter text a book
# at a time (tools/build_bible.py), and Tyndale's study notes a book at a time (tools/build_study_notes.py).
DATA_DIRS = ('words', 'bible', 'tyndale')


if __name__ == '__main__':
    main()
