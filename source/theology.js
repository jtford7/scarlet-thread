/* Theology: a grid of topics (rows) against traditions (columns). Each cell names the view a tradition holds, colored per view so
   agreement shows at a glance; picking up to two traditions narrows the grid to a head-to-head. A cell opens its topic at that view.
   [[term]] markup opens glossary pop-ups. "Compare views" under a topic opens its views side by side in the grid.
   My positions: readers mark the view they hold on each topic, then see the traditions nearest them and the theologians who agree
   or differ (by the views that name them as representative voices). */
const theoRefPages=[['mine','My positions','Mark your own views and see who agrees'],['glossary','Glossary','Technical terms used across the topics'],['sources','Primary sources','Creeds, confessions, and fathers quoted here']];
/* Each reader's positions, kept like notes: in this browser under 'local', and in their account once signed in (account.js
   syncs them). Topic id → {v: view id ('' once cleared, so the clearing syncs too), u: when}. A paid feature once the
   paywall is on (canUse 'positions'). */
const posStore={user:'local',map:null,onsave:null,status:'Saved in this browser.',
 key(){return 'st-positions:'+this.user},
 all(){if(!this.map)try{this.map=JSON.parse(localStorage.getItem(this.key())||'{}')}catch{this.map={}}return this.map},
 get(t){return this.all()[t]?.v||''},
 set(t,v){this.all()[t]={v,u:Date.now()};this.save()},
 save(){try{localStorage.setItem(this.key(),JSON.stringify(this.map))}catch{}this.onsave?.()}};
const posAllowed=()=>typeof stAccount==='undefined'||stAccount.canUse('positions');
const posMarked=()=>theoTopics.filter(t=>t.views.some(v=>v.id===posStore.get(t.id)));
const mineBtn=(t,v)=>{if(!posAllowed())return '';const on=posStore.get(t.id)===v.id;return `<button class="theo-mine" data-mine="${t.id}:${v.id}" aria-pressed="${on}">${on?'✓ My view':'Mark as my view'}</button>`};
const theoOpen=new Set();
const theoTopic=id=>theoTopics.find(t=>t.id===id);
const tradName=k=>theoTraditions.find(t=>t[0]===k)?.[1]||'';
const theoIds=()=>[...theoTopics.map(t=>t.id),...theoRefPages.map(r=>r[0])];
const termLabel=k=>k.replace('-energies','–energies').replace(/-/g,' ');
const gl=s=>esc(s).replace(/\[\[([a-z-]+)(?:\|([^\]]+))?\]\]/g,(_,k,l)=>`<button class="term" data-term="${k}">${l||termLabel(k)}</button>`);
const plain=s=>s.replace(/\[\[[a-z-]+\|([^\]]+)\]\]/g,'$1').replace(/\[\[([a-z-]+)\]\]/g,(_,k)=>termLabel(k));
const heldBy=(t,v)=>theoTraditions.filter(([k])=>t.lens[k]?.[0].includes(v.id)).map(([k])=>k);
const theoPair=()=>state.pair?state.pair.split(','):[];
const tradChips=ks=>ks.length?`<span class="trad-chips">${ks.map(k=>`<span class="trad-chip ${theoPair().includes(k)?'on':''}">${esc(tradName(k))}</span>`).join('')}</span>`:'<span class="trad-none">Not a tradition’s official position</span>';
// A view's short grid label: theoTags, else its name without a trailing "(Tradition)".
const viewTag=(t,v)=>theoTags[t.id+'.'+v.id]||v.name.replace(/\s*\([^)]*\)$/,'');
const viewChip=(t,id)=>{const i=t.views.findIndex(v=>v.id===id);return `<button class="tv-chip tv${i}" data-topic="${t.id}" data-focus="${id}" title="${esc(t.views[i].name)}">${esc(viewTag(t,t.views[i]))}</button>`};
const stance=(t,k,none='None of these')=>t.lens[k][0].map(id=>viewChip(t,id)).join('')||`<span class="trad-none">${none}</span>`;
let theoFocus='',theoGridY=0;

