/* Scarlet Thread resource kit: header, hash tabs, Scripture links, and the popover behind every interactive graphic.
   Any element with data-pop="key" opens POP[key]: hover or focus previews it, click or Enter pins it open.
   POP entries: { k: kicker, t: title, d: html, dl: [[term, value]], refs: [], go: [[href, label]], c: credit } */
if (window.self !== window.top) document.documentElement.classList.add('embedded');
const POP = {};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// A plain global so pages that declare their own `const bible` can still load the kit.
// Scripture references open the site's own Bible (nav.js); a page framed in the app hands the click to the app.
window.bible = window.bible || (r => 'Scarlet-Thread.html#' + stBibleHash(r));
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="Scarlet-Thread.html#view=study"]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || window.self === window.top) return;
  e.preventDefault();
  stOpenHash(a.getAttribute('href').split('#')[1]);
});
const refLinks = rs => rs && rs.length ? `<div class="refs">${rs.map(r => `<a class="ref" href="${bible(r)}">${r}</a>`).join('')}</div>` : '';
const HUFF = 'https://www.wesleyhuff.com';
const creditIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/></svg>';
const credit = html => `<aside class="credit">${creditIcon}<p>${html}</p></aside>`;
const huffCredit = (work, extra = '') => credit(`Adapted from <b>${work}</b> by Wesley Huff, recreated here as an interactive graphic. Used with credit to the original; see more of his work at <a href="${HUFF}" target="_blank" rel="noopener">wesleyhuff.com</a>.${extra ? ' ' + extra : ''}`);

/* Site menu: the groups in nav.js. App views link into Scarlet-Thread.html; on phones the groups stack inside one Menu panel. */
const NAV = ST_NAV.map(([, g, items]) => [g, items.map(([t, l, d]) => [/\.html/.test(t) ? t : 'Scarlet-Thread.html#view=' + t, l, d])]);
function kitHeader(current) {
  const seal = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="29" y="6" width="6" height="52" rx="1.5" fill="currentColor"/><path d="M6 27 C 14 19, 22 33, 32 25 S 48 18, 55 26 C 58 30, 56 36, 52 38" fill="none" stroke="var(--paper)" stroke-width="8.5" stroke-linecap="round"/><path d="M6 27 C 14 19, 22 33, 32 25 S 48 18, 55 26 C 58 30, 56 36, 52 38" fill="none" stroke="var(--thread)" stroke-width="4" stroke-linecap="round"/></svg>';
  const chev = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const burger = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" stroke-width="1.6"/></svg>';
  const top = document.getElementById('top');
  function draw() {
    // A link with this page's hash (deep-dives.html#parallel) wins over the bare page.
    const all = NAV.flatMap(g => g[1].map(l => l[0])), here = all.includes(current + location.hash) ? current + location.hash : current;
    top.innerHTML = `<div class="top-in"><a class="brand" href="Scarlet-Thread.html">${seal}SCARLET THREAD</a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="kit-nav">${burger}Menu</button>
      <nav id="kit-nav" aria-label="Scarlet Thread pages">${NAV.map(([g, links]) => `<div class="nav-grp${links.some(l => l[0] === here) ? ' here' : ''}">
        <button class="nav-btn" aria-expanded="false">${g}${chev}</button><div class="nav-menu">${links.map(([h, l, d]) => {
          const page = h.split('#')[0] === current, href = page ? '#' + (h.split('#')[1] || '') : h;
          return `<a href="${href}"${h === here ? ' aria-current="page"' : ''}><b>${l}</b><span>${d}</span></a>`;
        }).join('')}</div></div>`).join('')}</nav>${window.stTheme ? stTheme.button() : ''}</div>`;
    if (window.stTheme) stTheme.refresh();
  }
  const close = () => top.querySelectorAll('[aria-expanded="true"]').forEach(b => { b.setAttribute('aria-expanded', 'false'); if (b.classList.contains('nav-toggle')) top.querySelector('nav').classList.remove('open'); });
  top.addEventListener('click', e => {
    const b = e.target.closest('.nav-btn, .nav-toggle');
    if (!b) { if (e.target.closest('.nav-menu a')) close(); return; }
    const open = b.getAttribute('aria-expanded') !== 'true';
    close();
    b.setAttribute('aria-expanded', open);
    if (b.classList.contains('nav-toggle')) top.querySelector('nav').classList.toggle('open', open);
  });
  document.addEventListener('click', e => { if (!top.contains(e.target)) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && top.querySelector('[aria-expanded="true"]')) { const b = top.querySelector('[aria-expanded="true"]'); close(); b.focus(); } });
  addEventListener('hashchange', draw);
  draw();
  kitFooter();
}

/* Site footer on every resource page: the About and legal pages, plus the Scripture and affiliate notices. */
function kitFooter() {
  if (document.querySelector('.site-foot')) return;
  const f = document.createElement('footer');
  f.className = 'site-foot';
  f.innerHTML = `<div><span>Scarlet Thread · Scripture is our starting point.</span>
    <nav aria-label="About and legal"><a href="about.html">About</a><a href="about.html#scarlet">The scarlet thread</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="terms.html#affiliates">Affiliate disclosure</a><a href="about.html#contact">Contact</a></nav>
    <small>Scripture quotations marked CSB are from the Christian Standard Bible®, © 2017 Holman Bible Publishers. Study text is the Berean Standard Bible (public domain). Some links earn a small commission; see the <a href="terms.html#affiliates">affiliate disclosure</a>.</small></div>`;
  document.body.appendChild(f);
}

