/* People and Timeline pages: a grouped, filterable index beside a reading pane. Also the header's jump-to search. */
let paneOpen=false,evidenceFilter='all',focusRow=false;const listFilter={people:'',timeline:'',sources:'',study:'',topics:'',theology:''};
const selOf=v=>v==='people'?state.person:v==='timeline'?state.event:v==='study'?state.chapter:v==='topics'?state.subject:'';
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const initial=n=>n.replace(/^(The|St\.?)\s+/,'').charAt(0);
const personName=id=>people.find(p=>p.id===id)?.name||'';
const hasText=(q,...xs)=>!q||searchMatch(q,...xs);
const evidenceKind=e=>e.evidence==='Later tradition'?'tradition':e.evidence==='Historical report'?'history':'scripture';
const evidenceNames={all:'All',scripture:'Scripture',history:'History',tradition:'Tradition'};

function visiblePeople(){const q=listFilter.people;return people.filter(p=>hasText(q,p.name,p.role,p.summary,p.refs,p.era,...p.locations.map(k=>places[k]?.[0])))}
function visibleEvents(){const q=listFilter.timeline;return events.filter(e=>(evidenceFilter==='all'||evidenceKind(e)===evidenceFilter)&&hasText(q,e.name,e.summary,e.refs,e.date,e.era,...e.persons.map(personName),...e.locations.map(k=>places[k]?.[0])))}
const byEra=list=>eras.filter(e=>e!=='All Scripture').map(era=>[era,list.filter(x=>x.era===era)]);

// Era rail: one chip per era that has entries; jumps the list and follows its scroll.
function eraRail(groups){return groups.filter(([,xs])=>xs.length).map(([era,xs])=>`<button data-jump="${slug(era)}">${esc(era)}<small>${xs.length}</small></button>`).join('')}
function indexGroups(groups,row,noun){const html=groups.filter(([,xs])=>xs.length).map(([era,xs])=>`<section class="index-group" id="era-${slug(era)}"><h3 class="index-era"><span>${esc(era)}</span><small>${xs.length}</small></h3>${xs.map(row).join('')}</section>`).join('');return html||`<p class="empty">No ${noun} match this filter.</p>`}

const personRow=p=>`<button class="index-row person-line ${p.id===state.person?'active':''}" data-person="${p.id}" ${p.id===state.person?'aria-current="true"':''}><span class="mono">${esc(initial(p.name))}</span><span class="row-main"><strong>${esc(p.name)}</strong><small>${esc(p.role)}</small></span>${deep[p.id]?'<span class="row-flag">In depth</span>':''}</button>`;
const eventRow=e=>{const k=evidenceKind(e);return `<button class="index-row event-line ${e.id===state.event?'active':''}" data-event="${e.id}" ${e.id===state.event?'aria-current="true"':''}><span class="row-main"><small class="row-date">${esc(e.date)}</small><strong>${esc(e.name)}</strong>${e.persons.length?`<small>${e.persons.map(personName).filter(Boolean).slice(0,3).join(' · ')}</small>`:''}</span>${k!=='scripture'?`<span class="row-flag ${k}">${k==='history'?'History':'Tradition'}</span>`:''}</button>`};

function pager(list,id,attr,noun){const i=list.findIndex(x=>x.id===id);if(i<0)return '';const prev=list[i-1],next=list[i+1];
 return `<div class="pane-pager" role="group" aria-label="Previous and next ${noun}">${prev?`<button data-${attr}="${prev.id}"><small>‹ Previous</small>${esc(prev.name)}</button>`:'<span></span>'}${next?`<button data-${attr}="${next.id}"><small>Next ›</small>${esc(next.name)}</button>`:'<span></span>'}</div>`}

function indexPage({title,count,placeholder,extra='',action='',rail,list,detail,back,cls='',aside=''}){
 return `<div class="index-layout ${cls} ${paneOpen?'show-detail':''}"><div class="index-pane"><div class="index-head"><div class="index-title"><h2>${title}</h2><span id="index-count">${count}</span>${action}</div><label class="index-filter"><span class="search-icon" aria-hidden="true"></span><input id="list-filter" type="search" placeholder="${placeholder}" value="${esc(listFilter[state.view])}" autocomplete="off" aria-label="${placeholder}"></label>${extra}<div class="era-rail" id="era-rail" role="group" aria-label="Jump to an era">${rail}</div></div><div class="index-list" id="index-list">${list}</div></div>
 <article class="reading-pane" id="reading-pane"><button class="pane-back" data-pane-back>‹ ${back}</button><div class="reading-body">${trailBack()}${detail}</div><p class="pane-foot">Summaries are editorial paraphrases. CSB excerpts © 2017 Holman Bible Publishers. <button data-about>Reading this atlas</button></p></article>${aside}</div>`}

function peopleParts(){const ps=visiblePeople(),g=byEra(ps);return {count:`${ps.length} of ${people.length} people`,rail:eraRail(g),list:indexGroups(g,personRow,'people')}}
function eventParts(){const es=visibleEvents(),g=byEra(es);return {count:`${es.length} of ${events.length} events · narrative order`,rail:eraRail(g),list:indexGroups(g,eventRow,'events')}}

function peoplePage(){const p=selected(),ps=visiblePeople();return indexPage({title:'People',placeholder:'Filter people',back:'All people',...peopleParts(),detail:profile(p)+pager(ps,p.id,'person','person')})}
function timelinePage(){const e=events.find(x=>x.id===state.event)||events[0],es=visibleEvents();
 const chips=`<div class="chip-row" role="group" aria-label="Kind of record">${Object.entries(evidenceNames).map(([k,n])=>`<button data-evidence="${k}" class="${evidenceFilter===k?'active':''}" aria-pressed="${evidenceFilter===k}">${k!=='all'?`<i class="ev-dot ${k}"></i>`:''}${n}</button>`).join('')}</div>`;
 const action=`<button class="present-list" data-present-list title="Present the listed events as slides"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M10.5 8v4.5l3.8-2.25z"/></svg>Present</button>`;
 return indexPage({title:'Timeline',placeholder:'Filter events, people, places',back:'All events',extra:chips,action,...eventParts(),detail:eventDetail(e)+pager(es,e.id,'event','event')})}

