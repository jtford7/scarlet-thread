/* Scripture hover previews: Faithlife Reftagger shows the CSB text when the pointer rests on a reference.
   It converts the site's own Bible links (nav.js) and tags plain-text references in prose, and keeps watching for
   content rendered later. Reftagger points what it converts at Biblia, so a click is sent back to the site's own
   Bible instead; links to Logos (the tooltip's "Powered by Logos" mark included) go through the site's referral link. */
var refTagger = {
  settings: {
    bibleVersion: 'CSB',
    convertHyperlinks: true,
    hyperlinkTestList: ['#view=study&chapter='],
    linksOpenNewWindow: false,
    observeAutomatically: true,
    noSearchTagNames: ['h1', 'h2', 'h3', 'button', 'nav', 'label', 'option'],
    noSearchClassNames: ['chapter-chips', 'brand', 'bible', 'bpop', 'hl-bar', 'hl-editor', 'hl-list', 'sheet'],
    tooltipStyle: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
    roundCorners: true,
    socialSharing: []
  }
};
(function (d) {
  const s = d.createElement('script');
  s.src = 'https://api.reftagger.com/v2/RefTagger.js';
  s.async = true;
  d.head.appendChild(s);
  const LOGOS = 'https://ssqt.co/mQKLF2E';
  // The reference behind a Reftagger link or the tooltip's "more" link.
  const refOf = a => a.dataset.reference || (a.classList.contains('rtTooltipMoreLink') ? decodeURIComponent(a.pathname.slice(1)).replace(/;.*$/, '') : '');
  // Before a click lands (and for a middle-click or copied link), point the link back at the site's own Bible.
  const route = e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    if (/(^|\.)logos\.com$/i.test(a.hostname)) { a.href = LOGOS; return; }
    const ref = refOf(a);
    if (!ref) return;
    a.href = (window.stOpenBible ? '#' : 'Scarlet-Thread.html#') + stBibleHash(ref);
    a.removeAttribute('target');
  };
  d.addEventListener('mousedown', route, true);
  d.addEventListener('keydown', e => { if (e.key === 'Enter') route(e); }, true);
  // Reftagger's own handler may hold the first tap on a touch screen to show the preview; otherwise open the verse here.
  d.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (/(^|\.)logos\.com$/i.test(a.hostname)) { a.href = LOGOS; return; }
    const ref = refOf(a);
    if (!ref) return;
    e.preventDefault();
    stOpenHash(stBibleHash(ref));
  });
})(document);
