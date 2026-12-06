/* Word-study links: Hebrew and Greek terms in any page become links to word-study.html, with a hover card.
   Terms are found automatically (TERMS below, matched as whole words in text, including text rendered later),
   or marked by hand with <span data-word="G26">…</span>. The card loads words/index.js and the word's shard
   on first hover, so pages that never show a card never load the data. */
(function () {
  // Transliterations and forms used in the site's prose -> Strong's number.
  const TERMS = {
    'hilastērion': 'G2435', 'baptizō': 'G907', 'kenosis': 'G2758', 'pneuma': 'G4151', 'ekklēsia': 'G1577', 'logos': 'G3056',
    'theos': 'G2316', 'presbyteros': 'G4245', 'diakonos': 'G1249', 'episkopos': 'G1985', 'onoma': 'G3686', 'Maranatha': 'G3134',
    'Abba': 'G5', 'Golgotha': 'G1115', 'Immanuel': 'H6005', 'Emmanuel': 'G1694', 'YHWH': 'H3068', 'Yahweh': 'H3068',
    'agapē': 'G26', 'agape': 'G26', 'charis': 'G5485', 'pistis': 'G4102', 'dikaiosynē': 'G1343', 'euangelion': 'G2098',
    'metanoia': 'G3341', 'parousia': 'G3952', 'paraklētos': 'G3875', 'tetelestai': 'G5055', 'hesed': 'H2617', 'ḥesed': 'H2617',
    'chesed': 'H2617', 'shalom': 'H7965', 'ruach': 'H7307', 'nephesh': 'H5315', 'torah': 'H8451', 'kabod': 'H3519', "go'el": 'H1350', 'goel': 'H1350',
    'kanaph': 'H3671', 'Elohim': 'H430', 'Adonai': 'H136', 'sheol': 'H7585', 'Sheol': 'H7585',
    'proegnō': 'G4267', 'proōrisen': 'G4309', 'ekalesen': 'G2564', 'edikaiōsen': 'G1344', 'edoxasen': 'G1392',
    'προέγνω': 'G4267', 'προώρισεν': 'G4309', 'ἐκάλεσεν': 'G2564', 'ἐδικαίωσεν': 'G1344', 'ἐδόξασεν': 'G1392'
  };
  const PAGE = 'word-study.html';
  const SKIP = 'A,BUTTON,SCRIPT,STYLE,TEXTAREA,INPUT,SELECT,OPTION,CODE,H1,H2,TITLE,SVG,NAV,LABEL';
  const words = Object.keys(TERMS).sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const RE = new RegExp(`(^|[^\\p{L}\\p{M}])(${words.join('|')})(?![\\p{L}\\p{M}])`, 'gu');

  const css = `.wl{color:inherit;text-decoration:underline dotted var(--link,#2E5E8E);text-decoration-thickness:1.5px;text-underline-offset:3px;cursor:pointer}
.wl:hover,.wl:focus-visible{color:var(--link,#2E5E8E);outline:none}
.wl-card{position:fixed;z-index:1000;width:min(320px,calc(100vw - 24px));background:var(--raised,#FAFAF8);color:var(--ink,#1D2230);border:1px solid var(--rule-strong,#B5B3AA);border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.22);padding:10px 11px;font:12px/1.5 "Atkinson Hyperlegible",system-ui,sans-serif;opacity:0;transform:translateY(4px);transition:opacity .12s,transform .12s;pointer-events:none}
.wl-card.on{opacity:1;transform:none;pointer-events:auto}
.wl-card .k{font-size:9px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:var(--gold,#A07A2C)}
.wl-card .h{display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 10px;margin:2px 0 3px}
.wl-card .lm{font:600 26px/1.25 "Noto Serif Hebrew","Gentium Book Plus","Times New Roman",serif}
.wl-card .xl{font:italic 14px "Gentium Book Plus",Georgia,serif;color:var(--muted,#5E6270)}
.wl-card .gl{font:600 15px/1.3 "Newsreader",Georgia,serif}
.wl-card .tr{font-size:11px;color:var(--muted,#5E6270);margin-top:3px}
.wl-card svg{display:block;width:100%;height:34px;margin-top:6px}
.wl-card .go{display:block;margin-top:6px;padding-top:6px;border-top:1px solid var(--rule,#D3D1C8);font-weight:700;font-size:11px;color:var(--thread,#6E1E2B);text-decoration:none}
.wl-card .go:hover{text-decoration:underline}`;

  let IX = null, BYID = {}, loading = null;
  const shards = {}, wait = {};
  window.wordIndex = window.wordIndex || (d => { IX = d; d.words.forEach(w => BYID[w[0]] = w); });
  window.wordShard = window.wordShard || (d => { Object.assign(shards, d); Object.keys(wait).forEach(k => { if (d[k]) { wait[k].forEach(f => f(d[k])); delete wait[k]; } }); });
  const script = src => new Promise((ok, fail) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  const index = () => loading || (loading = script('words/index.js'));
  const shard = id => new Promise(ok => {
    if (shards[id]) return ok(shards[id]);
    (wait[id] = wait[id] || []).push(ok);
    const src = `words/${id[0]}${Math.floor(+id.slice(1) / 100)}.js`;
    if (!document.querySelector(`script[src="${src}"]`)) script(src).catch(() => {});
  });
  // The Study reader's word panel (companion.js) looks words up with the same data.
  window.stWords = { index: () => index().then(() => IX), word: shard, byId: id => BYID[id] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function wrap(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => !n.parentElement || n.parentElement.closest(SKIP + ',.wl,.wl-card,[data-no-words]') || n.parentElement.closest('svg')
        ? NodeFilter.FILTER_REJECT : (RE.lastIndex = 0, RE.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP)
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const frag = document.createDocumentFragment();
      let last = 0;
      n.data.replace(RE, (m, pre, term, at) => {
        const start = at + pre.length;
        frag.append(n.data.slice(last, start), link(term, TERMS[term]));
        last = start + term.length;
      });
      frag.append(n.data.slice(last));
      n.replaceWith(frag);
    });
    root.querySelectorAll && root.querySelectorAll('[data-word]:not(.wl)').forEach(el => decorate(el, el.dataset.word));
  }
  function link(text, id) {
    const a = document.createElement('a');
    a.textContent = text; a.href = `${PAGE}#${id}`; a.target = '_blank'; a.rel = 'noopener';
    return decorate(a, id);
  }
  function decorate(el, id) {
    el.classList.add('wl'); el.dataset.word = id;
    if (el.tagName !== 'A') { el.setAttribute('role', 'link'); el.tabIndex = 0; }
    el.setAttribute('aria-label', `${el.textContent}: open the word study`);
    return el;
  }
  // Found terms are real links. Hand-marked elements (data-word) open by script, or show the card where pop-ups are blocked.
  const open = el => { const w = window.open(`${PAGE}#${el.dataset.word}`, '_blank'); if (w) w.opener = null; else show(el); };
  document.addEventListener('click', e => { const el = e.target.closest && e.target.closest('.wl:not(a)'); if (el) { e.preventDefault(); e.stopPropagation(); open(el); } }, true);
  document.addEventListener('keydown', e => { const el = e.target.closest && e.target.closest('.wl:not(a)'); if (el && e.key === 'Enter') { e.preventDefault(); open(el); } });

  /* Hover card */
  const card = document.createElement('div');
  card.className = 'wl-card'; card.setAttribute('role', 'tooltip');
  let hideT = 0, cur = null;
  function spark(w) {
    const counts = new Array(66).fill(0);
    w.occ.split(' ').forEach(t => { counts[Math.floor(parseInt(t, 36) / 1e6) - 1]++; });
    const max = Math.max(...counts), bw = 300 / 66;
    return `<svg viewBox="0 0 300 34" preserveAspectRatio="none" aria-label="Where it occurs, Genesis to Revelation">${counts.map((n, b) => n ? `<rect x="${(b * bw).toFixed(1)}" y="${(30 - Math.max(1.5, n / max * 28)).toFixed(1)}" width="${(bw - 1).toFixed(1)}" height="${Math.max(1.5, n / max * 28).toFixed(1)}" fill="var(--thread,#6E1E2B)" rx="1"/>` : '').join('')}<line x1="0" x2="300" y1="30.5" y2="30.5" stroke="var(--rule-strong,#B5B3AA)"/><line x1="${(39 * bw).toFixed(1)}" x2="${(39 * bw).toFixed(1)}" y1="0" y2="34" stroke="var(--rule-strong,#B5B3AA)" stroke-dasharray="2 2"/></svg>`;
  }
  function fill(el) {
    const id = el.dataset.word, w = BYID[id];
    if (!w) { card.innerHTML = `<div class="k">Word study</div><div class="tr">Loading…</div>`; return; }
    const heb = id[0] === 'H';
    card.innerHTML = `<div class="k">${heb ? 'Hebrew' : 'Greek'} · ${id} · ${w[4].toLocaleString('en-US')} uses</div>
      <div class="h"><span class="lm" lang="${heb ? 'he' : 'grc'}" dir="${heb ? 'rtl' : 'ltr'}">${esc(w[1])}</span><span class="xl">${esc(w[2])}</span><span class="gl">${esc(w[3])}</span></div>
      ${w[5].length ? `<div class="tr">BSB: ${esc(w[5].filter(t => t[0] !== '(').join(' · '))}</div>` : ''}<div class="sp"></div>
      <a class="go" href="${PAGE}#${id}" target="_blank" rel="noopener">Open the word study →</a>`;
    shard(id).then(d => { if (cur === el && card.querySelector('.sp')) card.querySelector('.sp').innerHTML = spark(d); });
  }
  function place(el) {
    const r = el.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, m = 10;
    card.style.left = Math.min(Math.max(m, r.left + r.width / 2 - w / 2), innerWidth - w - m) + 'px';
    card.style.top = (r.bottom + 8 + h > innerHeight - m ? Math.max(m, r.top - h - 8) : r.bottom + 8) + 'px';
  }
  function show(el) {
    clearTimeout(hideT); cur = el;
    fill(el); card.classList.add('on'); place(el);
    if (!IX) index().then(() => { if (cur === el) { fill(el); place(el); } });
  }
  function hide() { hideT = setTimeout(() => { card.classList.remove('on'); cur = null; }, 200); }
  document.addEventListener('pointerover', e => {
    const el = e.target.closest && e.target.closest('.wl');
    if (el && e.pointerType === 'mouse') show(el); else if (card.contains(e.target)) clearTimeout(hideT);
  });
  document.addEventListener('pointerout', e => { if (e.target.closest && (e.target.closest('.wl') || card.contains(e.target))) hide(); });
  document.addEventListener('focusin', e => { const el = e.target.closest && e.target.closest('.wl'); if (el) show(el); });
  document.addEventListener('focusout', e => { if (e.target.closest && e.target.closest('.wl')) hide(); });
  addEventListener('scroll', () => { card.classList.remove('on'); cur = null; }, { passive: true });

  function start() {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    document.body.appendChild(card);
    wrap(document.body);
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType === 1 && !n.closest('.wl,.wl-card')) wrap(n);
      else if (n.nodeType === 3 && n.parentElement) wrap(n.parentElement);
    }))).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