// Refreshes only the list while typing in the filter, so the input keeps focus.
function refreshIndex(){const parts=state.view==='people'?peopleParts():state.view==='study'?studyParts():state.view==='topics'?topicsParts():eventParts();$('#index-list').innerHTML=parts.list;$('#era-rail').innerHTML=parts.rail;$('#index-count').textContent=parts.count;bindIndex();if(state.view==='theology')bindTheology();spyEra()}
function spyEra(){const list=$('#index-list');if(!list)return;const top=list.scrollTop+12;let cur='';list.querySelectorAll('.index-group').forEach(s=>{if(s.offsetTop-list.offsetTop<=top)cur=s.id});if(!cur)cur=list.querySelector('.index-group')?.id||'';document.querySelectorAll('[data-jump]').forEach(b=>{const on='era-'+b.dataset.jump===cur;if(on&&!b.classList.contains('active')){const r=$('#era-rail');r.scrollTo({left:b.offsetLeft-r.offsetLeft-24})}b.classList.toggle('active',on)})}
function bindIndex(){document.querySelectorAll('#index-list [data-person],#index-list [data-event],#index-list [data-chapter],#index-list [data-subject],#index-list [data-topic]').forEach(b=>b.addEventListener('click',()=>{focusRow=true},{capture:true}));
 document.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const s=$('#era-'+b.dataset.jump),list=$('#index-list');if(s)list.scrollTo({top:s.offsetTop-list.offsetTop,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})})}
