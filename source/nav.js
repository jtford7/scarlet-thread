/* Site navigation, shared by the app header (app.js) and the resource pages' header (kit.js).
   [group id, group label, [[target, label, blurb]]]. A target is an app view (study) or a resource page (about-the-bible.html).
   New pages go in as items of an existing group; keep the top level to four or five groups. */
const ST_NAV = [
  ['scripture', 'Scripture', [['study', 'Bible', 'Chapter-by-chapter notes'], ['topics', 'Topics', 'Grace, covenant, prayer, and more'], ['about-the-bible.html', 'About the Bible', 'The story, the books, and the manuscripts'],
    ['deep-dives.html', 'Deep Dives', 'Key events, told in depth'], ['deep-dives.html#parallel', 'Gospels in Parallel', 'Four accounts of Jesus side by side'], ['word-study.html', 'Word Study', 'Any Hebrew or Greek word'],
    ['connections.html', 'Connections', 'The Old Testament in the New'], ['bible-translations.html', 'Translations', 'Which Bible to read']]],
  ['history', 'History', [['timeline', 'Timeline', 'The story in order'], ['people', 'People', 'Lives and relationships'], ['atlas', 'Map', 'Places, journeys, and borders'],
    ['church-history.html', 'Church History', 'Paul, the apostles, councils, Reformation']]],
  ['theology', 'Theology', [['theology', 'Compare Traditions', 'Doctrines across the traditions'], ['ologies.html', 'The -ologies', 'Systematic theology, topic by topic'],
    ['theologians.html', 'Theologians', 'Profiles from the early church to today'], ['apologetics.html', 'Apologetics', 'Responses to the world’s religions']]],
  ['about', 'About', [['about.html', 'About Scarlet Thread', 'The name, the approach, and the credits'], ['sources', 'Sources', 'Evidence and commentary'],
    ['privacy.html', 'Privacy', 'What we collect and your choices'], ['terms.html', 'Terms of Use', 'Licenses and the affiliate disclosure']]],
];
// The group and item for a target; a page with a section (church-history.html#paul) falls back to its page.
function stNavFind(target) {
  for (const base of [target, target.split('#')[0]])
    for (const g of ST_NAV) { const item = g[2].find(i => i[0] === base); if (item) return [g, item]; }
  return null;
}

/* Scripture references open in the site's own Bible, the Study view's reader, at the chapter and verse.
   stBibleHash('1 Cor 13:4–7') is 'view=study&chapter=1-corinthians-13&verse=4'. Books match by name or any common
   abbreviation (SBL, Logos, and Reftagger's), with or without spaces and periods; ids follow nt-study.js. */
const ST_BOOK_ALIAS = (() => {
  const rows = 'genesis Genesis Gen Ge Gn|exodus Exodus Exod Exo Ex|leviticus Leviticus Lev Le Lv|numbers Numbers Num Nu Nm|deuteronomy Deuteronomy Deut Dt De|joshua Joshua Josh Jos|judges Judges Judg Jdg Jg|ruth Ruth Ru Rth|'
    + '#-samuel Samuel Sam Sa Sm|#-kings Kings Kgs Ki|#-chronicles Chronicles Chr Ch|ezra Ezra Ezr|nehemiah Nehemiah Neh Ne|esther Esther Esth Est Es|job Job Jb|psalms Psalms Psalm Pss Ps Psa|proverbs Proverbs Prov Pro Prv Pr|'
    + 'ecclesiastes Ecclesiastes Eccl Ecc Ec Qoh|song-of-songs SongofSongs SongofSolomon Song Sg So Canticles|isaiah Isaiah Isa Is|jeremiah Jeremiah Jer Je|lamentations Lamentations Lam La|ezekiel Ezekiel Ezek Eze Ezk|daniel Daniel Dan Da Dn|'
    + 'hosea Hosea Hos Ho|joel Joel Joe Jl|amos Amos Am|obadiah Obadiah Obad Ob|jonah Jonah Jon Jnh|micah Micah Mic Mi|nahum Nahum Nah Na|habakkuk Habakkuk Hab Hb|zephaniah Zephaniah Zeph Zep Zp|haggai Haggai Hag Hg|'
    + 'zechariah Zechariah Zech Zec Zc|malachi Malachi Mal Ml|matthew Matthew Matt Mat Mt|mark Mark Mrk Mar Mk|luke Luke Luk Lk|john John Jhn Joh Jn|acts Acts Act Ac|romans Romans Rom Ro Rm|#-corinthians Corinthians Cor Co|'
    + 'galatians Galatians Gal Ga|ephesians Ephesians Eph|philippians Philippians Phil Php|colossians Colossians Col|#-thessalonians Thessalonians Thess Th|#-timothy Timothy Tim Ti|titus Titus Tit Tt|philemon Philemon Philem Phlm Phm|'
    + 'hebrews Hebrews Heb|james James Jas Jm|#-peter Peter Pet Pe Pt|#-john John Jhn Jn|jude Jude Jud Jd|revelation Revelation Rev Re Rv';
  const map = {};
  for (const row of rows.split('|')) {
    const [id, ...names] = row.split(' ');
    // '#-' rows are numbered books; only the ones that exist get a number (3 John, but no 3 Peter).
    const nums = !id.startsWith('#') ? [''] : id === '#-john' ? ['1', '2', '3'] : ['1', '2'];
    for (const n of nums) for (const name of names) map[n + name.toLowerCase()] = n ? n + id.slice(1) : id;
  }
  return map;
})();
const ST_ONE_CHAPTER = new Set(['obadiah', 'philemon', '2-john', '3-john', 'jude']);
// [book id, chapter, verse or 0] for a reference, or null when it names no book.
function stBibleRef(ref) {
  const m = String(ref).replace(/[–—]/g, '-').match(/^\s*(?:([123])\s*|(i{1,3})\s+)?([A-Za-z][A-Za-z .]*?)\.?\s*(?:(\d+)(?:\s*[:.]\s*(\d+))?)?\s*(?:[-,;]|$)/i);
  if (!m) return null;
  const n = m[1] || (m[2] ? String(m[2].length) : '');
  const id = ST_BOOK_ALIAS[n + m[3].replace(/[\s.]/g, '').toLowerCase()];
  if (!id) return null;
  const a = +m[4] || 0, b = +m[5] || 0;
  return ST_ONE_CHAPTER.has(id) ? [id, 1, b || a] : [id, a || 1, b];
}
function stBibleHash(ref) {
  const r = stBibleRef(ref);
  return r ? `view=study&chapter=${r[0]}-${r[1]}${r[2] ? '&verse=' + r[2] : ''}` : 'view=study';
}
// Goes to a reference's hash: inside the app it opens the reader (bible.js sets stOpenBible); a resource page framed in
// the app asks the app to open it; a resource page on its own opens the app.
function stOpenHash(hash) {
  if (window.stOpenBible) return stOpenBible(hash);
  if (window.self !== window.top) return parent.postMessage({ stGo: hash }, '*');
  location.href = 'Scarlet-Thread.html#' + hash;
}

