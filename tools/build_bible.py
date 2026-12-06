"""Build the inline Bible text for the Study view (source/bible/<book>.js).

Run after tools/build_connections.py (it reuses that script's download cache and its connection data):
    python3 tools/build_bible.py

Reads the Berean Standard Bible's USFM edition (public domain), which carries the translation's paragraphs, poetry
lines, section headings, and footnotes, so the reader can lay a chapter out the way a printed Bible does.
Writes one script per book, loaded on demand when a chapter opens, so the single-file app stays small and still
works from file://. Each file calls bibleBook(id, chapters, links):
  - chapters: one array of blocks per chapter. A block is [kind, ...items]:
      text blocks  p (paragraph), m (paragraph, no indent), q1 q2 (poetry lines), li1 li2 (list items),
                   pc (centered), qr (right-aligned refrain), d (psalm title); items are a verse number (starts that
                   verse), a string of text, or [footnote html]
      headings     s1 s2 (section), ms (Psalms book), mr (psalm range), qa (acrostic letter), r (parallel passages),
                   each with one string
      b            a stanza break
    A verse the BSB leaves out of the text has no number in the blocks.
  - links: the book's Old-to-New Testament connections, as [chapter, verse, other book id, chapter, verse, votes,
    shared wording 0/1], taken from source/connections-data.js: every link with shared wording, plus thematic links
    with at least MIN_VOTES reader votes (the set Connecting Scripture counts on its overview)
  - quotes (New Testament books only): the words a verse quotes from the Old Testament, as [chapter, verse, start, end]
    character offsets into the verse's text (its strings joined as the blocks give them), for the reader's small caps.
    A quote is a run of words a shared-wording verse has in common with its linked Old Testament passage (that verse
    and the ones on either side), long enough by the same rule build_connections.py uses to mark shared wording
"""
import html, io, json, pathlib, re, shutil, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'source'
OUT = SRC / 'bible'
USFM_URL = 'https://bereanbible.com/bsb_usfm.zip'
MIN_VOTES = 10

from build_connections import STOP, fetch

# USFM book codes, in canonical order.
USFM = ('GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN '
        'HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI '
        '2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV').split()
TEXT = {'p', 'm', 'pmo', 'q1', 'q2', 'li1', 'li2', 'pc', 'qr', 'd'}
HEADS = {'s1', 's2', 'ms', 'mr', 'qa', 'r'}
SKIP = {'id', 'usfm', 'h', 'toc1', 'toc2', 'toc3', 'mt1', 'mt2'}


def book_ids():
    """The Study view's book ids, in canonical order, from source/nt-study.js."""
    js = (SRC / 'nt-study.js').read_text()
    block = js[js.index('const ntBooks=['):js.index('].map(([id,name,section,chapters')]
    ids = re.findall(r"^\['([\w-]+)','", block, re.M)
    if len(ids) != 66:
        raise SystemExit(f'expected 66 books in nt-study.js, found {len(ids)}')
    return ids


def footnote(s):
    """'\\fr 6:1 \\ft Or \\fqa the hem\\f*' body -> 'Or <i>the hem</i>', with references marked for linking."""
    s = re.sub(r'\\fr [^\\]*', '', s)
    s = re.sub(r'\\ref ([^|\\]*)\|[^\\]*\\ref\*', '\x01\\1\x02', s)
    s = re.sub(r'\\fv (\d+)\s*\\fv\*\s*', '\x03\\1\x04', s)
    out, italic = '', False
    for part in re.split(r'(\\ft |\\fqa |\\ft$|\\fqa$)', s):
        if part.startswith('\\ft'):
            italic = False
        elif part.startswith('\\fqa'):
            italic = True
        elif part:
            out += f'<i>{html.escape(part, False)}</i>' if italic else html.escape(part, False)
    out = out.replace('\x01', '<a class="fn-ref">').replace('\x02', '</a>').replace('\x03', '<sup>').replace('\x04', '</sup> ')
    out = re.sub(r'\s+', ' ', out).strip()
    if '\\' in out:
        raise SystemExit(f'unparsed footnote markup: {out}')
    return out