function bindPages(){const f=$('#list-filter');if(f)f.oninput=e=>{listFilter[state.view]=e.target.value;state.view==='sources'?refreshSources():refreshIndex()};
 const list=$('#index-list');if(list){let raf=0;list.onscroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(spyEra)}}
 document.querySelectorAll('[data-evidence]').forEach(b=>b.onclick=()=>{evidenceFilter=b.dataset.evidence;document.querySelectorAll('[data-evidence]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});refreshIndex()});
 document.querySelectorAll('[data-pane-back]').forEach(b=>b.onclick=()=>{paneOpen=false;history.replaceState({...history.state,pane:false},'');$('.index-layout').classList.remove('show-detail');$('.index-row.active')?.focus()});
 document.querySelectorAll('[data-about]').forEach(b=>b.onclick=()=>$('#info').showModal());bindIndex();bindWalk()}

// Keeps the list where the reader left it across re-renders; brings a new selection into view.
let shown={view:'',sel:''};
function capturePanes(){return {...shown,list:$('#index-list')?.scrollTop||0,pane:$('#reading-pane')?.scrollTop||0}}
function restorePanes(k){const sel=selOf(state.view);shown={view:state.view,sel};if(!sel)return;const list=$('#index-list'),pane=$('#reading-pane'),same=k.view===state.view;
 if(same)list.scrollTop=k.list;if(same&&k.sel===sel)pane.scrollTop=k.pane;
 const row=$('.index-row.active');if(row&&(!same||k.sel!==sel)){const r=row.getBoundingClientRect(),b=list.getBoundingClientRect();if(r.top<b.top+40||r.bottom>b.bottom)list.scrollTop+=r.top-b.top-(same?40:b.height/3)}
 if(focusRow&&row)row.focus({preventScroll:true});focusRow=false;spyEra();if(state.view==='study')readerSettle(same&&k.sel===sel)}

// Up/down (or j/k) step through the visible list.
function stepIndex(dir){const v=state.view,ids=v==='people'?visiblePeople().map(p=>p.id):v==='study'?(listFilter.study.trim()?visibleChapters():ntChapterIds):v==='topics'?visibleTopics().map(t=>t.id):visibleEvents().map(e=>e.id),cur=selOf(v),i=ids.indexOf(cur),next=ids[i<0?0:Math.min(ids.length-1,Math.max(0,i+dir))];if(!next||next===cur)return;focusRow=document.activeElement?.classList.contains('index-row');linkState(v==='people'?{person:next}:v==='study'?{chapter:next}:v==='topics'?{subject:next}:{event:next})}
document.addEventListener('keydown',e=>{if(!['people','timeline','study','topics'].includes(state.view)||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return;const t=document.activeElement,typing=t&&(t.tagName==='INPUT'||t.tagName==='SELECT'||t.tagName==='TEXTAREA');if(typing)return;
 const onRow=t?.classList.contains('index-row');if(e.key==='j'||(onRow&&e.key==='ArrowDown')){e.preventDefault();stepIndex(1)}if(e.key==='k'||(onRow&&e.key==='ArrowUp')){e.preventDefault();stepIndex(-1)}});

// Sources keeps its own filter now that the header search jumps instead of filtering.
const visibleSources=()=>sources.filter(s=>(sourceType==='All'||s.type===sourceType)&&hasText(listFilter.sources,s.name,s.author,s.text));
const sourceCards=ss=>ss.map(s=>`<article class="source-card"><span class="badge">${s.type}</span><h3>${s.name}</h3><div class="date">${s.author}</div><p>${s.text}</p><a href="${s.url}" target="_blank" rel="noopener">Read the original source</a></article>`).join('')||'<p class="empty">No sources match this filter.</p>';
function sourcesPage(){const ss=visibleSources();return `<div class="sources-page"><div class="page-head"><div><h2>Sources</h2><p id="index-count">${ss.length} sources · primary context and commentary</p></div><label class="index-filter"><span class="search-icon" aria-hidden="true"></span><input id="list-filter" type="search" placeholder="Filter sources" value="${esc(listFilter.sources)}" autocomplete="off" aria-label="Filter sources"></label></div><p class="view-note">Scripture references appear within every profile and event. This library collects selected external sources.</p><div class="chip-row source-filter" role="group" aria-label="Source type">${['All',...new Set(sources.map(x=>x.type))].map(x=>`<button data-source="${x}" class="${sourceType===x?'active':''}" aria-pressed="${sourceType===x}">${x}</button>`).join('')}</div><div class="sources-grid" id="sources-grid">${sourceCards(ss)}</div></div>`}
function refreshSources(){const ss=visibleSources();$('#sources-grid').innerHTML=sourceCards(ss);$('#index-count').textContent=`${ss.length} sources · primary context and commentary`}

/* Jump-to search: finds verses, chapters, people, events, places, topics, and maps, and opens each where it lives.
   The header's box and the home page's large one share it; jumpInput is whichever was last focused, and its
   aria-controls names its results list. */
let jumpHits=[],jumpIndex=0,jumpInput=null;
const jumpBox=()=>document.getElementById(jumpInput.getAttribute('aria-controls'));
// Other names readers search by, keyed kind:id (kinds as in jumpWhere). Matched like the name, never shown;
// the Theology page's filter uses the topic: ones too. Matching itself (searchFold, searchMatch) is in nav.js.
const jumpAka={
 'topic:scripture':'Bible, Word of God, inspiration, inerrancy, sola scriptura, canon, tradition',
 'topic:trinity':'Triune God, Godhead, Three in One, Father Son and Holy Spirit',
 'topic:christ':'incarnation, Christology, two natures, hypostatic union, deity of Christ, divinity of Jesus',
 'topic:spirit':'Holy Ghost, Paraclete, Comforter, pneumatology',
 'topic:sin':'original sin, the fall, depravity, total depravity, human nature',
 'topic:justification':'faith alone, sola fide, imputation, imputed righteousness, saved by faith',
 'topic:church':'ecclesiology, body of Christ, congregation',
 'topic:last-things':'eschatology, end times, second coming, heaven, hell, final judgment, afterlife',
 'topic:atonement':'cross, penal substitution, substitutionary atonement, ransom, propitiation, Christus Victor',
 'topic:election':'predestination, Calvinism, Arminianism, free will, chosen, sovereignty of God',
 'topic:baptism':'christening, infant baptism, believer’s baptism, immersion, sprinkling, paedobaptism, credobaptism',
 'topic:supper':'Eucharist, Communion, Holy Communion, Mass, Lord’s Table, breaking of bread, Last Supper, real presence, sacrament',
 'topic:millennium':'thousand years, premillennialism, amillennialism, postmillennialism, rapture, tribulation',
 'topic:gifts':'tongues, prophecy, healing, charismatic, Pentecostal, cessationism, continuationism',
 'topic:polity':'elders, bishops, deacons, pastors, presbyterian, congregational, episcopal, pope, church leadership, ordination',
 'topic:creation':'young earth, old earth, evolution, six days, age of the earth',
 'topic:covenants':'covenant theology, dispensationalism, dispensations, biblical theology',
 'topic:israel':'replacement theology, supersessionism, the Jews, dispensationalism',
 'topic:law':'Ten Commandments, Sabbath, Mosaic law, Torah, antinomianism, legalism',
 'subject:holiness':'holy, sanctification, set apart','subject:glory':'shekinah, glorify','subject:love':'agape, hesed',
 'subject:mercy':'compassion, steadfast love, lovingkindness, hesed','subject:grace':'unmerited favor, charis',
 'subject:judgment':'justice, wrath, judge','subject:sin':'transgression, iniquity','subject:repentance':'conversion, turning, metanoia',
 'subject:faith':'belief, believe, trust','subject:righteousness':'justify, justified','subject:atonement':'sacrifice, propitiation, Day of Atonement, the cross',
 'subject:redemption':'ransom, redeemer, kinsman redeemer','subject:salvation':'saved, deliverance, rescue','subject:resurrection':'Easter, risen, raised from the dead',
 'subject:creation':'creator, new creation','subject:covenant':'promise, testament','subject:law':'Torah, commandments, Ten Commandments',
 'subject:kingdom':'reign of God, kingdom of heaven','subject:messiah':'Christ, anointed one, Son of David','subject:temple':'tabernacle, presence of God, shekinah',
 'subject:word':'Logos, Scripture','subject:spirit':'Holy Ghost, Pentecost','subject:prayer':'intercession, praying, Lord’s Prayer',
 'subject:worship':'praise, adoration','subject:church':'ekklesia, body of Christ, assembly','subject:peace':'shalom',
 'subject:hope':'waiting on God','subject:suffering':'lament, trials, pain, grief, evil'};
function jumpResults(q){const raw=q;if(q.trim().length<2)return [];const words=searchFold(q).split(' ').filter(Boolean),f=words.join(' ');if(!f)return [];
 // Every typed word must appear, in any order: anywhere in the entry's own text, or as the start of a word in its other names.
 const has=(...xs)=>searchMatch(q,...xs),
  aka=(kind,id)=>jumpAka[kind+':'+id]||'',hit=(kind,id,...xs)=>has(...xs)||searchMatchStart(q,aka(kind,id)),
  one=n=>{n=searchFold(n);const m=n.replace(/^the /,''),t=' '+n;return n===f||m===f?0:n.startsWith(f)||m.startsWith(f)?1:words.every(w=>t.includes(' '+w))?2:3},
  rank=(n,a='')=>Math.min(one(n),...a.split(',').filter(Boolean).map(one));
 const group=(name,xs,n)=>[name,xs.map(x=>({...x,r:rank(x.name,aka(x.kind,x.id))})).sort((a,b)=>a.r-b.r).slice(0,n)];
 const refHits=chaptersIn(raw).slice(0,3),titleHits=ntChapterIds.filter(id=>!refHits.includes(id)&&ntStudy[id]&&has(ntStudy[id].t)).slice(0,4);
 // A typed verse (John 3:16) leads with its text, once the book's file has loaded.
 const ref=stBibleRef(raw),vid=ref&&ref[2]&&ntChapterIds.includes(ref[0]+'-'+ref[1])?ref[0]+'-'+ref[1]:'',verseHit=[];
 if(vid){const t=bibleText[ref[0]]?.[ref[1]-1]?.[ref[2]-1];if(t===undefined&&!bibleText[ref[0]])loadBible(ref[0]).then(()=>{if(jumpInput&&jumpInput.value===raw&&!jumpBox().hidden)drawJump()}).catch(()=>{});
  if(t!==''&&!(bibleText[ref[0]]&&t===undefined))verseHit.push({kind:'verse',id:vid,v:ref[2],name:bibleRef(ref[0],ref[1],ref[2]),sub:t?(t.length>140?t.slice(0,140).replace(/\s+\S*$/,'')+'…':t):'Berean Standard Bible',r:-2})}
 // A typed reference (Acts 16) leads; otherwise groups follow their best match, keeping this order on ties.
 return [['Verse',verseHit],['Chapters',[...refHits,...titleHits].map(id=>({kind:'chapter',id,name:chapterName(id),sub:ntStudy[id]?.t||(otBookIds.has(chapterParts(id).book.id)?'Old Testament':'New Testament'),r:refHits.includes(id)?-1:rank(ntStudy[id].t)}))],group('People',people.filter(p=>has(p.name,p.role)).map(p=>({kind:'person',id:p.id,name:p.name,sub:p.role})),5),
  group('Events',events.filter(e=>has(e.name,e.refs||'')).map(e=>({kind:'event',id:e.id,name:e.name,sub:e.date})),5),
  group('Places',Object.entries(places).filter(([,v])=>has(v[0])).map(([k,v])=>({kind:'place',id:k,name:v[0],sub:v[3]})),4),
  group('Topics',TOPICS.filter(t=>hit('subject',t.id,t.name,t.line)).map(t=>({kind:'subject',id:t.id,name:t.name,sub:t.line})),3),
  group('Theology',theoTopics.filter(t=>hit('topic',t.id,t.name,t.question,...t.views.map(v=>v.name))).map(t=>({kind:'topic',id:t.id,name:t.name,sub:t.question})),4),
  group('Maps',atlasMaps.filter(m=>has(m.t,m.refs)).map(m=>({kind:'map',id:m.id,name:m.t,sub:m.period.name})),4)].filter(([,xs])=>xs.length).map(g=>[...g,Math.min(...g[1].map(x=>x.r))]).sort((a,b)=>a[2]-b[2]).map(([g,xs])=>[g,xs])}
const jumpWhere={verse:'Read',person:'People',event:'Timeline',place:'Map',map:'Map library',chapter:'Bible',subject:'Topics',topic:'Theology'};
function drawJump(){const s=jumpInput,box=jumpBox(),q=s.value,groups=jumpResults(q);jumpHits=groups.flatMap(([,xs])=>xs);jumpIndex=Math.min(jumpIndex,Math.max(0,jumpHits.length-1));let i=0;
 box.innerHTML=q.trim().length<2?'<p class="jump-hint">Type a verse, name, place, event, or topic, such as “John 3:16”, “Moses”, or “grace”.</p>':groups.map(([g,xs])=>`<div class="jump-group" role="group" aria-label="${g}"><b>${g}</b>${xs.map(x=>{const n=i++;return `<button role="option" id="${box.id}-${n}" class="${n===jumpIndex?'focused':''}${x.kind==='verse'?' jump-verse':''}" aria-selected="${n===jumpIndex}" data-jump-to="${n}"><span>${esc(x.name)}<small>${esc(x.sub)}</small></span><em>${jumpWhere[x.kind]}</em></button>`}).join('')}</div>`).join('')||'<p class="jump-hint">Nothing found. Try another spelling or a Bible reference.</p>';
 box.hidden=false;s.setAttribute('aria-expanded','true');if(jumpHits.length)s.setAttribute('aria-activedescendant',box.id+'-'+jumpIndex);else s.removeAttribute('aria-activedescendant');
 box.querySelectorAll('[data-jump-to]').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>jumpTo(jumpHits[+b.dataset.jumpTo])})}
function closeJump(clear){if(!jumpInput)return;const box=jumpBox();if(box)box.hidden=true;jumpInput.setAttribute('aria-expanded','false');document.body.classList.remove('searching');if(clear){jumpInput.value='';jumpIndex=0}}
function jumpTo(x){if(!x)return;closeJump(true);jumpInput.blur();playActive=false;paneOpen=true;
 if(x.kind==='verse'){listFilter.study='';bibleVerse=[x.id,x.v];linkState({view:'study',chapter:x.id,place:'',mapEvent:''})}
 if(x.kind==='person'){listFilter.people='';linkState({view:'people',person:x.id,place:'',mapEvent:''})}
 if(x.kind==='event'){listFilter.timeline='';if(evidenceKind(events.find(e=>e.id===x.id))!==evidenceFilter)evidenceFilter='all';linkState({view:'timeline',event:x.id,place:'',mapEvent:''})}
 if(x.kind==='place'){state.atlasMap='';fitPoints([x.id]);linkState({view:'atlas',place:x.id,mapEvent:''})}
 if(x.kind==='map')openAtlasMap(x.id);if(x.kind==='chapter'){listFilter.study='';linkState({view:'study',chapter:x.id})}if(x.kind==='subject'){listFilter.topics='';linkState({view:'topics',subject:x.id})}if(x.kind==='topic'){listFilter.theology='';linkState({view:'theology',topic:x.id})}}
// A quiet box (the home page's) stays closed while it is empty; its suggestions sit under it instead.
function bindJumpInput(s){const draw=()=>{jumpInput=s;if(s.dataset.quiet&&!s.value.trim())closeJump();else drawJump()};s.onfocus=()=>{if(jumpInput&&jumpInput!==s)closeJump();draw()};s.oninput=()=>{jumpIndex=0;draw()};s.onblur=()=>setTimeout(()=>{if(document.activeElement!==s&&jumpInput===s)closeJump()},120);
 s.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!jumpHits.length)return;jumpIndex=(jumpIndex+(e.key==='ArrowDown'?1:-1)+jumpHits.length)%jumpHits.length;drawJump();document.getElementById(jumpBox().id+'-'+jumpIndex)?.scrollIntoView({block:'nearest'})}if(e.key==='Enter'){e.preventDefault();jumpTo(jumpHits[jumpIndex])}if(e.key==='Escape'){closeJump(true);s.blur()}}}
