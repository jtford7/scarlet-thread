"""Build the word-study data (source/words/) from open Bible data.

Run:  python3 tools/build_words.py [download-dir]

Downloads (once, into the cache dir, default tools/word-data/):
  - Berean Standard Bible interlinear tables (public domain), bereanbible.com
  - STEPBible TBESH / TBESG brief lexicons (CC BY 4.0, STEPBible.org / Tyndale House)
  - Open Scriptures Hebrew Lexicon: BDB, Strong's Hebrew, Lexical Index (public domain / CC BY)
  - Open Scriptures Strong's Greek dictionary (public domain)

Writes source/words/index.js (search index), source/words/H36.js etc. (one shard per hundred
Strong's numbers). Shards are scripts, not JSON, so the pages work when opened from disk.
"""
import collections, html, json, pathlib, re, sys, urllib.request
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'source' / 'words'
CACHE = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'tools' / 'word-data'
STEP = 'https://raw.githubusercontent.com/STEPBible/STEPBible-Data/master/Lexicons/'
OSH = 'https://raw.githubusercontent.com/openscriptures/HebrewLexicon/master/'
SOURCES = {
    'bsb_tables.tsv': 'https://bereanbible.com/bsb_tables.tsv',
    'tbesh.txt': STEP + 'TBESH%20-%20Translators%20Brief%20lexicon%20of%20Extended%20Strongs%20for%20Hebrew%20-%20STEPBible.org%20CC%20BY.txt',
    'tbesg.txt': STEP + 'TBESG%20-%20Translators%20Brief%20lexicon%20of%20Extended%20Strongs%20for%20Greek%20-%20STEPBible.org%20CC%20BY.txt',
    'BrownDriverBriggs.xml': OSH + 'BrownDriverBriggs.xml',
    'HebrewStrong.xml': OSH + 'HebrewStrong.xml',
    'LexicalIndex.xml': OSH + 'LexicalIndex.xml',
    'strongsgreek.xml': 'https://raw.githubusercontent.com/openscriptures/strongs/master/greek/StrongsGreekDictionaryXML_1.4/strongsgreek.xml',
}

BOOKS = ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel',
         '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra', 'Nehemiah', 'Esther', 'Job', 'Psalm', 'Proverbs',
         'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel',
         'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi',
         'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians',
         'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon',
         'Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude', 'Revelation']
# Book codes used inside the lexicons (OSIS, STEP, and BDB's own spellings) -> index into BOOKS.
CODES = {}
for i, codes in enumerate([
        'Gen', 'Exod Exo', 'Lev', 'Num', 'Deut Deu', 'Josh Jos', 'Judg Jdg Jugd', 'Ruth Rut', '1Sam 1Sa', '2Sam 2Sa',
        '1Kgs 1Ki iKgs 3Ki', '2Kgs 2Ki 4Ki', '1Chr 1Ch 1cHR', '2Chr 2Ch', 'Ezra Ezr Erz', 'Neh', 'Esth Est', 'Job Jb',
        'Ps Psa Pss PSS', 'Prov Pro', 'Eccl Ecc', 'Song Sng', 'Isa Is', 'Jer', 'Lam', 'Ezek Ezk Ez', 'Dan', 'Hos Ho Hosea',
        'Joel Jol', 'Amos Amo', 'Obad Oba', 'Jonah Jon', 'Mic', 'Nah Nam', 'Hab', 'Zeph Zep Zp', 'Hag', 'Zech Zec', 'Mal',
        'Matt Mat', 'Mark Mrk', 'Luke Luk', 'John Jhn', 'Acts Act', 'Rom', '1Cor 1Co', '2Cor 2Co', 'Gal', 'Eph',
        'Phil Php', 'Col', '1Thess 1Th', '2Thess 2Th', '1Tim 1Ti', '2Tim 2Ti', 'Titus Tit', 'Phlm Phm', 'Heb', 'Jas',
        '1Pet 1Pe', '2Pet 2Pe', '1John 1Jn 1Jo', '2John 2Jn', '3John 3Jn', 'Jude Jud', 'Rev']):
    for c in codes.split():
        CODES[c] = i