// A topic's views side by side, one column each, opened under its row in the grid.
function sideBySide(t){const mine=posStore.get(t.id),V=t.views,c=(v,i)=>`tv${i}${v.id===mine?' mine':''}`;
 const row=(label,f)=>`<div role="row" class="ts-row"><div role="rowheader" class="ts-label">${label}</div>${V.map((v,i)=>`<div role="cell" class="ts-cell ${c(v,i)}">${f(v)}</div>`).join('')}</div>`;
 return `<div class="theo-side"><div class="theo-side-scroll"><div class="ts-table" role="table" aria-label="${esc(t.name)}: the views side by side" style="--n:${V.length}">
 <div role="row" class="ts-row"><div role="columnheader" class="ts-label ts-corner">${V.length} views</div>${V.map((v,i)=>`<div role="columnheader" class="ts-head ${c(v,i)}"><button class="ts-name" data-topic="${t.id}" data-focus="${v.id}">${esc(v.name)}</button><small>${esc(v.short)}</small>${tradChips(heldBy(t,v))}${mineBtn(t,v)}</div>`).join('')}</div>
 ${row('In brief',v=>gl(v.summary))}${t.rows.map((r,j)=>row(esc(r),v=>esc(v.cells[j]))).join('')}${row('Strongest case',v=>gl(v.case))}${row('Main objection',v=>gl(v.objection))}
 ${row('Key texts',v=>`<span class="refs">${refs(v.texts)}</span>`)}${row('Voices',v=>voiceLinks(v.voices))}</div></div>
 <div class="ts-foot"><button class="small-button" data-topic="${t.id}">Read ${esc(t.name)} in full ›</button></div></div>`}

function theoGrid(){const P=theoPair(),cols=P.length?theoTraditions.filter(([k])=>P.includes(k)):theoTraditions,q=listFilter.theology;
 const agree=t=>P.length===2&&t.lens[P[0]][0].some(id=>t.lens[P[1]][0].includes(id));
 const you=posAllowed()&&posMarked().length>0,span=cols.length+1+you;
 const youCell=t=>{const m=posStore.get(t.id);return `<td class="theo-you"><span class="visually-hidden">You: </span>${t.views.some(v=>v.id===m)?viewChip(t,m):`<button class="theo-choose" data-more="${t.id}">Choose</button>`}</td>`};
 const row=t=>{const o=theoOpen.has(t.id);return `<tr data-row="${esc([t.name,t.question,...t.views.map(v=>v.name)].join(' '))}" data-aka="${esc(jumpAka['topic:'+t.id]||'')}" class="${o?'open':''}"><th scope="row"><button class="theo-topic" data-topic="${t.id}"><b>${esc(t.name)}</b><small>${esc(t.question)}</small>${agree(t)?'<span class="theo-same">Shared view</span>':''}</button>
  <button class="theo-more" data-more="${t.id}" aria-expanded="${o}">${o?'Hide the views':'Compare the views'}</button></th>
  ${you?youCell(t):''}${cols.map(([k,n])=>`<td title="${esc(n+': '+plain(t.lens[k][1]))}"><span class="visually-hidden">${esc(n)}: </span>${stance(t,k)}</td>`).join('')}</tr>
  ${o?`<tr class="theo-side-row"><td colspan="${span}">${sideBySide(t)}</td></tr>`:''}`};
 const shared=P.length===2?theoTopics.filter(agree).length:0;
 return `<div class="theo-wrap"><div class="theo-head"><div><div class="kicker">Theology</div><h2>Compare Traditions</h2>
  <p>How ${theoTraditions.length} traditions answer ${theoTopics.length} questions. Each cell names the view a tradition holds, and matching colors in a row mean the same view. Select a cell to read that view in full, or “Compare the views” to set them side by side.</p></div>
  <div class="theo-refs">${theoRefPages.map(([id,n])=>`<button data-topic="${id}">${n}</button>`).join('')}</div></div>
 <div class="theo-controls"><div class="theo-pick" role="group" aria-label="Choose up to two traditions to compare"><span>Compare</span>${theoTraditions.map(([k,n])=>`<button data-pair="${k}" aria-pressed="${P.includes(k)}">${esc(n)}</button>`).join('')}${P.length?'<button class="theo-all" data-pair="">Show all</button>':''}</div>
  <input id="theo-filter" type="search" placeholder="Filter topics and views" aria-label="Filter topics and views" value="${esc(q)}" autocomplete="off"></div>
 <p class="theo-hint">${P.length===2?`<b>${esc(tradName(P[0]))}</b> and <b>${esc(tradName(P[1]))}</b> share a view on ${shared} of ${theoTopics.length} topics.`:P.length?'Pick one more tradition to compare head to head.':'Pick one or two traditions to narrow the grid.'}</p>
 <div class="theo-grid-wrap"><table class="theo-grid ${P.length?'paired':''} ${you?'with-you':''}"><thead><tr><th scope="col">Topic</th>${you?'<th scope="col" class="theo-you"><button data-topic="mine" title="My positions">You</button></th>':''}${cols.map(([k,n])=>`<th scope="col">${esc(n)}</th>`).join('')}</tr></thead>
 ${theoAreas.map(([a,d])=>`<tbody data-area><tr class="theo-area"><th colspan="${span}" scope="rowgroup">${a}<small>${d}</small></th></tr>${theoTopics.filter(t=>t.area===a).map(row).join('')}</tbody>`).join('')}</table></div>
 <p class="theo-empty" hidden>No topics match this filter.</p>
 <p class="theo-foot">Each view is summarized as its own adherents would state it. Scarlet Thread does not endorse a position.</p></div>`}