function initJump(){const s=$('#search');jumpInput=s;bindJumpInput(s);
 $('#search-open').onclick=()=>{document.body.classList.add('searching');s.focus()};
 // On the home page the shortcuts go to its own search box.
 document.addEventListener('keydown',e=>{const t=document.activeElement,typing=t&&['INPUT','SELECT','TEXTAREA'].includes(t.tagName);if(document.querySelector('dialog[open]'))return;if(e.key==='Escape'&&jumpInput&&!jumpBox().hidden){closeJump(true);jumpInput.blur();return}if((e.key==='/'&&!typing)||(e.key==='k'&&(e.metaKey||e.ctrlKey))){e.preventDefault();const home=$('#home-search');if(home){home.focus();home.select();return}document.body.classList.add('searching');s.focus();s.select()}})}

// Closes the map's explore dropdown on Escape or a click elsewhere.
function closeExplore(){if(!exploreMode)return;exploreMode='';$('.explore-panel')?.classList.remove('open');document.querySelectorAll('[data-explore]').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-expanded','false')})}
document.addEventListener('pointerdown',e=>{if(state.view==='atlas'&&exploreMode&&!e.target.closest('.explore-panel,[data-explore]'))closeExplore()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&state.view==='atlas'&&exploreMode&&!document.querySelector('dialog[open]'))closeExplore()});