def inline(s):
    """A text line's content -> items: verse numbers, strings, and [footnote]."""
    notes = []
    s = re.sub(r'\\f \+ (.*?)\\f\*', lambda m: notes.append(footnote(m.group(1))) or f'\x00{len(notes) - 1}\x00', s)
    s = re.sub(r'\\wj\*|\\wj ?', '', s)
    items = []
    for i, part in enumerate(re.split(r'\\v (\d+)\s*', s)):
        if i % 2:
            items.append(int(part))
            continue
        for j, bit in enumerate(part.split('\x00')):
            if j % 2:
                items.append([notes[int(bit)]])
            elif bit:
                if '\\' in bit:
                    raise SystemExit(f'unparsed markup: {bit}')
                items.append(bit)
    strings = [k for k, x in enumerate(items) if isinstance(x, str)]
    if strings:
        items[strings[0]] = items[strings[0]].lstrip()
        items[strings[-1]] = items[strings[-1]].rstrip()
    return [x for x in items if x != '']


def parse(text):
    chapters, kind = [], 'p'
    for line in text.splitlines():
        m = re.match(r'\\(\w+)\s?(.*)', line.strip())
        if not m:
            continue
        tag, rest = m.groups()
        if tag in SKIP:
            continue
        if tag == 'c':
            # Headings just before a chapter marker (Psalms' "BOOK II") belong to the new chapter.
            moved = []
            while chapters and chapters[-1] and chapters[-1][-1][0] in HEADS:
                moved.insert(0, chapters[-1].pop())
            chapters.append(moved)
        elif tag == 'b':
            if chapters[-1] and chapters[-1][-1] != ['b']:
                chapters[-1].append(['b'])
        elif tag in HEADS:
            body = re.sub(r'\\ref ([^|\\]*)\|[^\\]*\\ref\*', r'\1', rest).strip()
            if tag == 'r':
                body = body.strip('()')
            chapters[-1].append([tag, body])
        elif tag in TEXT:
            kind = 'm' if tag == 'pmo' else tag
            chapters[-1].append([kind, *inline(rest)])
        elif tag == 'v':
            # A verse with no paragraph marker of its own continues the last kind of block.
            chapters[-1].append([kind, *inline(line.strip())])
        else:
            raise SystemExit(f'unknown USFM marker \\{tag}')
    return chapters


def verse_words(chapters):
    """{(chapter, verse): [(word, start, end, quote)]}: each verse's words, lowercased with curly apostrophes made
    straight as build_connections.py compares them, at offsets into the verse's strings joined as the reader counts
    them. A string is split on its own, so the words at the ends of two poetry lines stay apart. quote numbers the
    quotation the word is inside (0 outside quotation marks), tracked through the chapter: a paragraph that reopens a
    speech with “ starts a new one, and words after a quotation within a speech belong to the speech again."""
    out, word = {}, re.compile(r"[“”‘]|’(?![A-Za-z])|[A-Za-z]+(?:[’'][A-Za-z]+)?")
    for c, blocks in enumerate(chapters, 1):
        v, at, double, single, n = 0, 0, 0, 0, 0
        for block in blocks:
            if block[0] not in TEXT:
                continue
            for x in block[1:]:
                if isinstance(x, int):
                    v, at = x, 0
                    out.setdefault((c, v), [])
                elif isinstance(x, str):
                    for m in word.finditer(x):
                        t = m.group()
                        if t in '“”‘':
                            n += 1
                        if t in '“”':
                            double, single = n if t == '“' else 0, 0
                        elif t in '‘’':
                            single = n if t == '‘' else 0
                        elif v:
                            out[c, v].append((t.lower().replace('’', "'"), at + m.start(), at + m.end(), single or double))
                    at += len(x)
    return out


