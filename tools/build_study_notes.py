"""Build the Study notes panel's notes (source/tyndale/<book>.js) from the Tyndale Open Study Notes.

    python3 tools/build_study_notes.py

Downloads the Tyndale Open Study Notes once into tools/tyndale-data/ (CC BY-SA 4.0, Tyndale House Publishers,
tyndaleopenresources.com) and writes one script per book, loaded on demand when a Study notes panel opens a chapter.
Each file calls studyNotesBook(id, about, chapters):
  - about: the book's summary (purpose, author, date, setting) as [label, html] pairs, from BookIntroSummaries.xml
  - chapters: one array per chapter of notes [verse, label, html], in Tyndale's order (a note on a passage comes before
    the notes on its verses). verse is the first verse the note covers (0 for a psalm title or a whole chapter), label
    is Tyndale's reference ("1:1–2:3"), and html is the note with its references linked to the reader
    (#view=study&chapter=<book>-<chapter>&verse=<verse>). A note that spans chapters is listed under its first chapter.
Changes from the original: the XML is reformatted for the panel and its references link into the Study reader;
the wording is unchanged.
"""
import html, io, json, pathlib, re, urllib.request, zipfile

from build_bible import book_ids

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'source' / 'tyndale'
CACHE = ROOT / 'tools' / 'tyndale-data'
ZIP_URL = 'https://tyndaleopenresources.com/wp-content/themes/tyndale-openresources/files/tyndale_open-studynotes.zip'

# Tyndale's book codes, in canonical order. Item names write numbered books with roman numerals (IChr), links with
# digits (1Chr); both are accepted.
CODES = ('Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Pr Eccl Song Isa '
         'Jer Lam Ezek Dan Hos Joel Amos Obad Jon Mic Nah Hab Zeph Hagg Zech Mal Matt Mark Luke John Acts Rom 1Cor '
         '2Cor Gal Eph Phil Col 1Thes 2Thes 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1Jn 2Jn 3Jn Jude Rev').split()
ROMAN = {'1': 'I', '2': 'II', '3': 'III'}

# Tyndale's span classes -> the panel's markup.
SPANS = {
    'sn-excerpt': ('<b class="sn-x">', '</b>'), 'sn-ref': ('<b>', '</b>'),
    'ital': ('<i>', '</i>'), 'hebrew': ('<i>', '</i>'), 'greek': ('<i>', '</i>'), 'latin': ('<i>', '</i>'),
    'aramaic': ('<i>', '</i>'), 'divine-name-ital': ('<i class="sc">', '</i>'), 'sn-excerpt-roman': ('<span>', '</span>'),
    'ital-bold': ('<b><i>', '</i></b>'), 'sup': ('<sup>', '</sup>'), 'sub': ('<sub>', '</sub>'),
    'sn-hebrew-chars': ('<span lang="he">', '</span>'),
    **{k: ('<span class="sc">', '</span>') for k in
       ('sc', 'era', 'divine-name', 'sn-excerpt-divine-name', 'sn-excerpt-sc', 'sn-sc', 'sn-ref-sc')},
}


def fetch():
    CACHE.mkdir(parents=True, exist_ok=True)
    path = CACHE / 'studynotes.zip'
    if not path.exists():
        print('downloading Tyndale Open Study Notes')
        req = urllib.request.Request(ZIP_URL, headers={'User-Agent': 'Mozilla/5.0'})
        path.write_bytes(urllib.request.urlopen(req).read())
    z = zipfile.ZipFile(io.BytesIO(path.read_bytes()))
    return lambda name: z.read(next(n for n in z.namelist() if n.endswith('/' + name))).decode('utf-8')


def books():
    ids = book_ids()
    out = {}
    for code, id in zip(CODES, ids):
        out[code] = id
        if code[0] in ROMAN:
            out[ROMAN[code[0]] + code[1:]] = id
    return out


BOOK = books()
ONE_CHAPTER = {'obadiah', 'philemon', '2-john', '3-john', 'jude'}


def ref(r):
    """'Gen.1.22-25' -> ('genesis', 1, 22); 'Ps.7.title' -> ('psalms', 7, 0); 'Ps.142' -> ('psalms', 142, 0)."""
    parts = r.split('-')[0].split('.')
    if parts[0] not in BOOK:
        raise SystemExit(f'unknown book in reference {r!r}')
    num = lambda s: int(re.match(r'\d*', s).group() or 0)
    c = num(parts[1]) if len(parts) > 1 else 1
    v = num(parts[2]) if len(parts) > 2 else 0
    return BOOK[parts[0]], c or 1, v