/* Chapter study, Genesis to Revelation: books and chapters beside a chapter study pane. */
// Display names for the book groups in the Study list; the section ids stay as they are elsewhere.
const sectionLabels={'Law':'The Law','Historical books':'History','Poetry & wisdom':'Poetry & Wisdom','Major prophets':'Major Prophets','Minor prophets':'Minor Prophets','Gospels':'The Gospels','History':'The Early Church','Paul’s letters':'Paul’s Letters','General letters':'General Letters','Prophecy':'Prophecy'};
const visibleChapters=()=>{const q=listFilter.study.trim();if(!q)return [];const ref=chaptersIn(q);return [...new Set([...ref,...ntChapterIds.filter(id=>hasText(q,chapterName(id),ntStudy[id]?.t||'',ntStudy[id]?.s||''))])].slice(0,60)};
const chapterRow=id=>`<button class="index-row chapter-line ${id===state.chapter?'active':''}" data-chapter="${id}"><span class="row-main"><strong>${chapterName(id)}</strong><small>${esc(ntStudy[id]?.t||'Study notes coming')}</small></span></button>`;
function studyParts(){const q=listFilter.study.trim(),cur=chapterParts(state.chapter);
 if(q){const ids=visibleChapters();return {count:`${ids.length} matching chapters`,rail:'',list:ids.length?`<section class="index-group">${ids.map(chapterRow).join('')}</section>`:'<p class="empty">No chapters match. Try a theme (“prodigal”), a person, or a reference (“Psalm 23”, “Romans 8”).</p>'}}
 const books=s=>ntBooks.filter(b=>b.section===s),range=s=>{const bs=books(s);return bs.length>1?`${bs[0].name} – ${bs.at(-1).name}`:bs[0].name};
 const head=s=>`<h3 class="index-era book-era"><span>${esc(sectionLabels[s]||s)}</span><small>${range(s)}</small></h3>`;
 const testament=(name,ss)=>`<div class="testament-head"><span>${name}</span><small>${ss.reduce((n,s)=>n+books(s).length,0)} books</small></div>`;
 return {count:`${ntChapterIds.length} chapters`,rail:ntSections.map(s=>`<button data-jump="${slug(s)}">${esc(sectionLabels[s]||s)}</button>`).join(''),
  list:ntSections.map((s,i)=>`${i===0?testament('Old Testament',ntSections.slice(0,5)):i===5?testament('New Testament',ntSections.slice(5)):''}<section class="index-group" id="era-${slug(s)}">${head(s)}${books(s).map(b=>{const open=b===cur.book;
   return `<button class="index-row book-line ${open?'active':''}" data-chapter="${open?state.chapter:b.id+'-1'}" ${open?'aria-current="true"':''}><span class="row-main"><strong>${b.name}</strong></span><small class="book-count">${b.chapters}</small></button>${open&&b.chapters>1?`<div class="chapter-grid" role="group" aria-label="${b.name} chapters">${Array.from({length:b.chapters},(_,i)=>{const id=b.id+'-'+(i+1);return `<button data-chapter="${id}" class="${id===state.chapter?'active':''}" title="${esc(ntStudy[id]?.t||'')}">${i+1}</button>`}).join('')}</div>`:''}`}).join('')}</section>`).join('')}}

// People, places, and topics sit just under the summary, so the chapter's cast is in view before the outline.
function chapterGlance(id,L,pl){const ts=chapterTopics(id),row=(label,html)=>`<div class="glance-row"><span class="glance-label">${label}</span><div class="glance-items">${html}</div></div>`;
 const rows=[L.people.size?row('People',`<div class="person-chips">${[...L.people].map(personChip).join('')}</div>`):'',pl.length?row('Places',`<div class="place-list">${pl.map(k=>`<button data-place="${k}">${places[k][0]}</button>`).join('')}</div>`):'',ts.length?row('Topics',`<div class="place-list topic-list">${ts.map(t=>`<button data-subject="${t.id}">${esc(t.name)}</button>`).join('')}</div>`):''].join('');
 return rows?`<section class="chapter-glance" aria-label="In this chapter">${rows}</section>`:''}
/* The reader: a whole book in one scroll, chapter after chapter, under a toolbar that spans the Study tab. The toolbar
   shows or hides the book list (Contents), steps between chapters, and goes back to the previous page (<). What the chapter holds (notes, people, places,
   events, maps) opens beside the text from Layout (companion.js).
   Formatting turns parts of the text on and off (headings, connections, translators' notes, the parallel-passage
   lines), lays the text out continuously as printed or with each verse on its own line, shows Testament connections as
   marks in the text or in a margin column, and sets the text size.
   A chapter's study notes open beside the text from Layout (companion.js). "Link panels" in Formatting makes those panels
   follow the verse at the top of the text as it scrolls; unlinked, they stay on what they show. All of these choices are remembered. */
const READER_FORMAT=[['par','Parallel passages'],['xr','Testament connections'],['fn','Translators’ notes']];
const readerPrefs=(()=>{let x={};try{x=JSON.parse(localStorage.getItem('st-reader')||'{}')}catch{}
 return {link:x.link!==false,toc:x.toc!==false,hide:new Set(x.hide||[]),size:+x.size||0,lines:!!x.lines,margin:!!x.margin,cols:x.cols,cw:Array.isArray(x.cw)?x.cw:null,cf:+x.cf>0&&+x.cf<1?+x.cf:0,rw:Array.isArray(x.rw)?x.rw:[],sh:+x.sh||0}})();