STOP = set('the a an of to in on at by for with from and or but your his her their my our its thy thine whose who whom '
           'which that this these those is are was were be been being will shall would should has have had do does did '
           'not no him them me us you he she it they we i one ones [ ]'.split())


def fetch():
    CACHE.mkdir(parents=True, exist_ok=True)
    for name, url in SOURCES.items():
        if not (CACHE / name).exists():
            print('downloading', name)
            urllib.request.urlretrieve(url, CACHE / name)


def ref_text(code):
    """'Mat.5.43' / 'Isa.30.20' -> 'Matthew 5:43', or None for books outside the 66."""
    m = re.match(r'\s*([1-3]?[A-Za-z]+)\.(\d+)(?:\.(\d+))?', code)
    if not m or m.group(1) not in CODES:
        return None
    return f"{BOOKS[CODES[m.group(1)]]} {m.group(2)}" + (f":{m.group(3)}" if m.group(3) else '')


def clean_step(s):
    """STEP lexicon markup -> small, safe HTML with plain-text scripture references."""
    for _ in range(3):  # refs are sometimes nested
        s = re.sub(r"<ref='([^']*)'>([^<]*)</ref>",
                   lambda m: f'<span class="ref">{ref_text(m.group(1)) or html.escape(m.group(2))}</span>'
                   + (m.group(2)[-1] if m.group(2)[-1:] in ';,.' else ''), s)
    s = re.sub(r'</?re>', '', s)
    s = re.sub(r'<(?!/?(b|i|br|span)\b)[^>]*>', '', s, flags=re.I)
    s = re.sub(r'<br\s*/?>', '<br>', s, flags=re.I).replace('__', '')
    return re.sub(r'(\s*<br>\s*)+$', '', s.strip())


def load_step(path, prefix):
    out = {}
    for line in open(path, encoding='utf-8'):
        f = line.rstrip('\n').split('\t')
        if len(f) < 8 or not re.match(prefix + r'\d{4}', f[0]):
            continue
        n = int(f[0][1:5])
        exact = f[1].strip() == f'{f[0][:5]} ='
        if n not in out or (exact and not out[n]['exact']):
            out[n] = {'exact': exact, 'lemma': f[3].strip(), 'xlit': f[4].strip(), 'pos': f[5].strip(),
                      'gloss': f[6].strip(), 'def': clean_step(f[7])}
    return out


def strip_ns(tree):
    for el in tree.iter():
        el.tag = el.tag.split('}')[-1]
    return tree


def bdb_html(el):
    """Render one BDB <entry> as HTML."""
    def walk(e):
        tag, inner = e.tag, html.escape(e.text or '')
        for c in e:
            inner += walk(c) + html.escape(c.tail or '')
        if tag in ('status', 'page'):
            return ''
        if tag == 'w':
            return f'<span class="heb">{inner}</span>'
        if tag == 'def':
            return f'<b>{inner}</b>'
        if tag in ('stem', 'asp', 'em', 'foreign'):
            return f'<i>{inner}</i>'
        if tag == 'ref':
            t = ref_text(e.get('r', ''))
            return f'<span class="ref">{t}</span>' if t else inner
        if tag == 'sense':
            n = e.get('n')
            return f'<div class="sense">{"<em>" + n + "</em> " if n else ""}{inner}</div>'
        return inner
    return re.sub(r'\s+', ' ', walk(el)).strip()