const theoSource=id=>{const s=theoSources[id];return `<figure class="theo-source">${s.quote?`<blockquote>“${esc(s.quote)}”</blockquote>`:''}${s.note?`<p>${gl(s.note)}</p>`:''}<figcaption><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a>, ${esc(s.cite)} · ${esc(s.date)}</figcaption></figure>`};
// Names in "Representative voices" that have a profile on theologians.html become links to it.
const theoPeople=typeof THEOLOGIANS==='undefined'?{}:Object.fromEntries(THEOLOGIANS.flatMap(p=>[p.name,...p.names].map(n=>[n,p.id])));
const voiceName=seg=>seg.replace(/\(.*?\)/g,'').replace(/^\s*(today|and)\s+/i,'').replace(/\.\s+[A-Z][a-z]{3,}\s.*$/,'').trim();
const voiceLinks=s=>s.split(/([,;])/).map(seg=>{const name=voiceName(seg),id=theoPeople[name];
 return id?esc(seg).replace(esc(name),`<button class="theo-person" data-theologian="${id}">${esc(name)}</button>`):esc(seg)}).join('');
const viewPeople=v=>[...new Set(v.voices.split(/[,;]/).map(s=>theoPeople[voiceName(s)]).filter(Boolean))];
function viewCard(t,v,i){
 return `<details class="theo-view tv${i}" id="tv-${v.id}"><summary><span class="tv-swatch" aria-hidden="true"></span><span><b>${esc(v.name)}</b><small>${esc(v.short)}</small></span></summary><div class="theo-view-body"><div class="theo-view-top">${tradChips(heldBy(t,v))}${mineBtn(t,v)}</div>
 <p>${gl(v.summary)}</p><dl class="theo-cells">${t.rows.map((r,j)=>`<div><dt>${esc(r)}</dt><dd>${esc(v.cells[j])}</dd></div>`).join('')}</dl>
 <div class="theo-label">Key texts</div><div class="refs">${refs(v.texts)}</div><div class="theo-label">Representative voices</div><p class="theo-voices">${voiceLinks(v.voices)}</p>
 <div class="theo-argue"><div><b>Strongest case</b><p>${gl(v.case)}</p></div><div><b>Main objection</b><p>${gl(v.objection)}</p></div></div>
 ${v.sources.length?`<div class="theo-label">In the confessions</div>${v.sources.map(theoSource).join('')}`:''}</div></details>`}