/* Search matching for every search and filter box. Case, accents, and punctuation are ignored, so “lords supper”
   finds “The Lord’s Supper”, and each typed word must appear somewhere, in any order. searchMatchStart asks that each
   word start a word, for lists of other names (pages.js, jumpAka) where a bare substring would match too much. */
function searchFold(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’‘'ʼ`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
}
function searchMatch(q, ...xs) {
  const t = searchFold(xs.join(' '));
  return searchFold(q).split(' ').filter(Boolean).every(w => t.includes(w));
}
function searchMatchStart(q, ...xs) {
  const t = ' ' + searchFold(xs.join(' '));
  return searchFold(q).split(' ').filter(Boolean).every(w => t.includes(' ' + w));
}

// Sideways-scrolling rows of tabs and chips: a fade and arrow at whichever end has more, so it's clear the row
// scrolls; tapping the arrow scrolls that way. Styles are .hs in kit.css and pages.css.
const ST_HSCROLL = '.sub-nav,.era-rail,.explore-tabs,.st-row,.preset-bar,.tabs,.rail,.ladder';
function stHscroll(el) {
  const over = el.scrollWidth > el.clientWidth + 2;
  el.classList.toggle('hs', over);
  if (!over) return el.classList.remove('hs-l', 'hs-r');
  el.classList.toggle('hs-l', el.scrollLeft > 2);
  el.classList.toggle('hs-r', el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  let p = el, bg = '';
  while (p && /^(transparent|rgba\(.*,\s*0\))$/.test(bg = getComputedStyle(p).backgroundColor)) p = p.parentElement;
  const cs = getComputedStyle(el);
  el.style.setProperty('--hs-bg', p ? bg : 'Canvas');
  el.style.setProperty('--hs-pl', cs.paddingLeft);
  el.style.setProperty('--hs-pr', cs.paddingRight);
}
let stHsQueued = false;
function stHscrollAll() {
  if (stHsQueued) return;
  stHsQueued = true;
  requestAnimationFrame(() => { stHsQueued = false; document.querySelectorAll(ST_HSCROLL).forEach(stHscroll); });
}
document.addEventListener('DOMContentLoaded', () => {
  stHscrollAll();
  new MutationObserver(stHscrollAll).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  new MutationObserver(stHscrollAll).observe(document.documentElement, { attributes: true }); // theme switch recolors the fades
  document.fonts?.ready.then(stHscrollAll);
});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', stHscrollAll);
addEventListener('resize', stHscrollAll);
document.addEventListener('scroll', e => { if (e.target.matches?.(ST_HSCROLL)) stHscroll(e.target); }, true);
document.addEventListener('click', e => {
  const el = e.target;
  if (!el.classList?.contains('hs')) return;
  const r = el.getBoundingClientRect(), step = el.clientWidth * .7;
  if (el.classList.contains('hs-r') && e.clientX > r.right - 34) el.scrollBy({ left: step, behavior: 'smooth' });
  else if (el.classList.contains('hs-l') && e.clientX < r.left + 34) el.scrollBy({ left: -step, behavior: 'smooth' });
});
