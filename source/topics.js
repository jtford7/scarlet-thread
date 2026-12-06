/* Topics page: one biblical theme at a time, gathering its key passages (BSB), Hebrew and Greek words, Compare
   Traditions topics, and the chapters, events, and theologians whose text mentions it. Data in topics-data.js. */
const topicById=Object.fromEntries(TOPICS.map(t=>[t.id,t])),topicRe={};
const topicRx=t=>topicRe[t.id]||(topicRe[t.id]=new RegExp(t.match,'gi'));
const topicHits=(t,s)=>s?(String(s).match(topicRx(t))||[]).length:0;
const TOPIC_CHAPTERS=24;
let topicAll=false;

// Chapters ranked by where the theme appears in their notes: the title counts most, then summary and outline.
const topicChapterCache={};
function topicChapters(t){if(topicChapterCache[t.id])return topicChapterCache[t.id];
 const ranked=ntChapterIds.map(id=>{const c=ntStudy[id];if(!c)return null;const score=3*topicHits(t,c.t)+2*topicHits(t,c.s)+2*topicHits(t,c.o.map(o=>o[1]).join(' · '))+topicHits(t,c.q);return score>=2?{id,score}:null}).filter(Boolean);
 return topicChapterCache[t.id]=ranked.sort((a,b)=>b.score-a.score)}
// Topics a chapter's notes speak to, strongest first; used on the Study page.
function chapterTopics(id){return TOPICS.map(t=>({t,s:topicChapters(t).find(x=>x.id===id)?.score||0})).filter(x=>x.s>=2).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.t)}
const topicEvents=t=>events.map(e=>({e,s:2*topicHits(t,e.name)+topicHits(t,e.summary)})).filter(x=>x.s>=2).sort((a,b)=>b.s-a.s).slice(0,8).map(x=>x.e);
const topicTheologians=t=>THEOLOGIANS.map(p=>({p,s:2*topicHits(t,[p.short,p.thesis,...p.ideas.map(i=>i[0])].join(' '))+topicHits(t,p.ideas.map(i=>i[1]).join(' '))})).filter(x=>x.s>=3).sort((a,b)=>b.s-a.s).slice(0,6).map(x=>x.p);

// 'Romans 3:21-26' -> {book, c, v, to}
function topicRef(r){const m=r.trim().match(/^(.+?) (\d+):(\d+)(?:-(\d+))?$/),b=m&&ntBookByName[m[1].toLowerCase()];return b?{ref:r.trim(),book:b.id,c:+m[2],v:+m[3],to:+(m[4]||m[3])}:null}
const topicKeys=t=>t.keys.split(';').map(topicRef).filter(Boolean);
function topicKeysHTML(t){const ks=topicKeys(t);if(!ks.every(k=>bibleText[k.book]))return '';
 return ks.map(k=>{const vs=bibleText[k.book][k.c-1]||[],text=vs.slice(k.v-1,k.to).map((s,i)=>s?`<sup>${k.v+i}</sup>${bibleVerseHTML(s)}`:'').join(' ');
  return `<figure class="topic-key"><figcaption><button data-xr-open="${k.book}-${k.c}|${k.v}">${esc(k.ref)}</button></figcaption><blockquote>${text}</blockquote></figure>`}).join('')}
function topicKeysSlot(t){const html=topicKeysHTML(t);
 if(!html)Promise.all([...new Set(topicKeys(t).map(k=>k.book))].map(loadBible)).then(()=>{const el=document.querySelector(`[data-topic-keys="${t.id}"]`);if(el)el.innerHTML=topicKeysHTML(t)},()=>{const el=document.querySelector(`[data-topic-keys="${t.id}"]`);if(el)el.innerHTML=`<p class="view-note">The passages could not load: ${esc(t.keys)}</p>`});
 return `<div class="topic-keys" data-topic-keys="${t.id}">${html||'<p class="view-note">Loading the passages…</p>'}</div>`}