def link(r):
    b, c, v = ref(r)
    return f'#view=study&amp;chapter={b}-{c}' + (f'&amp;verse={v}' if v else '')


def markup(s):
    """A note's XML body -> panel html."""
    def span(m):
        cls = m.group(1)
        if cls not in SPANS:
            raise SystemExit(f'unknown span class {cls!r}')
        return SPANS[cls][0] + m.group(2) + SPANS[cls][1]
    # Innermost spans first, until none are left.
    while True:
        t = re.sub(r'<span class="([\w-]+)">((?:(?!<span)[\s\S])*?)</span>', span, s)
        if t == s:
            break
        s = t
    s = re.sub(r'<a href="\?bref=([^"]+)">', lambda m: f'<a href="{link(m.group(1))}">', s)
    paras = re.findall(r'<p class="[\w-]+"[^>]*>([\s\S]*?)</p>', s)
    s = '<br>'.join(p.strip() for p in paras)
    return re.sub(r'\s+', ' ', s)


def notes(xml):
    by = {}
    for name, body in re.findall(r'<item name="([^"]+)" typename="StudyNote"[^>]*>[\s\S]*?<body>([\s\S]*?)</body>', xml):
        b, c, v = ref(name)
        # The note's own reference leads it: <span class="sn-ref">1:1</span>, or for a psalm title
        # <a ..><span class="sn-ref">3:</span><span class="sn-ref-sc">title</span></a>.
        m = re.match(r'\s*<p class="[\w-]+"[^>]*>((?:<a [^>]*>)?(?:<span class="sn-ref(?:-sc)?">[\s\S]*?</span>)+(?:</a>)?)\s*', body)
        if not m:
            raise SystemExit(f'{name}: no reference at the start of the note')
        label = html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip()
        body = body[:m.start(1)] + body[m.end():]
        if label.endswith('title'):
            v, label = 0, 'Title'
        if b in ONE_CHAPTER:
            label = re.sub(r'^1:', '', label)
        by.setdefault(b, {}).setdefault(c, []).append([v, label, markup(body)])
    return by


def about(xml):
    out = {}
    for title, refs, body in re.findall(r'<item name="\w+" typename="BookIntroSummary"[^>]*>\s*<title>([^<]*)</title>\s*'
                                        r'<refs>([^<]*)</refs>\s*<body>([\s\S]*?)</body>', xml):
        rows, label = [], None
        for cls, text in re.findall(r'<p class="([\w-]+)"[^>]*>([\s\S]*?)</p>', body):
            if cls == 'intro-sidebar-h1':
                label = html.unescape(text.strip())
            elif cls == 'intro-sidebar-body-fl' and label:
                rows.append([label, markup(f'<p class="x">{text}</p>')])
        out[ref(refs)[0]] = rows
    return out


def main():
    read = fetch()
    by, abouts = notes(read('StudyNotes.xml')), about(read('BookIntroSummaries.xml'))
    OUT.mkdir(parents=True, exist_ok=True)
    for f in OUT.glob('*.js'):
        f.unlink()
    total = 0
    head = ('/* Generated by tools/build_study_notes.py. Adapted from Tyndale Open Study Notes, (C) 2022 Tyndale House '
            'Publishers, CC BY-SA 4.0; the original work is available for free at http://www.tyndaleopenresources.com. '
            'Changes: reformatted, with references linked to the Study reader. Do not edit. */\n')
    for id in book_ids():
        chs = by.get(id, {})
        if not chs:
            print('no notes for', id)
        n = max(chs) if chs else 0
        rows = [chs.get(c, []) for c in range(1, n + 1)]
        total += sum(map(len, rows))
        js = json.dumps([id, abouts.get(id, []), rows], ensure_ascii=False, separators=(',', ':'))
        (OUT / f'{id}.js').write_text(head + f'studyNotesBook({js[1:-1]});\n')
    size = sum(f.stat().st_size for f in OUT.glob('*.js'))
    print(f'Wrote {total} notes for {len(by)} books to source/tyndale/ ({size // 1024} KB)')


if __name__ == '__main__':
    main()