const readerSave=()=>{try{localStorage.setItem('st-reader',JSON.stringify({link:readerPrefs.link,toc:readerPrefs.toc,hide:[...readerPrefs.hide],size:readerPrefs.size,lines:readerPrefs.lines,margin:readerPrefs.margin,cols:readerPrefs.cols.map(c=>c.map(p=>p.r)),cw:readerPrefs.cw,cf:readerPrefs.cf,rw:readerPrefs.rw,sh:readerPrefs.sh}))}catch{}};
const readerClass=()=>READER_FORMAT.filter(([k])=>readerPrefs.hide.has(k)).map(([k])=>' no-'+k).join('')+(readerPrefs.lines?' lines':'')+(readerPrefs.margin?' xr-margin':'');
// The reader's default text size: 15 on a phone (pages.css), 17 elsewhere.
const rdBase=()=>matchMedia('(max-width:700px)').matches?15:17;
const readerStyle=()=>readerPrefs.size?` style="--rd-size:${readerPrefs.size}px"`:'';
function chapterInfo(id){const L=chapterLinks(id);return {ch:ntStudy[id],L,people:[...L.people].filter(k=>people.some(p=>p.id===k)),pl:[...L.places].filter(k=>places[k]),ts:chapterTopics(id),
 ev:events.filter(e=>L.events.has(e.id)),maps:atlasMaps.filter(m=>L.maps.has(m.id)),walks:[...L.walks].filter(k=>stories[k])}}
const readerOutline=(id,ch)=>{const {book:b,c}=chapterParts(id);return `<ol class="outline">${ch.o.map(([r,h])=>`<li><a href="${bible(`${b.name} ${c}:${r}`)}" data-verse-jump="${parseInt(r)}" data-verse-ch="${id}"><small>${c}:${r}</small>${h}</a></li>`).join('')}</ol>`};
// What a chapter links to, for the study panels: [key, label, count, body].
function readerTabs(id){const x=chapterInfo(id),ch=x.ch;return [
 ['summary','Summary',ch?1:0,()=>`<p class="lede">${ch.s}</p>${ch.q?`<p class="question">${ch.q}</p>`:''}`],
 ['people','People',x.people.length,()=>`<div class="person-chips">${x.people.map(personChip).join('')}</div>`],
 ['places','Places',x.pl.length,()=>`<div class="place-list">${x.pl.map(k=>`<button data-place="${k}">${places[k][0]}</button>`).join('')}</div>`],
 ['topics','Topics',x.ts.length,()=>`<div class="place-list topic-list">${x.ts.map(t=>`<button data-subject="${t.id}">${esc(t.name)}</button>`).join('')}</div>`],
 ['outline','Outline',ch?ch.o.length:0,()=>readerOutline(id,ch)],
 ['events','Events',x.ev.length,()=>`<ol class="mini-events">${x.ev.map(e=>`<li><button data-event="${e.id}"><small>${e.date}</small>${e.name}</button></li>`).join('')}</ol>`],
 ['maps','Maps',x.maps.length+x.walks.length,()=>`${x.maps.length?`<div class="map-links">${x.maps.map(m=>`<button data-atlas-map="${m.id}"><span>${esc(m.t)}</span><small>${esc(m.period.name)}</small></button>`).join('')}</div>`:''}${x.walks.length?`<div class="walk-links">${x.walks.map(k=>`<button data-start-walk="${k}">▶ ${esc(stories[k].name)}</button>`).join('')}</div>`:''}`]]}
function readerBar(id){const tools=$('#st-tools');if(!tools)return;const ch=ntStudy[id],{book:b,c}=chapterParts(id);
 tools.querySelector('.st-ref b').textContent=readerVerse?.[0]===id?bibleRef(b.id,c,readerVerse[1]):chapterName(id);
 const i=ntChapterIds.indexOf(id);tools.querySelector('[data-st-step="-1"]').disabled=i<=0;tools.querySelector('[data-st-step="1"]').disabled=i>=ntChapterIds.length-1;
 const now=$('#rd-bar .rd-now');if(now)now.innerHTML=`<span>${esc(b.name)}</span>${b.chapters>1?`<i>›</i><span>${b.id==='psalms'?'Psalm':'Chapter'} ${c}</span>`:''}${ch?`<em>${esc(ch.t)}</em>`:''}`;
 if(readerPrefs.link||cmpFresh)cmpChapter(id)}
function readerFormatMenu(){return `<label class="rd-link"><input type="checkbox" id="rd-link" ${readerPrefs.link?'checked':''}><span>Link panels<small>Panels follow the verse at the top of the text</small></span></label>
 ${READER_FORMAT.map(([k,l])=>`<label><input type="checkbox" data-rd-fmt="${k}" ${readerPrefs.hide.has(k)?'':'checked'}>${l}</label>`).join('')}
 <div class="st-size rd-flow"><span>Verses</span><button data-rd-lines="0" aria-pressed="${!readerPrefs.lines}">Continuous</button><button data-rd-lines="1" aria-pressed="${readerPrefs.lines}">Line by line</button></div>
 <div class="st-size rd-flow"><span>Connections</span><button data-rd-margin="0" aria-pressed="${!readerPrefs.margin}">In text</button><button data-rd-margin="1" aria-pressed="${readerPrefs.margin}">In margin</button></div>
 <div class="st-size"><span>Text size</span><button data-rd-size="-1" aria-label="Smaller text">A−</button><button data-rd-size="0" aria-label="Default text size">${readerPrefs.size||rdBase()}</button><button data-rd-size="1" aria-label="Larger text">A+</button></div>`}
function studyTools(){return `<div class="st-tools ${readerPrefs.toc?'':'toc-off'}" id="st-tools"><div class="st-row">
 <button class="st-btn" data-st-toc aria-pressed="${readerPrefs.toc}"><span class="st-ico" aria-hidden="true">☰</span><span class="st-label">Contents</span></button>
 <div class="st-ref"><button data-st-step="-1" aria-label="Previous chapter">‹</button><b></b><button data-st-step="1" aria-label="Next chapter">›</button></div>
 <span class="st-sep"></span><button class="st-btn st-back" data-st-back title="Back" aria-label="Back" ${history.length>1?'':'disabled'}><span class="st-ico" aria-hidden="true">&lt;</span></button></div>
 <div class="st-menu"><button class="st-btn st-fmt" data-st-format aria-expanded="false"><span class="st-ico" aria-hidden="true">Aa</span><span class="st-label">Formatting</span><i aria-hidden="true"></i></button>
 <div class="st-format" hidden>${readerFormatMenu()}</div></div>${cmpTools()}</div>`}