/* Contents list on long-form pages: marks the section being read. */
function kitToc() {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')], secs = links.map(a => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (!secs.length) return;
  const mark = () => {
    let cur = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < innerHeight * 0.3) cur = s;
    links.forEach(a => a.hash === '#' + cur.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}

/* Hash tabs: [id, tab label, title, eyebrow, intro, render fn, after-render fn] */
function kitTabs(TABS, page) {
  function render() {
    const id = location.hash.slice(1);
    const tab = TABS.find(t => t[0] === id) || TABS[0];
    document.getElementById('tabs').innerHTML = TABS.map(t => `<a href="#${t[0]}"${t === tab ? ' aria-current="page"' : ''}>${t[1]}</a>`).join('');
    document.getElementById('panel').innerHTML = `<div class="panel-head"><div class="eyebrow">${tab[3]}</div><h2>${tab[2]}</h2><p>${tab[4]}</p></div>${tab[5]()}`;
    document.title = `${tab[2]} · ${page}`;
    if (tab[6]) tab[6]();
    kitPopsReady();
    const cur = document.querySelector('.tabs [aria-current]');
    if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  window.addEventListener('hashchange', () => { hidePop(true); render(); window.scrollTo(0, document.querySelector('.tabs').offsetTop); });
  render();
}

/* Popover */
const pop = document.createElement('div');
pop.className = 'pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-live', 'polite');
let popFor = null, pinned = false, hideTimer = 0, showTimer = 0;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

function popHTML(p) {
  return `<button class="x" aria-label="Close">×</button>${p.k ? `<div class="pk">${p.k}</div>` : ''}<h4>${p.t}</h4>
    ${p.d ? `<p>${p.d}</p>` : ''}${p.dl ? `<dl>${p.dl.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}${p.html || ''}
    ${refLinks(p.refs)}${p.go && p.go.length ? `<div class="go">${p.go.map(([h, l]) => `<a href="${h}"${/^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''}>${l} →</a>`).join('')}</div>` : ''}
    ${p.c ? `<div class="pc">${p.c}</div>` : ''}<div class="tap">${finePointer ? 'Click to keep this open.' : ''}</div>`;
}
function placePop(el) {
  const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, m = 10;
  let x = Math.min(Math.max(m, r.left + r.width / 2 - w / 2), innerWidth - w - m);
  let y = r.bottom + 8;
  if (y + h > innerHeight - m) y = Math.max(m, r.top - h - 8);
  pop.style.left = x + 'px'; pop.style.top = y + 'px';
}
function showPop(el, pin) {
  const p = POP[el.dataset.pop];
  if (!p) return;
  clearTimeout(hideTimer);
  if (popFor && popFor !== el) popFor.classList.remove('is-active');
  if (popFor !== el || !pop.classList.contains('on')) { pop.innerHTML = popHTML(p); pop.scrollTop = 0; }
  popFor = el; pinned = !!pin;
  pop.classList.toggle('pinned', pinned);
  el.classList.add('is-active');
  pop.classList.add('on');
  placePop(el);
  document.dispatchEvent(new CustomEvent('kit:pop', { detail: { key: el.dataset.pop, el } }));
}
function hidePop(force) {
  if (pinned && !force) return;
  pop.classList.remove('on', 'pinned'); pinned = false;
  if (popFor) popFor.classList.remove('is-active');
  popFor = null;
}
function kitPopsReady() {
  document.querySelectorAll('[data-pop]').forEach(el => {
    if (!/^(A|BUTTON)$/.test(el.tagName) && !el.hasAttribute('tabindex')) { el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); }
    const p = POP[el.dataset.pop];
    if (p && !el.hasAttribute('aria-label') && el.tagName !== 'BUTTON') el.setAttribute('aria-label', p.t.replace(/<[^>]+>/g, ''));
  });
}
document.addEventListener('DOMContentLoaded', () => document.body.appendChild(pop));
document.addEventListener('pointerover', e => {
  if (!finePointer || pinned) return;
  const el = e.target.closest('[data-pop]');
  if (el) { clearTimeout(hideTimer); clearTimeout(showTimer); showTimer = setTimeout(() => { if (!pinned) showPop(el, false); }, 70); }
  else if (pop.contains(e.target)) clearTimeout(hideTimer);
});
document.addEventListener('pointerout', e => {
  if (!finePointer || pinned) return;
  if (e.target.closest('[data-pop]') || pop.contains(e.target)) { clearTimeout(showTimer); hideTimer = setTimeout(() => hidePop(), 220); }
});
document.addEventListener('click', e => {
  if (e.target.closest('.pop .x')) { hidePop(true); return; }
  if (pop.contains(e.target)) return;
  const el = e.target.closest('[data-pop]');
  clearTimeout(showTimer);
  if (el) { e.preventDefault(); if (pinned && popFor === el) hidePop(true); else showPop(el, true); }
  else if (pinned) hidePop(true);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && pop.classList.contains('on')) { const f = popFor; hidePop(true); if (f) f.focus(); return; }
  const el = e.target.closest && e.target.closest('[data-pop]');
  if (el && (e.key === 'Enter' || e.key === ' ') && el.tagName !== 'A' && el.tagName !== 'BUTTON') { e.preventDefault(); showPop(el, true); }
});
document.addEventListener('focusin', e => {
  const el = e.target.closest && e.target.closest('[data-pop]');
  if (el && !pinned && finePointer && e.target.matches(':focus-visible')) showPop(el, false);
});
addEventListener('resize', () => { if (popFor && pop.classList.contains('on')) placePop(popFor); });
addEventListener('scroll', () => { if (popFor && pop.classList.contains('on')) { if (pinned) placePop(popFor); else hidePop(); } }, { passive: true });