def load_hebrew():
    bdb = {e.get('id'): e for e in strip_ns(ET.parse(CACHE / 'BrownDriverBriggs.xml')).iter('entry')}
    strong = {}
    for e in strip_ns(ET.parse(CACHE / 'HebrewStrong.xml')).iter('entry'):
        w = e.find('w')
        n = int(re.sub(r'\D', '', e.get('id')) or 0)
        meaning = ET.tostring(e.find('meaning'), encoding='unicode', method='text') if e.find('meaning') is not None else ''
        usage = e.findtext('usage') or ''
        src = ET.tostring(e.find('source'), encoding='unicode', method='text') if e.find('source') is not None else ''
        strong[n] = {'xlit': w.get('xlit', ''), 'pron': w.get('pron', ''),
                     'def': ' '.join(x for x in [html.escape(src.strip()), html.escape(meaning.strip()),
                                                  ('<i>KJV:</i> ' + html.escape(usage.strip())) if usage.strip() else ''] if x)}
    # Lexical index: Strong's -> BDB entry, root, and the other words from that root.
    idx = {e.get('id'): e for e in strip_ns(ET.parse(CACHE / 'LexicalIndex.xml')).iter('entry')}
    single, multi, roots = {}, {}, {}
    for i, e in idx.items():
        x = e.find('xref')
        if x is not None and x.get('strong'):
            nums = [int(n) for n in re.findall(r'\d+', x.get('strong'))]
            for n in nums:  # an entry for exactly this number wins over one shared with others
                d = single if len(nums) == 1 else multi
                if n not in d or x.get('aug') == 'a':  # "a" is the base sense of an augmented number
                    d[n] = i
    by_strong = {**multi, **single}
    root_of = {}
    for i, e in idx.items():
        et = e.find('etym')
        if et is not None and et.get('type') == 'main' and et.get('root'):
            w = e.find('w')
            members = (et.text or '').replace(',', ' ').split()
            roots[i] = {'w': w.text, 'xlit': w.get('xlit', ''), 'def': e.findtext('def') or '',
                        'bdb': (e.find('xref').get('bdb') if e.find('xref') is not None else None), 'members': members}
            for m in members:
                root_of.setdefault(m, i)
    return bdb, strong, idx, by_strong, roots, root_of


def load_greek():
    out, children = {}, collections.defaultdict(list)
    for e in ET.parse(CACHE / 'strongsgreek.xml').iter('entry'):
        n = int(e.get('strongs'))
        g = e.find('greek')
        der = e.find('strongs_derivation')
        parents = [int(r.get('strongs')) for r in der.iter('strongsref') if r.get('language') == 'GREEK'] if der is not None else []
        text = lambda t: re.sub(r'\s+', ' ', ''.join(t.itertext())).strip() if t is not None else ''
        out[n] = {'xlit': g.get('translit', '') if g is not None else '',
                  'pron': (e.find('pronunciation').get('strongs', '') if e.find('pronunciation') is not None else ''),
                  'parents': parents,
                  'def': ' '.join(x for x in [html.escape(text(der)), html.escape(text(e.find('strongs_def'))),
                                              ('<i>KJV:</i> ' + html.escape(text(e.find('kjv_def')).lstrip(':-'))) if e.find('kjv_def') is not None else ''] if x)}
        for p in parents:
            children[p].append(n)
    return out, children


STEM = lambda w: re.sub(r"ies$", 'y', re.sub(r"(?<=[a-z]{3})(s|es|ed|ing|’s|'s)$", '', w.lower())).rstrip('e')
ACCENTS = re.compile('[\u0591-\u05AF\u05BD\u05C0\u05C3\u05C6]')


def rendering(t):
    """BSB phrase -> (display phrase, candidate content words)."""
    t = re.sub(r'\s+', ' ', t.replace('[', '').replace(']', '').replace('{', '').replace('}', '')).strip(' ,;:.!?’‘“”"\'')
    if not t or t == '-':
        return '(not translated)', ['(not translated)']
    if t == 'vvv':
        return '(rendered in the next verse)', ['(rendered in the next verse)']
    if t == '. . .':
        return '(joined to another word)', ['(joined to another word)']
    words = [w.strip('’‘“”"\',;:.!?()') for w in re.split(r"[\s—–-]+", t)]
    words = [w for w in words if w]
    if not words:
        return '(not translated)', ['(not translated)']
    return t, [w for w in words if w.lower() not in STOP] or words