function readerChapter(id){const {book:b,c}=chapterParts(id),ch=ntStudy[id];
 return `<section class="rd-ch" id="ch-${id}" data-rd="${id}"><div class="rd-head"><h3 class="rd-title">${b.chapters>1?`<small>${b.id==='psalms'?'Psalm':'Chapter'}</small>${c}`:esc(b.name)}</h3>${ch?`<p class="rd-sub">${esc(ch.t)}</p>`:''}</div>
 <div class="bible" data-bible="${id}">${bibleChapter(id)}</div></section>`}
function bookReader(b){const ids=Array.from({length:b.chapters},(_,i)=>b.id+'-'+(i+1)),books=ntBooks.map(x=>({id:x.id+'-1',name:x.name}));
 const strip=b.chapters>1?`<div class="chapter-strip" role="group" aria-label="${b.name} chapters">${ids.map((id,i)=>`<button data-chapter="${id}" class="${id===state.chapter?'active':''}">${i+1}</button>`).join('')}</div>`:'';
 return `<details class="book-about"><summary class="pane-hero" title="About ${b.name}"><div><div class="kicker">${esc(b.section)}${b.chapters>1?` · ${b.chapters} chapters`:''}</div><h2>${b.name}<span class="book-caret" aria-hidden="true"></span></h2></div></summary><dl class="book-facts">${[['Written by',b.who],['When',b.when],['Where',b.where]].filter(r=>r[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><p>${b.intro}</p>${bibleKey(b.id)}</details>${strip}
 <div class="reader${readerClass()}"${readerStyle()}><div class="rd-bar" id="rd-bar"><div class="rd-now"></div></div>
 ${bibleBookSlot(b.id,()=>ids.map(readerChapter).join(''))}</div>
 ${bibleFoot(b.id)}
 <div class="pane-actions"><button class="ghost-button" data-share>Copy link</button></div>${pager(books,b.id+'-1','chapter','book')}`}

// After each render: draw the bar, follow the scroll, and bring the chosen chapter to the top unless the reader is staying put.
// A chapter becomes current once its heading passes just under the bar. Open drop-downs hang over the text and do not count.
const readerLine=()=>($('#rd-bar')?.getBoundingClientRect().bottom||$('#reading-pane').getBoundingClientRect().top)+30;
function readerGo(id){const pane=$('#reading-pane'),sec=document.getElementById('ch-'+id);if(!pane||!sec)return;
 if(chapterParts(id).c===1){pane.scrollTop=0;return}
 pane.scrollTop+=sec.getBoundingClientRect().top-pane.getBoundingClientRect().top-$('#rd-bar').offsetHeight-4}
// The verse at the top of the text: the last verse number at or above the line, else the chapter's first verse.
let readerVerse=null; // [chapter id, verse]
function readerTopVerse(sec,line){let v=1;for(const n of sec.querySelectorAll('.bible-text .vn')){if(n.getBoundingClientRect().top<=line)v=+n.id.slice(n.id.lastIndexOf('-')+1);else break}return v}
function readerSpy(){const secs=document.querySelectorAll('.rd-ch');if(!secs.length)return;const line=readerLine();let cur=secs[0];
 for(const s of secs){if(s.getBoundingClientRect().top<=line)cur=s;else break}
 const id=cur.dataset.rd,v=readerTopVerse(cur,line),moved=id!==state.chapter,verseMoved=moved||readerVerse?.[0]!==id||readerVerse[1]!==v;
 readerVerse=[id,v];
 if(moved){state.chapter=id;shown.sel=id;history.replaceState(history.state,'','#'+stateHash());
  document.querySelectorAll('.chapter-grid button,.chapter-strip button').forEach(x=>x.classList.toggle('active',x.dataset.chapter===id));
  const bl=$('.book-line.active');if(bl)bl.dataset.chapter=id}
 if(moved)readerBar(id);else if(verseMoved){const {book:b,c}=chapterParts(id),r=$('#st-tools .st-ref b');if(r)r.textContent=bibleRef(b.id,c,v)}
 if(verseMoved&&readerPrefs.link)cmpVerse(id,v)}
function readerSettle(keep){const pane=$('#reading-pane');if(!pane||!$('.reader'))return;readerVerse=null;readerBar(state.chapter);
 if(!keep)readerGo(state.chapter);let raf=0;pane.onscroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(readerSpy)};requestAnimationFrame(readerSpy)}
// Keeps the chapter in view where it was while the text above it changes size.
function readerKeepPlace(change){const pane=$('#reading-pane'),sec=document.getElementById('ch-'+state.chapter),before=sec?.getBoundingClientRect().top;change();if(sec)pane.scrollTop+=sec.getBoundingClientRect().top-before}
function readerToc(on){readerPrefs.toc=on;readerSave();$('.study-layout')?.classList.toggle('toc-off',!on);const t=$('#st-tools');t.classList.toggle('toc-off',!on);t.querySelector('[data-st-toc]').setAttribute('aria-pressed',on)}
const readerMenu=open=>{const m=$('.st-format'),b=$('[data-st-format]');if(!m)return;m.hidden=!open;b.setAttribute('aria-expanded',open)};
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('[data-st-format]'))return readerMenu($('.st-format').hidden);
 if(!t.closest('.st-format'))readerMenu(false);
 // On a phone the book list and the reader share the screen, so Contents switches between them.
 if(t.closest('[data-st-toc]')){if(matchMedia('(max-width:700px)').matches){paneOpen=!paneOpen;$('.index-layout').classList.toggle('show-detail',paneOpen);return}return readerToc(!readerPrefs.toc)}
 if(t.closest('[data-st-back]'))return history.back();
 const step=t.closest('[data-st-step]');if(step){const id=ntChapterIds[ntChapterIds.indexOf(state.chapter)+ +step.dataset.stStep];if(id){paneOpen=true;linkState({chapter:id,place:'',mapEvent:''})}return}
 const size=t.closest('[data-rd-size]');if(size){const d=+size.dataset.rdSize,cur=readerPrefs.size||rdBase();readerPrefs.size=d?Math.max(13,Math.min(25,cur+d*2)):0;if(readerPrefs.size===rdBase())readerPrefs.size=0;readerSave();
  size.parentNode.querySelector('[data-rd-size="0"]').textContent=readerPrefs.size||rdBase();return readerKeepPlace(()=>{const r=$('.reader');r.style.removeProperty('--rd-size');if(readerPrefs.size)r.style.setProperty('--rd-size',readerPrefs.size+'px');else if(!r.getAttribute('style'))r.removeAttribute('style')})}
 const mg=t.closest('[data-rd-margin]');if(mg){readerPrefs.margin=mg.dataset.rdMargin==='1';readerSave();
  mg.parentNode.querySelectorAll('[data-rd-margin]').forEach(b=>b.setAttribute('aria-pressed',b===mg));return readerKeepPlace(()=>$('.reader').classList.toggle('xr-margin',readerPrefs.margin))}
 const lines=t.closest('[data-rd-lines]');if(lines){readerPrefs.lines=lines.dataset.rdLines==='1';readerSave();
  lines.parentNode.querySelectorAll('[data-rd-lines]').forEach(b=>b.setAttribute('aria-pressed',b===lines));return readerKeepPlace(()=>$('.reader').classList.toggle('lines',readerPrefs.lines))}
});
document.addEventListener('change',e=>{const f=e.target.dataset?.rdFmt;
 // Relinking brings the panels to the chapter and verse in view.
 if(e.target.id==='rd-link'){readerPrefs.link=e.target.checked;readerSave();if(readerPrefs.link){cmpChapter(state.chapter);if(readerVerse)cmpVerse(...readerVerse)}return}
 if(f){e.target.checked?readerPrefs.hide.delete(f):readerPrefs.hide.add(f);readerSave();readerKeepPlace(()=>$('.reader').className='reader'+readerClass())}});
