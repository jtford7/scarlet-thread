/* Home: the formal front page reached from the Scarlet Thread logo and title. */
const homeSeal=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="29" y="6" width="6" height="52" rx="1.5" fill="var(--ink)"/><path d="M6 27 C 14 19, 22 33, 32 25 S 48 18, 55 26 C 58 30, 56 36, 52 38" fill="none" stroke="var(--paper)" stroke-width="8.5" stroke-linecap="round"/><path d="M6 27 C 14 19, 22 33, 32 25 S 48 18, 55 26 C 58 30, 56 36, 52 38" fill="none" stroke="var(--thread)" stroke-width="4" stroke-linecap="round"/></svg>`;
// Short ways in under the search; the longer tour of each view and resource lives on the About page.
const homeViews=[['study','Read','Genesis to Revelation'],['atlas','Map','Places and journeys'],['timeline','Timeline','The story in order'],['people','People','Lives and families'],
 ['topics','Topics','Themes across Scripture'],['theology','Theology','Doctrines compared'],['dives','Deep Dives','Key events up close']];
const homeTries=['John 3:16','Moses','Grace','Jerusalem','Exodus','Romans 8','Covenant','Paul'];
function homePage(){const n=x=>x.toLocaleString('en-US');
 return `<div class="home">
 <section class="home-hero"><div class="home-seal">${homeSeal}</div><h1>Scarlet Thread</h1>
 <p class="home-lede">One story runs from Genesis to Revelation. Find any verse, person, place, event, or theme in it.</p>
 <div class="home-search" role="search"><label class="home-search-box"><span class="search-icon" aria-hidden="true"></span><input id="home-search" data-quiet="1" type="search" placeholder="Search a verse, person, place, or topic" aria-label="Search verses, chapters, people, places, events, and topics" autocomplete="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-controls="home-results" aria-expanded="false"><kbd>/</kbd></label>
 <div id="home-results" class="jump-results" role="listbox" aria-label="Search results" hidden></div></div>
 <p class="home-tries"><span>Try</span>${homeTries.map(t=>`<button data-home-try="${esc(t)}">${esc(t)}</button>`).join('')}</p>
 <p class="home-count">${n(ntChapterIds.length)} chapters · ${n(people.length)} people · ${n(events.length)} events · ${n(Object.keys(places).length)} places · ${TOPICS.length+theoTopics.length} topics</p></section>
 <div class="home-views" role="group" aria-label="Ways to study">${homeViews.map(([v,t,k])=>`<button data-home-view="${v}"><strong>${t}</strong><small>${k}</small></button>`).join('')}</div>
 <p class="home-foot"><button data-home-present>Teach a lesson</button><i aria-hidden="true">·</i><button data-home-about>About Scarlet Thread and everything inside</button></p></div>`}
function bindHome(){const s=$('#home-search');bindJumpInput(s);
 document.querySelectorAll('[data-home-try]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{s.value=b.dataset.homeTry;s.focus();jumpInput=s;jumpIndex=0;drawJump()}});
 document.querySelectorAll('[data-home-view]').forEach(b=>b.onclick=()=>navGo(b.dataset.homeView));
 $('[data-home-about]').onclick=()=>navGo('about.html');const p=$('[data-home-present]');if(p)p.onclick=()=>present(visibleEvents()[0]?.id);
 if(matchMedia('(hover: hover)').matches)s.focus({preventScroll:true})}
/* Resource pages framed inside the app (the .html items in nav.js). The page and section shown are mirrored into the app's hash so reload and shared links return to them. */
const learnPage=/^(deep-dives|church-history|about-the-bible|the-bible|ologies|bible-translations|word-study|connections|apologetics|theologians|about|privacy|terms)\.html(#[\w.%-]*)?$/;
function divesPage(){const src=learnPage.test(state.dive)?state.dive:'deep-dives.html',hit=stNavFind(src);
 return `<div class="dives-frame"><iframe src="${src}" title="${hit?hit[1][1]:'Deep Dives'}"></iframe></div>`}
function bindDives(){const f=$('.dives-frame iframe');if(!f)return;
 const sync=()=>{let l;try{l=f.contentWindow.location}catch(e){return}const page=l.pathname.split('/').pop()+(l.hash.length>1?l.hash:'');if(!learnPage.test(page)||state.view!=='dives')return;
  state.dive=page==='deep-dives.html'?'':page;drawNav();const h=stateHash();if('#'+h!==location.hash)history.replaceState(null,'','#'+h)};
 f.onload=()=>{sync();try{f.contentWindow.addEventListener('hashchange',sync)}catch(e){}}}