function topicDetail(t){const P=theoPair();
 return `<div class="kicker">${t.area} · ${t.views.length} views</div><h2>${esc(t.name)}</h2><p class="theo-question">${esc(t.question)}</p>
 <p class="lede">${gl(t.overview)}</p><div class="theo-common"><b>Common ground</b><p>${gl(t.common)}</p></div>
 <h3>Where the traditions stand</h3><div class="theo-stands">${theoTraditions.map(([k,n])=>`<div class="${P.includes(k)?'on':''}"><b>${n}</b><span>${stance(t,k,'None of these views')}</span><p>${gl(t.lens[k][1])}</p></div>`).join('')}</div>
 <h3>The views <small>${t.views.length}</small><button class="theo-expand" data-expand>Open all</button></h3>${t.views.map((v,i)=>viewCard(t,v,i)).join('')}
 <h3>Where the views divide</h3><ol class="theo-hinges">${t.hinges.map(h=>`<li>${gl(h)}</li>`).join('')}</ol>
 <h3>How the doctrine developed</h3><ol class="theo-history">${t.history.map(([d,x])=>`<li><span>${esc(d)}</span><p>${gl(x)}</p></li>`).join('')}</ol>
 ${chapterChips(t.views.map(v=>v.texts).join(';'))}`}

// Which topics use a glossary term or cite a source, for the reference pages.
const topicsUsing=re=>theoTopics.filter(t=>re.test(JSON.stringify(t)));
const topicLinks=ts=>ts.length?`<div class="theo-used">${ts.map(t=>`<button class="small-button" data-topic="${t.id}">${esc(t.name)}</button>`).join('')}</div>`:'';
function glossaryDetail(){const ks=Object.keys(theoGlossary).sort((a,b)=>theoGlossary[a][0].localeCompare(theoGlossary[b][0]));
 return `<div class="kicker">Reference</div><h2>Glossary</h2><p class="theo-question">${ks.length} terms used across the topics.</p>
 <dl class="theo-glossary">${ks.map(k=>{const [n,d]=theoGlossary[k];return `<div id="term-${k}"><dt>${esc(n)}</dt><dd>${esc(d)}${topicLinks(topicsUsing(new RegExp('\\[\\['+k+'[|\\]]')))}</dd></div>`}).join('')}</dl>`}
function sourcesDetail(){const ids=Object.keys(theoSources),trads=[...new Set(ids.map(id=>theoSources[id].trad))];
 return `<div class="kicker">Reference</div><h2>Primary sources</h2><p class="theo-question">Creeds, confessions, and fathers cited in the topics. Quotations are checked against the linked texts; summaries are marked by their lack of quotation marks.</p>
 ${trads.map(tr=>`<h3>${esc(tr)}</h3>${ids.filter(id=>theoSources[id].trad===tr).map(id=>theoSource(id)+topicLinks(theoTopics.filter(t=>t.views.some(v=>v.sources.includes(id))))).join('')}`).join('')}`}