addEventListener('keydown',e=>{if(e.key==='Escape')readerMenu(false)});
function studyPage(){return studyTools()+indexPage({title:'Chapter study',placeholder:'Find a chapter, theme, or reference',back:'All books',cls:`study-layout${readerPrefs.toc?'':' toc-off'}${cmpClass()}`,...studyParts(),detail:bookReader(chapterParts(state.chapter).book),aside:cmpAside()}).replace('<p class="pane-foot">Summaries are editorial paraphrases.','<p class="pane-foot">Chapter summaries are original study aids, not Scripture. Study notes are adapted from Tyndale Open Study Notes (Tyndale House Publishers, CC BY-SA 4.0). Scripture text is the Berean Standard Bible (public domain).')}

/* Walkthroughs: step through a journey or a sequence of events on the map. */
routes.forEach(r=>{if(!stories[r.id])stories[r.id]={name:r.name,route:r.id}});
const walksFor=id=>[...(id==='jesus'?['gospels','finalweek']:[]),...routes.filter(r=>r.owner===id).map(r=>r.id),...(id==='paul'||id==='peter'?['acts']:[]),...(id==='john'?['seven']:[])].filter(k=>stories[k]);
const walkLinks=id=>{const ws=walksFor(id);return ws.length?`<h3>Walk through on the map</h3><div class="walk-links">${ws.map(k=>`<button data-start-walk="${k}"><span>▶ ${esc(stories[k].name)}</span><small>${currentStepsFor(k).length} stops${stories[k].route?' · '+esc(routes.find(r=>r.id===k).refs):''}</small></button>`).join('')}</div>`:''};
const currentStepsFor=k=>{const s=stories[k];return s.route?routes.find(r=>r.id===s.route).stops:s.ids.filter(id=>events.some(e=>e.id===id))};
let walkStopsOpen=false;
function walkPanel(){const s=stories[state.story],steps=currentSteps(),i=playIndex;return `<section class="walk" aria-label="Walkthrough"><div class="walk-head"><div><small>Walkthrough · stop ${i+1} of ${steps.length}</small><strong>${esc(s.name)}</strong></div><button class="walk-close" data-walk-end aria-label="End walkthrough">×</button></div>
 <div class="walk-nav"><button data-walk-step="${i-1}" ${i?'':'disabled'} aria-label="Previous stop">‹ Previous</button><button data-walk-play aria-label="${playTimer?'Pause':'Play'} walkthrough">${playTimer?'❚❚ Pause':'▶ Play'}</button><button data-walk-step="${i+1}" class="primary" ${i<steps.length-1?'':'disabled'} aria-label="Next stop">Next ›</button></div>
 <details class="walk-stops" ${walkStopsOpen?'open':''}><summary>All ${steps.length} stops <kbd>←</kbd><kbd>→</kbd></summary><ol>${steps.map((x,n)=>`<li><button data-walk-step="${n}" class="${n===i?'active':''}" ${n===i?'aria-current="step"':''}>${esc(x.name)}</button></li>`).join('')}</ol></details></section>`}
function goStep(n){const steps=currentSteps();if(n<0||n>=steps.length)return;stopPlayback();playIndex=n;applyStep()}
function startWalk(k){if(state.view!=='atlas')history.pushState(null,'',location.hash);paneOpen=false;state.view='atlas';walkStopsOpen=false;startSequence(k)}
function bindWalk(){document.querySelectorAll('[data-start-walk]').forEach(b=>b.onclick=()=>startWalk(b.dataset.startWalk));document.querySelectorAll('[data-walk-step]').forEach(b=>b.onclick=()=>goStep(+b.dataset.walkStep));
 document.querySelectorAll('[data-walk-end]').forEach(b=>b.onclick=()=>{stopPlayback();guided=false;playActive=false;linkState({place:'',mapEvent:''})});
 document.querySelectorAll('[data-walk-play]').forEach(b=>b.onclick=()=>{if(playTimer){stopPlayback();render();return}if(playIndex>=currentSteps().length-1)playIndex=0;playTimer=setInterval(()=>{if(playIndex>=currentSteps().length-1){stopPlayback();render();return}playIndex++;applyStep()},5000);applyStep()});
 const d=$('.walk-stops');if(d)d.ontoggle=()=>walkStopsOpen=d.open}
document.addEventListener('keydown',e=>{if(state.view!=='atlas'||!guided||!playActive||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return;const t=document.activeElement;if(t&&['INPUT','SELECT','TEXTAREA'].includes(t.tagName))return;if(e.key==='ArrowRight'){e.preventDefault();goStep(playIndex+1)}if(e.key==='ArrowLeft'){e.preventDefault();goStep(playIndex-1)}});

// Walkthrough position travels in the link so a stop can be shared or reloaded.
function walkHash(){state.walk=guided&&playActive?state.story:'';state.step=state.walk?String(playIndex):''}