function subjectDetail(t){const ch=topicChapters(t),shown=topicAll?ch:ch.slice(0,TOPIC_CHAPTERS),ev=topicEvents(t),th=topicTheologians(t),doc=t.theo.map(id=>theoTopics.find(x=>x.id===id)).filter(Boolean);
 return `<div class="pane-hero"><div><div class="kicker">Topics · ${esc(TOPIC_GROUPS[t.group])}</div><h2>${esc(t.name)}</h2><div class="chapter-title">${esc(t.line)}</div></div></div>
 <p class="lede">${t.about}</p>
 <h3>Key passages <small>${topicKeys(t).length} · BSB</small></h3>${topicKeysSlot(t)}
 <h3>In the original languages <small>${t.words.length}</small></h3><div class="topic-words">${t.words.map(w=>{const [lm,xl,gl]=TOPIC_WORDS[w];return `<a class="topic-word" href="word-study.html#${w}" data-dive="word-study.html#${w}" data-word="${w}"><span class="lm" lang="${w[0]==='H'?'he':'el'}">${lm}</span><span class="xl">${esc(xl)}</span><small>${esc(gl)} · ${w[0]==='H'?'Hebrew':'Greek'}</small></a>`}).join('')}</div>
 ${doc.length?`<h3>Across the traditions <small>${doc.length}</small></h3><div class="topic-docs">${doc.map(d=>`<button data-theo-go="${d.id}"><strong>${esc(d.name)}</strong><small>${esc(d.question)}</small></button>`).join('')}</div>`:''}
 ${ch.length?`<h3>Chapters to study <small>${ch.length}</small></h3><p class="view-note">Chapters whose study notes speak most about ${esc(t.name.toLowerCase())}, in Bible order.</p><div class="topic-chapters">${shown.map(x=>x.id).sort((a,b)=>ntChapterIds.indexOf(a)-ntChapterIds.indexOf(b)).map(id=>`<button data-chapter="${id}"><strong>${chapterName(id)}</strong><small>${esc(ntStudy[id].t)}</small></button>`).join('')}</div>${ch.length>TOPIC_CHAPTERS?`<button class="ghost-button topic-more" data-topic-all>${topicAll?'Show the strongest '+TOPIC_CHAPTERS:'Show all '+ch.length+' chapters'}</button>`:''}`:''}
 ${ev.length?`<h3>Events <small>${ev.length}</small></h3><ol class="mini-events">${ev.map(e=>`<li><button data-event="${e.id}"><small>${e.date}</small>${e.name}</button></li>`).join('')}</ol>`:''}
 ${th.length?`<h3>Theologians <small>${th.length}</small></h3><div class="topic-docs">${th.map(p=>`<button data-dive="theologians.html#${p.id}"><strong>${esc(p.name)} <span class="topic-dates">${esc(p.dates)}</span></strong><small>${esc(p.short)}</small></button>`).join('')}</div>`:''}
 <h3>Related topics</h3><div class="place-list">${t.related.map(id=>topicById[id]).filter(Boolean).map(r=>`<button data-subject="${r.id}">${esc(r.name)}</button>`).join('')}</div>
 <div class="pane-actions"><button class="ghost-button" data-share>Copy link</button></div>`}

const visibleTopics=()=>TOPICS.filter(t=>hasText(listFilter.topics,t.name,t.line,t.about));
const topicRow=t=>`<button class="index-row topic-line ${t.id===state.subject?'active':''}" data-subject="${t.id}" ${t.id===state.subject?'aria-current="true"':''}><span class="row-main"><strong>${esc(t.name)}</strong><small>${esc(t.line)}</small></span></button>`;
function topicsParts(){const ts=visibleTopics(),g=TOPIC_GROUPS.map((n,i)=>[n,ts.filter(t=>t.group===i)]);return {count:`${ts.length} of ${TOPICS.length} topics`,rail:eraRail(g),list:indexGroups(g,topicRow,'topics')}}
function topicsPage(){const t=topicById[state.subject]||TOPICS[0],ts=visibleTopics();
 return indexPage({title:'Topics',placeholder:'Filter topics',back:'All topics',...topicsParts(),detail:subjectDetail(t)+pager(ts,t.id,'subject','topic')})}

document.addEventListener('click',e=>{const b=e.target.closest('[data-subject],[data-theo-go],[data-dive],[data-topic-all]');if(!b)return;
 if(b.dataset.subject){paneOpen=true;topicAll=false;return linkState({view:'topics',subject:b.dataset.subject})}
 if(b.dataset.theoGo){paneOpen=true;return linkState({view:'theology',topic:b.dataset.theoGo})}
 if(b.dataset.dive){e.preventDefault();return linkState({view:'dives',dive:b.dataset.dive,place:''})}
 topicAll=!topicAll;render()});