// My positions: where the reader's marked views meet the traditions and the theologians, then every topic to mark.
function mineDetail(){const M=posMarked(),my=t=>posStore.get(t.id);
 const intro=`<div class="kicker">Reference</div><h2>My positions</h2><p class="theo-question">Mark the view you hold on each topic to see which traditions stand nearest you, and which theologians agree or differ.</p>`;
 if(!posAllowed())return intro+`<div class="theo-common"><b>Part of the paid plan</b><p>Marking your positions comes with Scarlet Thread’s paid plan. Every view stays free to read and compare.</p></div>`;
 const trads=theoTraditions.map(([k,n])=>{const a=[],d=[];M.forEach(t=>{const h=t.lens[k][0];if(h.length)(h.includes(my(t))?a:d).push(t)});return {n,a,d}})
  .filter(x=>x.a.length+x.d.length).sort((x,y)=>y.a.length/(y.a.length+y.d.length)-x.a.length/(x.a.length+x.d.length)||y.a.length-x.a.length);
 // A theologian agrees on a topic when your view names them, and differs when only another view of it does.
 const who={};M.forEach(t=>t.views.forEach(v=>viewPeople(v).forEach(id=>{const p=who[id]||={a:new Set,d:new Set};(v.id===my(t)?p.a:p.d).add(t)})));
 Object.values(who).forEach(p=>p.a.forEach(t=>p.d.delete(t)));
 const prof=Object.fromEntries((typeof THEOLOGIANS==='undefined'?[]:THEOLOGIANS).map(p=>[p.id,p])),ids=Object.keys(who).filter(id=>prof[id]);
 const agree=ids.filter(id=>who[id].a.size).sort((x,y)=>who[y].a.size-who[x].a.size||who[x].d.size-who[y].d.size).slice(0,12);
 const differ=ids.filter(id=>who[id].d.size).sort((x,y)=>who[y].d.size-who[x].d.size||who[x].a.size-who[y].a.size).slice(0,12);
 const tlist=ts=>[...ts].map(t=>`<button class="theo-tlink" data-topic="${t.id}">${esc(t.name)}</button>`).join(', ');
 const person=id=>{const p=prof[id],w=who[id];return `<li><button class="theo-person" data-theologian="${id}">${esc(p.name)}</button><small>${esc(p.dates)} · ${esc(p.label)}</small>
  <span>${w.a.size?`<i>Agrees:</i> ${tlist(w.a)}`:''}${w.a.size&&w.d.size?'<br>':''}${w.d.size?`<i>Differs:</i> ${tlist(w.d)}`:''}</span></li>`};
 const results=M.length?`<h3>Traditions nearest you <small>${M.length} of ${theoTopics.length} topics marked</small></h3><div class="theo-near">${trads.map(x=>{const pct=Math.round(100*x.a.length/(x.a.length+x.d.length));
   return `<div><b>${esc(x.n)}</b><span class="theo-bar" role="img" aria-label="${pct}% agreement"><span style="width:${pct}%"></span></span><small>Same view on ${x.a.length} of ${x.a.length+x.d.length}</small></div>`}).join('')}</div>
  <div class="theo-who"><div><h3>Theologians who agree</h3>${agree.length?`<ul>${agree.map(person).join('')}</ul>`:'<p class="trad-none">None named yet on the views you marked.</p>'}</div>
  <div><h3>Theologians who differ</h3>${differ.length?`<ul>${differ.map(person).join('')}</ul>`:'<p class="trad-none">None named yet on the other views.</p>'}</div></div>
  <p class="theo-foot">A theologian counts here only where a view names them among its representative voices, so these lists grow as you mark more topics. Traditions with no official position on a topic are left out of its count.</p>`:'';
 return intro+results+`<h3>Mark your views <small>${esc(posStore.status)} Only you can see them.</small></h3>
  <div class="theo-pos">${theoAreas.map(([a])=>`<div class="theo-pos-area">${esc(a)}</div>`+theoTopics.filter(t=>t.area===a).map(t=>`<div class="theo-pos-row"><button class="theo-topic" data-topic="${t.id}"><b>${esc(t.name)}</b><small>${esc(t.question)}</small></button>
   <div class="theo-pos-opts" role="group" aria-label="${esc(t.name)}">${t.views.map((v,i)=>`<button class="tv${i}" data-mine="${t.id}:${v.id}" aria-pressed="${my(t)===v.id}" title="${esc(v.short)}">${esc(viewTag(t,v))}</button>`).join('')}</div></div>`).join('')).join('')}</div>`}

function theologyPage(){if(!state.topic)return `<div class="theo-page" id="theo-page">${theoGrid()}</div>`;
 const t=theoTopic(state.topic),list=[...theoTopics,...theoRefPages.map(([id,name])=>({id,name}))];
 return `<div class="theo-page" id="theo-page"><article class="theo-read"><button class="st-btn st-back theo-back" data-topic="" title="All topics" aria-label="All topics"><span class="st-ico" aria-hidden="true">&lt;</span></button>${t?topicDetail(t):state.topic==='glossary'?glossaryDetail():state.topic==='mine'?mineDetail():sourcesDetail()}${pager(list,state.topic,'topic','topic')}
 <p class="theo-foot">Each view is summarized as its own adherents would state it. Scarlet Thread does not endorse a position.</p></article></div>`}

