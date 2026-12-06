"""Build the Old-to-New Testament connection data (source/connections-data.js).

Run:  python3 tools/build_connections.py [download-dir]

Downloads (once, into the cache dir, default tools/xref-data/):
  - OpenBible.info cross references (CC BY), about 340,000 links with reader votes
  - Berean Standard Bible plain text (public domain), used only to spot shared wording

Keeps every link between an Old Testament verse and a New Testament verse with at least MIN_VOTES votes,
and marks a link as "shared wording" when the two BSB passages share a run of words long enough to be a
quotation or close paraphrase. Writes one script (not JSON) so the page works when opened from disk.
"""
import io, json, pathlib, re, sys, urllib.request, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'source' / 'connections-data.js'
CACHE = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'tools' / 'xref-data'
XREF_URL = 'https://a.openbible.info/data/cross-references.zip'
BSB_URL = 'https://bereanbible.com/bsb.txt'
MIN_VOTES = 3

# OpenBible's OSIS codes, in canonical order; the index is the book number used in the output.
CODES = ('Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer '
         'Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal '
         'Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev').split()
BOOK = {c: i for i, c in enumerate(CODES)}
BSB_NAMES = ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
             '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra', 'Nehemiah', 'Esther', 'Job', 'Psalm', 'Proverbs',
             'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel',
             'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi',
             'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
             'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon',
             'Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude', 'Revelation']
STOP = set('the a an of to in on at by for with from and or but as so then your his her their my our its whose who whom '
           'which that this these those is are was were be been being will shall would should may has have had do does did '
           'not no him them me us you he she it they we i all there when what said says'.split())


def fetch(name, url):
    CACHE.mkdir(parents=True, exist_ok=True)
    if not (CACHE / name).exists():
        print('downloading', name)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        (CACHE / name).write_bytes(urllib.request.urlopen(req).read())
    return (CACHE / name).read_bytes()


def code(ref):
    """'Ps.110.1' -> (book, chapter, verse) packed as book*65536 + chapter*256 + verse."""
    b, c, v = ref.split('.')
    return BOOK[b] * 65536 + int(c) * 256 + int(v)


def load_text():
    text, order = {}, []
    names = {n: i for i, n in enumerate(BSB_NAMES)}
    for line in fetch('bsb.txt', BSB_URL).decode('utf-8-sig').splitlines():
        m = re.match(r'(.+?) (\d+):(\d+)\t(.*)', line)
        if m and m.group(1) in names:
            k = names[m.group(1)] * 65536 + int(m.group(2)) * 256 + int(m.group(3))
            text[k] = re.findall(r"[a-z]+(?:'[a-z]+)?", m.group(4).lower())
            order.append(k)
    return text, order


def span(text, order, pos, a, b):
    if b is None:
        return text.get(a, [])
    words = []
    for k in order[pos.get(a, 0):]:
        if k > b:
            break
        words += text[k]
    return words


def shares_wording(x, y):
    """True when the passages share a run of 4+ consecutive words holding 3 content words, or 5+ words holding 2."""
    prev = [0] * (len(y) + 1)
    for i in range(1, len(x) + 1):
        cur = [0] * (len(y) + 1)
        for j in range(1, len(y) + 1):
            if x[i - 1] == y[j - 1]:
                cur[j] = prev[j - 1] + 1
                if cur[j] >= 4:
                    content = sum(w not in STOP for w in x[i - cur[j]:i])
                    if content >= 3 or (content >= 2 and cur[j] >= 5):
                        return True
        prev = cur
    return False


def main():
    text, order = load_text()
    pos = {k: i for i, k in enumerate(order)}
    raw = zipfile.ZipFile(io.BytesIO(fetch('cross-references.zip', XREF_URL))).read('cross_references.txt').decode()
    links = {}
    for line in raw.splitlines()[1:]:
        a, b, v = line.split('\t')
        v = int(v)
        if v < MIN_VOTES:
            continue
        ends = [r.split('-') for r in (a, b)]
        (a0, *a1), (b0, *b1) = ends
        if (BOOK[a0.split('.')[0]] < 39) == (BOOK[b0.split('.')[0]] < 39):
            continue
        if BOOK[a0.split('.')[0]] >= 39:
            (a0, a1), (b0, b1) = (b0, b1), (a0, a1)
        ot, nt = code(a0), code(b0)
        ot_end, nt_end = (code(e[0]) if e else None for e in (a1, b1))
        key = (ot, nt)
        if key in links and links[key][0] >= v:
            continue
        links[key] = (v, span(text, order, pos, ot, ot_end), span(text, order, pos, nt, nt_end))
    rows = []
    for (ot, nt), (v, x, y) in sorted(links.items()):
        rows += [ot, nt, v, int(shares_wording(x, y))]
    quoted = sum(rows[3::4])
    OUT.write_text('/* Generated by tools/build_connections.py from OpenBible.info cross references (CC BY) and the BSB. '
                   'Do not edit. Rows of four: OT verse, NT verse (book*65536 + chapter*256 + verse), votes, shared wording. */\n'
                   f'const XREF={json.dumps(rows, separators=(",", ":"))};\n')
    print(f'Wrote {OUT.name}: {len(links)} links, {quoted} with shared wording, {OUT.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