def quoted(nt, ot):
    """Character ranges of a New Testament verse's quoted words that repeat a long enough run of the Old Testament's."""
    x, y = nt, [w for w, *_ in ot]
    hit = [False] * len(x)
    prev = [0] * (len(y) + 1)
    for i in range(1, len(x) + 1):
        cur = [0] * (len(y) + 1)
        for j in range(1, len(y) + 1):
            if x[i - 1][3] and x[i - 1][0] == y[j - 1]:
                n = cur[j] = prev[j - 1] + 1
                # 4+ consecutive words holding 3 content words, or 5+ holding 2 (build_connections.shares_wording).
                content = sum(w not in STOP for w, *_ in x[i - n:i]) if n >= 4 else 0
                if content >= 3 or (content >= 2 and n >= 5):
                    hit[i - n:i] = [True] * n
        prev = cur
    # Close gaps of a word or two inside one quotation, where the translation words the two passages a little
    # differently, and take the whole of a quotation when most of its words in this verse are matched.
    for k in range(len(x)):
        if not hit[k] and x[k][3]:
            for a in range(max(0, k - 2), k):
                if hit[a] and any(hit[b] for b in range(k + 1, min(len(x), a + 4))) and \
                        all(w[3] == x[k][3] for w in x[a:min(len(x), a + 4)]):
                    hit[k] = True
                    break
    for q in {w[3] for w in x if w[3]}:
        ks = [k for k, w in enumerate(x) if w[3] == q]
        if sum(hit[k] for k in ks) * 2 >= len(ks):
            for k in ks:
                hit[k] = True
    ranges = []
    for k, (_, a, b, _) in enumerate(x):
        if hit[k]:
            if k and hit[k - 1]:
                ranges[-1][1] = b
            else:
                ranges.append([a, b])
    return ranges


def main():
    ids = book_ids()
    archive =zipfile.ZipFile(io.BytesIO(fetch('bsb_usfm.zip', USFM_URL)))
    books = [None] * 66
    for name in archive.namelist():
        if name.endswith('.usfm'):
            text = archive.read(name).decode('utf-8-sig')
            books[USFM.index(re.match(r'\\id (\w+)', text).group(1))] = parse(text)
    if None in books:
        raise SystemExit('missing books in the USFM archive')

    xref = (SRC / 'connections-data.js').read_text()
    rows = json.loads(xref[xref.index('const XREF=') + 11:xref.rindex(';')])
    unpack = lambda k: (k >> 16, (k >> 8) & 255, k & 255)
    links = [[] for _ in ids]
    for i in range(0, len(rows), 4):
        ot, nt, votes, shared = rows[i:i + 4]
        if votes < MIN_VOTES and not shared:
            continue
        for a, b in ((ot, nt), (nt, ot)):
            (ab, ac, av), (bb, bc, bv) = unpack(a), unpack(b)
            links[ab].append([ac, av, ids[bb], bc, bv, votes, shared])

    texts = [verse_words(b) for b in books]
    quotes = [[] for _ in ids]
    for i in range(39, 66):
        for c, v in sorted(texts[i]):
            ot = [l for l in links[i] if l[0] == c and l[1] == v and l[6]]
            if not ot:
                continue
            spans = []
            for _, _, book, oc, ov, _, _ in ot:
                b = ids.index(book)
                passage = [w for n in (ov - 1, ov, ov + 1) for w in texts[b].get((oc, n), [])]
                spans += quoted(texts[i][c, v], passage)
            for a, e in sorted(spans):
                if quotes[i] and quotes[i][-1][:2] == [c, v] and a <= quotes[i][-1][3]:
                    quotes[i][-1][3] = max(quotes[i][-1][3], e)
                else:
                    quotes[i].append([c, v, a, e])

    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir()
    total = 0
    for i, book in enumerate(ids):
        body = json.dumps(books[i], ensure_ascii=False, separators=(',', ':'))
        rel = json.dumps(sorted(links[i]), separators=(',', ':'))
        quo = json.dumps(quotes[i], separators=(',', ':'))
        (OUT / f'{book}.js').write_text('/* Generated by tools/build_bible.py from the Berean Standard Bible (public domain) and '
                                        'OpenBible.info cross references (CC BY). Do not edit. */\n'
                                        f'bibleBook("{book}",{body},{rel},{quo});\n')
        total += (OUT / f'{book}.js').stat().st_size
    verses = sum(1 for b in books for c in b for blk in c for x in blk[1:] if isinstance(x, int))
    print(f'Wrote {len(ids)} books to source/bible/: {verses} verses, {sum(map(len, links))} connection ends, '
          f'{sum(map(len, quotes))} quotations, {total // 1024} KB')


if __name__ == '__main__':
    main()