// Glossary pop-up, shared by every [[term]] button.
function showTerm(b){const k=b.dataset.term,[n,d]=theoGlossary[k];let p=$('#term-pop');
 if(!p){p=document.createElement('div');p.id='term-pop';p.setAttribute('role','dialog');document.body.append(p)}
 p.innerHTML=`<b>${esc(n)}</b><p>${esc(d)}</p><button data-glossary-term="${k}">Open the glossary ›</button>`;p.hidden=false;p.setAttribute('aria-label',n);
 const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;p.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';p.style.top=(r.bottom+h+8>innerHeight?r.top-h-6:r.bottom+6)+'px';
 p.querySelector('button').onclick=()=>{hideTerm();paneOpen=true;linkState({view:'theology',topic:'glossary'});const e=document.getElementById('term-'+k);if(e){e.scrollIntoView({block:'center'});e.classList.add('flash')}}}
function hideTerm(){const p=$('#term-pop');if(p)p.hidden=true}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#term-pop,.term'))hideTerm()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTerm()});

// Redraws the page in place (opening a row, marking a view), keeping the scroll and the focused button.
function theoRedraw(focus){const y=$('#theo-page').scrollTop;if(!state.topic)theoGridY=y;render();$('#theo-page').scrollTop=y;if(focus)document.querySelector(focus)?.focus({preventScroll:true})}
// On a topic's page only its buttons change, so open view cards stay open.
function theoMark(key){const [t,v]=key.split(':');posStore.set(t,posStore.get(t)===v?'':v);
 if(state.topic&&state.topic!=='mine')return document.querySelectorAll(`[data-mine^="${t}:"]`).forEach(b=>{const on=b.dataset.mine===t+':'+posStore.get(t);b.setAttribute('aria-pressed',on);b.textContent=on?'✓ My view':'Mark as my view'});
 theoRedraw(`[data-mine="${key}"]`)}

function bindTheology(){const page=$('#theo-page'),motion=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
 const open=id=>{const d=document.getElementById('tv-'+id);if(!d)return;d.open=true;d.scrollIntoView({behavior:motion,block:'start'})};
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{const id=b.dataset.topic,focus=b.dataset.focus;
  if(focus&&id===state.topic)return open(focus);if(!state.topic)theoGridY=page.scrollTop;theoFocus=focus||'';linkState({view:'theology',topic:id})});
 document.querySelectorAll('[data-pair]').forEach(b=>b.onclick=()=>{const k=b.dataset.pair,P=theoPair();theoGridY=page.scrollTop;
  linkState({pair:!k?'':P.includes(k)?P.filter(x=>x!==k).join(','):[...P,k].slice(-2).join(',')})});
 document.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const id=b.dataset.more;theoOpen.has(id)?theoOpen.delete(id):theoOpen.add(id);theoRedraw(`.theo-more[data-more="${id}"]`)});
 document.querySelectorAll('[data-mine]').forEach(b=>b.onclick=()=>theoMark(b.dataset.mine));
 const ex=$('[data-expand]');if(ex)ex.onclick=()=>{const all=[...document.querySelectorAll('.theo-view')],o=!all.every(d=>d.open);all.forEach(d=>d.open=o);ex.textContent=o?'Close all':'Open all'};
 const f=$('#theo-filter');if(f){const run=()=>{const q=f.value.trim();listFilter.theology=f.value;let any=false;
  document.querySelectorAll('[data-area]').forEach(g=>{let n=0;g.querySelectorAll('[data-row]').forEach(r=>{const on=searchMatch(q,r.dataset.row)||searchMatchStart(q,r.dataset.aka);r.hidden=!on;n+=on;const s=r.nextElementSibling;if(s?.classList.contains('theo-side-row'))s.hidden=!on});g.hidden=!n;any||=!!n});$('.theo-empty').hidden=any};f.oninput=run;run()}
 document.querySelectorAll('.term').forEach(b=>b.onclick=e=>{e.stopPropagation();showTerm(b)});
 document.querySelectorAll('[data-theologian]').forEach(b=>b.onclick=()=>{paneOpen=false;linkState({view:'dives',dive:'theologians.html#'+b.dataset.theologian,topic:'',place:''})});
 page.addEventListener('scroll',hideTerm,{passive:true});
 if(!state.topic)page.scrollTop=theoGridY;else if(theoFocus){const id=theoFocus;theoFocus='';requestAnimationFrame(()=>open(id))}}