def b36(n):
    s = ''
    while True:
        n, r = divmod(n, 36)
        s = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + s
        if not n:
            return s


def main():
    fetch()
    OUT.mkdir(parents=True, exist_ok=True)
    book_ix = {b: i for i, b in enumerate(BOOKS)}
    words = collections.defaultdict(lambda: {'occ': [], 'lang': collections.Counter()})
    verse, caps = None, collections.defaultdict(lambda: [0, 0])
    with open(CACHE / 'bsb_tables.tsv', encoding='utf-8-sig') as f:
        next(f)
        for line in f:
            r = line.rstrip('\n').split('\t')
            if len(r) < 19:
                continue
            if r[12]:
                b, cv = r[12].rsplit(' ', 1)
                c, v = cv.split(':')
                verse = (book_ix[b] + 1) * 1000000 + int(c) * 1000 + int(v)
            num = r[10] or r[11]
            if not num or not num.isdigit():
                continue
            key = ('G' if r[11] else 'H') + str(int(num))
            w = words[key]
            w['lang'][r[4]] += 1
            for i, t in enumerate(re.findall(r"[A-Za-z]+", r[18])):
                if i:  # a word capitalized mid-phrase most of the time is a name (Jesus), not a sentence start
                    caps[t.lower()][t[0].isupper()] += 1
            w['occ'].append((verse, r[18], r[5].strip(), r[7].strip(), r[8].strip(), r[9].strip()))

    proper = {w.capitalize() for w, (lo, up) in caps.items() if up > 3 * lo and up >= 3} | {'God', 'LORD', 'Lord', 'I'}
    heb_step, grk_step = load_step(CACHE / 'tbesh.txt', 'H'), load_step(CACHE / 'tbesg.txt', 'G')
    bdb, heb_strong, idx, by_strong, roots, root_of = load_hebrew()
    grk_strong, grk_children = load_greek()
    morph = {}
    index, shards = [], collections.defaultdict(dict)

    for key in sorted(words, key=lambda k: (k[0] != 'H', int(k[1:]))):
        w, n, heb = words[key], int(key[1:]), key[0] == 'H'
        step = (heb_step if heb else grk_step).get(n, {})
        sd = (heb_strong if heb else grk_strong).get(n, {})
        lang = w['lang'].most_common(1)[0][0]
        name = step.get('pos', '').startswith('N:')
        # Translation groups -> variants -> occurrences; spellings with parsing.
        # Each occurrence joins the group of its most common content word, so "the corner of your
        # garment" counts under "corner" and "the wing of the temple" under "wing".
        rendered = [rendering(o[1]) for o in w['occ']]
        stem_n = collections.Counter(STEM(c) for _, cands in rendered for c in set(cands))
        phrase_n = collections.Counter(' '.join(map(STEM, cands)) for _, cands in rendered)
        groups, variants, spell = {}, {}, {}
        occ = []
        for (verse_n, bsb, surface, xlit, code, longp), (phrase, cands) in zip(w['occ'], rendered):
            label = max(cands, key=lambda c: (stem_n[STEM(c)], -cands.index(c)))
            if phrase_n[' '.join(map(STEM, cands))] >= .6 * stem_n[STEM(label)]:
                label = ' '.join(cands)  # its key word rarely stands alone: keep "loving devotion" whole
            gkey = ' '.join(map(STEM, label.split()))
            if not name:
                label = ' '.join(x if x in proper or x[1:2].isupper() else x.lower() for x in label.split())  # sentence-initial capitals aside, only names and God/LORD keep their case
            surface = ACCENTS.sub('', surface)
            g = groups.setdefault(gkey, {'labels': collections.Counter(), 'n': 0})
            g['labels'][label] += 1
            g['n'] += 1
            vk = (gkey, phrase)
            if vk not in variants:
                variants[vk] = len(variants)
            sk = (surface, xlit, code)
            if sk not in spell:
                spell[sk] = len(spell)
            morph[code] = longp
            occ.append(f'{b36(verse_n)}.{b36(variants[vk])}.{b36(spell[sk])}')
        order = sorted(groups, key=lambda k: -groups[k]['n'])
        gpos = {k: i for i, k in enumerate(order)}
        tr = []
        for k in order:
            labels = [l for l, _ in groups[k]['labels'].most_common(3)]
            tr.append(', '.join(sorted(set(labels), key=lambda s: (len(s), s))))
        var = [[gpos[g], p] for (g, p), _ in sorted(variants.items(), key=lambda kv: kv[1])]
        sp = [[s, x, c] for (s, x, c), _ in sorted(spell.items(), key=lambda kv: kv[1])]

        lex = []
        if step.get('def'):
            lex.append(['Brief lexicon' if heb else ('Abbott-Smith' if step['def'].rstrip().endswith('(AS)') else 'Brief lexicon'),
                        re.sub(r'\s*\(AS\)\s*$', '', step['def'])])
        related, root = [], None
        if heb:
            li = by_strong.get(n)
            e = idx.get(li) if li else None
            x = e.find('xref') if e is not None else None
            if x is not None and x.get('bdb') in bdb:
                lex.append(['BDB', bdb_html(bdb[x.get('bdb')])])
            rid = (li if li in roots else root_of.get(li)) if li else None
            if rid:
                ro = roots[rid]
                root = [ro['w'], ro['xlit'], ro['def']]
                for m in ro['members']:
                    me = idx.get(m)
                    mx = me.find('xref') if me is not None else None
                    if mx is not None and mx.get('strong'):
                        for s in re.findall(r'\d+', mx.get('strong')):
                            if int(s) != n:
                                related.append('H' + s)
        else:
            fam = set(sd.get('parents', [])) | set(grk_children.get(n, []))
            for p in sd.get('parents', []):
                fam |= set(grk_children.get(p, []))
            related = ['G' + str(m) for m in sorted(fam - {n})]
            if sd.get('parents'):
                p = sd['parents'][0]
                root = ['G' + str(p)]
        if sd.get('def'):
            lex.append(["Strong’s", sd['def']])

        lemma = ACCENTS.sub('', step.get('lemma') or (w['occ'][0][2] if w['occ'] else '')).strip()
        xlit = (idx[by_strong[n]].find('w').get('xlit') if heb and n in by_strong and idx[by_strong[n]].find('w') is not None else '') or sd.get('xlit') or step.get('xlit', '')
        gloss = step.get('gloss', '').split(':')[0].strip() or (tr[0] if tr else '')
        rec = {'id': key, 'lemma': lemma, 'xlit': xlit, 'pron': sd.get('pron', ''), 'lang': lang,
               'pos': step.get('pos', ''), 'gloss': gloss, 'n': len(occ), 'tr': tr, 'var': var, 'sp': sp,
               'occ': ' '.join(occ), 'lex': lex, 'root': root, 'rel': sorted(set(related), key=lambda s: int(s[1:]))[:40]}
        shards[f'{key[0]}{n // 100}'][key] = rec
        index.append([key, lemma, xlit, gloss, len(occ), [t for t in tr if not t.startswith('(')][:4]])

    # Related words only keep ones that occur in the text; give them a gloss for display.
    known = {i[0]: i for i in index}
    for shard in shards.values():
        for rec in shard.values():
            rec['rel'] = [r for r in rec['rel'] if r in known]
            if rec['root'] and len(rec['root']) == 1 and rec['root'][0] not in known:
                rec['root'] = None  # Greek parent word that never occurs in the text

    for old in OUT.glob('*.js'):
        old.unlink()
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    for name, data in shards.items():
        (OUT / f'{name}.js').write_text(f'wordShard({dump(data)});\n', encoding='utf-8')
    (OUT / 'index.js').write_text(
        f'wordIndex({dump({"books": BOOKS, "morph": morph, "words": index})});\n', encoding='utf-8')
    total = sum(p.stat().st_size for p in OUT.glob('*.js'))
    print(f'{len(index)} words, {sum(i[4] for i in index)} occurrences, {len(shards)} shards, {total / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
