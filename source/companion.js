/* Study panels: resources that run beside the reader. Layout in the Study toolbar sets one or two columns of panels
   to the right of the text; each column stacks up to three. A panel shows one resource for the chapter in view and
   follows along as the reader scrolls: study notes, word study, people, events, places, Testament connections,
   topics, or maps. Study notes are the Tyndale Open Study Notes, verse by verse, under the chapter's summary. People and events open inside their panel, so the text stays where it is. Word study runs the
   Word Study page in the panel; select words in the text and choose "Word study" to look up the Hebrew or Greek word
   behind them in that verse. While panels are linked (Formatting), they also follow the verse at the top of the text:
   Connections and the study notes' outline mark and scroll to it, and Events marks the events that include it.
   Unlinked, the panels stay on the chapter they show. The layout and its width are remembered with the other reader
   choices (pages.js). */
const CMP_RES=[['notes','Study notes'],['word','Word study'],['people','People'],['events','Events'],['places','Places'],['xrefs','Connections'],['topics','Topics'],['maps','Maps']];
const CMP_NAMES=Object.fromEntries(CMP_RES);
const CMP_PRESETS=[['Study notes','Notes beside the text',[['notes']]],['Word study','Look up the original words',[['word']]],
 ['People & events','Who is here and what happens',[['people','events']]],['Deep study','Notes, then words and connections',[['notes'],['word','xrefs']]]];
const CMP_MAX=3,CMP_W=[420,760];
readerPrefs.cols=(Array.isArray(readerPrefs.cols)?readerPrefs.cols:[]).slice(0,2).map(c=>(Array.isArray(c)?c:[]).filter(r=>CMP_NAMES[r]).slice(0,CMP_MAX).map(r=>({r}))).filter(c=>c.length);
let cmpShown='',cmpStale=false,cmpFresh=false; // cmpFresh: drawn with the page, so its text and bindings are still to fill
// The word in the word study panels: the words selected, where, the matching Hebrew or Greek words, and the one shown.
let cmpWord={q:'',ref:'',status:'',hits:[],guess:false,id:''};

const cmpWidth=()=>{const n=readerPrefs.cols.length;return n?(readerPrefs.cw?.[n-1]||CMP_W[n-1]):0};
const cmpClass=()=>readerPrefs.cols.length?' has-cmp':'';
function cmpTools(){const n=readerPrefs.cols.length,pic=k=>`<svg viewBox="0 0 34 22" aria-hidden="true"><rect x="1" y="1" width="${k?[0,19,13][k]:32}" height="20" rx="2"/>${k?`<rect x="${[0,22,16][k]}" y="1" width="${[0,11,7][k]}" height="20" rx="2" class="p"/>`:''}${k===2?'<rect x="25" y="1" width="8" height="20" rx="2" class="p"/>':''}</svg>`;
 return `<button class="st-btn st-lay" data-st-layout aria-expanded="false"><span class="st-ico" aria-hidden="true">${pic(Math.min(n,2))}</span><span class="st-label">Layout</span><i aria-hidden="true"></i></button>
 <div class="st-layout" hidden><div class="st-lay-k">Layout</div><div class="st-lay-opts" role="group" aria-label="Panels beside the text">${['Text only','Text + panel','Text + 2 columns'].map((l,k)=>`<button data-cmp-layout="${k}" aria-pressed="${n===k}">${pic(k)}<span>${l}</span></button>`).join('')}</div>
 <div class="st-lay-k">Quick setups</div>${CMP_PRESETS.map(([l,s],i)=>`<button class="st-lay-pre" data-cmp-preset="${i}"><b>${l}</b><small>${s}</small></button>`).join('')}
 <p class="st-lay-tip">Change what a panel shows from its title. Use + to stack another panel under it, and drag a panel’s left edge to resize.</p></div>`}

/* Panels */
function cmpAside(){cmpShown=state.chapter;cmpStale=false;cmpFresh=true;const cols=readerPrefs.cols;if(!cols.length)return '';
 const cf=cols.length===2&&readerPrefs.cf?` style="--cmp-cols:minmax(0,${readerPrefs.cf}fr) minmax(0,${(1-readerPrefs.cf).toFixed(3)}fr)"`:'';
 return `<aside class="cmp" aria-label="Study panels"${cf}><div class="cmp-grip" role="separator" aria-orientation="vertical" aria-label="Resize panels" tabindex="0"></div>${cols.map((c,ci)=>`<div class="cmp-col">${ci?'<div class="cmp-cgrip" role="separator" aria-orientation="vertical" aria-label="Resize columns" tabindex="0"></div>':''}${c.map((p,pi)=>cmpPanel(p,ci,pi,c.length)).join('')}</div>`).join('')}</aside>`}
function cmpPanel(p,ci,pi,n){const k=ci+'.'+pi,used=new Set(readerPrefs.cols.flat().map(x=>x.r)),rw=readerPrefs.rw[ci];
 return `<section class="cmp-panel" data-cmp="${k}"${rw?.length===n&&rw[pi]>0?` style="flex-grow:${rw[pi]}"`:''}>${pi?'<div class="cmp-rgrip" role="separator" aria-orientation="horizontal" aria-label="Resize panels" tabindex="0"></div>':''}<div class="cmp-head"><label class="cmp-pick"><span class="sr">Panel shows</span><select data-cmp-res="${k}">${CMP_RES.map(([r,l])=>`<option value="${r}" ${r===p.r?'selected':''}>${l}${r!==p.r&&used.has(r)?' ·':''}</option>`).join('')}</select></label>
 <span class="cmp-ch">${p.r==='word'?'':esc(chapterName(cmpShown||state.chapter))}</span><button class="cmp-ic" data-cmp-split="${ci}" title="Stack another panel below" aria-label="Stack another panel below" ${n>=CMP_MAX?'disabled':''}>+</button><button class="cmp-ic" data-cmp-close="${k}" title="Close panel" aria-label="Close ${CMP_NAMES[p.r]} panel">×</button></div>
 <div class="cmp-body reading-pane${p.r==='word'?' cmp-frame-body':''}" data-cmp-body="${k}">${cmpBody(p)}</div></section>`}
const cmpPanelAt=k=>{const [ci,pi]=k.split('.').map(Number);return readerPrefs.cols[ci]?.[pi]};
const cmpEmpty=t=>`<p class="cmp-empty">${t}</p>`;
function cmpBody(p){const id=cmpShown||state.chapter,name=esc(chapterName(id));
 if(p.d?.length){const [kind,key]=p.d.at(-1),bl=p.d.length>1?'Back':`${CMP_NAMES[p.r]} in ${name}`,back=`<button class="st-btn st-back cmp-back" data-cmp-back title="${bl}" aria-label="${bl}"><span class="st-ico" aria-hidden="true">&lt;</span></button>`;
  if(kind==='person'){const x=people.find(q=>q.id===key);if(x)return back+profile(x)}
  if(kind==='event'){const x=events.find(q=>q.id===key);if(x)return back+eventDetail(x)}
  p.d=null}
 if(p.r==='word')return cmpWordBody();
 if(p.r==='xrefs')return cmpXrefs(id);
 const x=chapterInfo(id),ch=x.ch;
 if(p.r==='notes')return cmpNotes(id,x);
 if(p.r==='people')return x.people.length?`<div class="cmp-cards">${x.people.map(k=>{const q=people.find(z=>z.id===k);
  return `<button class="cmp-card" data-person="${k}"><span class="mono" aria-hidden="true">${esc(initial(q.name))}</span><span class="cmp-card-main"><strong>${esc(q.name)}</strong><small>${esc(q.role)}</small><span class="cmp-sum">${q.summary}</span></span></button>`}).join('')}</div>`:cmpEmpty(`No people are linked to ${name} yet.`);
 if(p.r==='events')return x.ev.length?`<div class="cmp-cards">${x.ev.map(e=>`<button class="cmp-card" data-event="${e.id}"><span class="cmp-card-main"><small>${esc(e.date)}</small><strong>${esc(e.name)}</strong><span class="cmp-sum">${e.summary}</span></span></button>`).join('')}</div>`:cmpEmpty(`No events are linked to ${name} yet.`);
 const tab=readerTabs(id).find(t=>t[0]===p.r);
 return tab&&tab[2]?tab[3]():cmpEmpty(`No ${CMP_NAMES[p.r].toLowerCase()} are linked to ${name} yet.`)}

/* Study notes: the Tyndale Open Study Notes (tyndale/<book>.js, built by tools/build_study_notes.py), loaded a book at
   a time. Each note leads with the verses it covers; selecting them finds the verse in the text, and its references
   open in the reader. A book that fails to load is null. */
const studyNotes={},studyNoteWaits={};
function studyNotesBook(id,about,chapters){studyNotes[id]={about,chapters}}
function loadStudyNotes(id){return studyNoteWaits[id]||(studyNoteWaits[id]=new Promise((ok,fail)=>{const s=document.createElement('script');s.src=`tyndale/${id}.js`;s.onload=ok;s.onerror=()=>{delete studyNoteWaits[id];s.remove();fail()};document.head.appendChild(s)}))}
const cmpRefreshNotes=()=>document.querySelectorAll('.cmp-panel').forEach(s=>{const p=cmpPanelAt(s.dataset.cmp);if(p?.r==='notes'&&!p.d?.length)cmpRenderPanel(s.dataset.cmp)});
function cmpNotes(id,x){const {book:b,c}=chapterParts(id),ch=x.ch,sn=studyNotes[b.id];
 const top=(ch?`<p class="lede">${ch.s}</p>`:'')+chapterGlance(id,x.L,x.pl);
 if(sn===undefined){loadStudyNotes(b.id).then(cmpRefreshNotes,()=>{studyNotes[b.id]=null;cmpRefreshNotes()});return top+cmpEmpty('Loading study notes…')}
 if(sn===null)return top+cmpEmpty('The study notes could not load. Keep the tyndale folder next to Scarlet-Thread.html.');
 const notes=sn.chapters[c-1]||[];
 return top+(sn.about.length?`<details class="sn-about"${c===1?' open':''}><summary>About ${esc(b.name)}</summary><dl>${sn.about.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl></details>`:'')
  +(notes.length?`<div class="sn-list">${notes.map(([v,l,h])=>`<p class="sn"><button class="sn-v" data-verse-jump="${v||1}" data-verse-ch="${id}" title="Find in the text">${esc(l)}</button> ${h}</p>`).join('')}</div>`:cmpEmpty(`There are no study notes on ${esc(chapterName(id))}.`))
  +(ch?.q?`<h4>Reflect & discuss</h4><p class="question">${ch.q}</p>`:'')
  +(ch?`<div class="print-row"><button class="print-link" data-print-sheet="${id}" aria-label="Print study sheet">Print</button></div>`:'')
  +`<p class="cmp-note sn-credit">Adapted from <a href="https://tyndaleopenresources.com" target="_blank" rel="noopener">Tyndale Open Study Notes</a>, © 2022 Tyndale House Publishers, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Quoted words in bold follow the NLT.</p>`}

// The chapter's Old-to-New Testament connections, verse by verse, with each verse's text.
function cmpXrefs(id){const {book:b,c}=chapterParts(id);if(!bibleLinks[b.id]){cmpStale=true;return cmpEmpty('Loading…')}
 const xr=bibleLinks[b.id].filter(l=>l[0]===c),other=otBookIds.has(b.id)?'New':'Old';
 if(!xr.length)return cmpEmpty(`No ${other} Testament connections are listed for ${esc(chapterName(id))}.`);
 const by={};xr.forEach(l=>(by[l[1]]||(by[l[1]]=[])).push(l));
 return `<p class="cmp-note">${xr.length} ${other} Testament connection${xr.length>1?'s':''}. Select a verse number to find it in the text, or a reference to read it there.</p>`
  +Object.keys(by).sort((x,y)=>x-y).map(v=>`<div class="cmp-xr"><button class="cmp-xr-v" data-verse-jump="${v}" data-verse-ch="${id}" title="Find in the text">${b.chapters>1?c+':':'v. '}${v}</button><div>${by[v].sort((x,y)=>y[6]-x[6]||y[5]-x[5]).map(l=>`<div class="cmp-xr-item"><div class="cmp-xr-ref"><button data-xr-open="${l[2]}-${l[3]}|${l[4]}">${esc(bibleRef(l[2],l[3],l[4]))}</button><small>${l[6]?'Shared wording':'Thematic link'}</small></div><p data-xr-text="${l[2]}|${l[3]}|${l[4]}">…</p></div>`).join('')}</div></div>`).join('')}
async function cmpFillXr(el){const ps=[...el.querySelectorAll('[data-xr-text]')];if(!ps.length)return;
 await Promise.all([...new Set(ps.map(p=>p.dataset.xrText.split('|')[0]))].map(k=>loadBible(k).catch(()=>{})));
 ps.forEach(p=>{const [k,c,v]=p.dataset.xrText.split('|');p.innerHTML=bibleVerseHTML(bibleText[k]?.[c-1]?.[v-1]||'The text could not load.')})}

function cmpWordTop(){const w=cmpWord,chip=id=>{const x=stWords.byId(id);return x?`<button data-cmp-word="${id}" aria-pressed="${id===w.id}"><span class="${id[0]==='H'?'heb':'grk'}" lang="${id[0]==='H'?'he':'grc'}">${esc(x[1])}</span><small>${esc(x[3])}</small></button>`:''};
 const top=!w.q?`<p class="cmp-hint">Select words in the text and choose <b>Word study</b> to find the Hebrew or Greek behind them, or search below.</p>`
  :w.status==='loading'?`<p class="cmp-hint"><b>${esc(w.ref)}</b> “${esc(w.q)}” · Finding the original word…</p>`
  :`<div class="cmp-word-q"><p><b>${esc(w.ref)}</b> “${esc(w.q)}”${w.hits.length?(w.guess?' · Not found in this verse; closest matches:':w.hits.length>1?' · Words in this verse:':''):''}</p>${w.hits.length?`<div class="cmp-word-hits">${w.hits.map(chip).join('')}</div>`:'<p class="cmp-none">No Hebrew or Greek word matched. Try selecting a single word.</p>'}</div>`;
 return top}
const cmpWordBody=()=>`<div class="cmp-word-top">${cmpWordTop()}</div><iframe class="cmp-frame" src="word-study.html${cmpWord.id?'#'+cmpWord.id:''}" title="Word study"></iframe>`;

/* Word lookup: the English words selected in a verse to the Hebrew or Greek words behind them. Candidates are words the
   BSB renders with the selected words; the ones that occur in that verse win, ranked by the rendering used there. */
const CMP_STOP=new Set('a an the and or but nor of to in into on at for with by from as is was be been are were am his her hers him he she it its they them their you your yours my me i we us our who whom whose that this these those which what not no so then there when where will shall would should could may might has have had do does did said says up out upon over all'.split(' '));
const cmpStem=t=>t.replace(/ies$/,'y').replace(/(ing|ed|es|s)$/,'')||t;
const cmpTimeout=(p,ms)=>Promise.race([p,new Promise(ok=>setTimeout(()=>ok(null),ms))]);
async function cmpLookup(ch,v,q){const {book:b,c}=chapterParts(ch),key=((ntBooks.indexOf(b)+1)*1e6+c*1e3+v).toString(36),heb=otBookIds.has(b.id);
 const run=cmpWord={q:q.length>60?q.slice(0,57)+'…':q,ref:bibleRef(b.id,c,v),status:'loading',hits:[],guess:false,id:cmpWord.id};cmpShowWord();
 const words=t=>[...new Set((t.toLowerCase().replace(/[’']s\b/g,'').match(/[a-z]+/g)||[]).filter(x=>!CMP_STOP.has(x)).map(cmpStem))];
 const toks=words(q).slice(0,5),ix=toks.length?await cmpTimeout(stWords.index(),15000):null,seen=new Set,found=[];
 // The words rendered with any of these English words, best first.
 const cands=(ts,n)=>{const out=[];if(ix)for(const w of ix.words){if((w[0][0]==='H')!==heb||seen.has(w[0]))continue;
  const tr=new Set((w[5].join(' ').toLowerCase().match(/[a-z]+/g)||[]).map(cmpStem)),gl=(w[3].toLowerCase().match(/[a-z]+/g)||[]).map(cmpStem);let sc=0;
  for(const t of ts)sc+=tr.has(t)?3:gl.includes(t)?2:0;if(sc)out.push([sc,w])}
  return out.sort((x,y)=>y[0]-x[0]||y[1][4]-x[1][4]).slice(0,n)};
 // Keeps the candidates that occur in this verse, scored by how much of the selection their rendering there shares.
 const check=(list,need)=>Promise.all(list.map(async([sc,w])=>{seen.add(w[0]);const d=await cmpTimeout(stWords.word(w[0]),10000);if(!d?.occ)return;
  const at=(' '+d.occ).indexOf(' '+key+'.');if(at<0)return;
  const vi=parseInt(d.occ.slice(at+key.length+1).split(/[. ]/)[0],36),ph=(d.var?.[vi]?.[1]||'').toLowerCase().match(/[a-z]+/g)||[],share=toks.filter(t=>ph.some(x=>cmpStem(x)===t)).length;
  if(share||!need)found.push([sc+share*4,w])}));
 const first=cands(toks,14);await check(first,false);
 // The BSB may render the word with other words of the verse ("the corner of your garment"), so try those next.
 if(!found.length&&toks.length&&cmpWord===run)await check(words(bibleText[b.id]?.[c-1]?.[v-1]||'').flatMap(t=>cands([t],2)).filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i).slice(0,24),true);
 if(cmpWord!==run)return;
 run.guess=!found.length;run.hits=(found.length?found.sort((x,y)=>y[0]-x[0]||y[1][4]-x[1][4]):first).slice(0,found.length?6:4).map(([,w])=>w[0]);
 run.status='done';if(run.hits.length&&!run.guess)run.id=run.hits[0];cmpShowWord()}
// Redraws the word study panels' header; the page in the frame only changes when the word does.
function cmpShowWord(){document.querySelectorAll('.cmp-panel').forEach(s=>{if(cmpPanelAt(s.dataset.cmp)?.r!=='word')return;
 const body=s.querySelector('.cmp-body'),f=body.querySelector('.cmp-frame');if(!f){body.innerHTML=cmpWordBody();return}
 body.querySelector('.cmp-word-top').innerHTML=cmpWordTop();
 const src='word-study.html'+(cmpWord.id?'#'+cmpWord.id:'');if(cmpWord.id&&!f.getAttribute('src').endsWith('#'+cmpWord.id))f.setAttribute('src',src)})}
// From the highlight toolbar: opens a word study panel if none is open, then looks the words up.
function cmpWordFrom(ch,v,q){const cols=readerPrefs.cols;
 if(!cols.flat().some(p=>p.r==='word')){if(!cols.length)cols.push([{r:'word'}]);else{const c=cols.at(-1);c.length<CMP_MAX?c.push({r:'word'}):c[c.length-1]={r:'word'}}cmpSave();cmpRender()}
 cmpLookup(ch,v,q)}

/* Drawing */
const cmpSave=()=>readerSave();
function cmpFill(root){root.querySelectorAll('.cmp-body').forEach(b=>cmpFillXr(b));bindDetail();bindWalk()}
function cmpRender(){const lay=$('.study-layout');if(!lay)return;const old=lay.querySelector('.cmp'),html=cmpAside();
 lay.classList.toggle('has-cmp',!!readerPrefs.cols.length);cmpSize();
 if(old)html?old.outerHTML=html:old.remove();else if(html)$('#reading-pane').insertAdjacentHTML('afterend',html);
 const lb=$('[data-st-layout] .st-ico');if(lb)lb.outerHTML=cmpTools().match(/<span class="st-ico"[\s\S]*?<\/span>/)[0];
 document.querySelectorAll('[data-cmp-layout]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.cmpLayout===readerPrefs.cols.length));
 const cmp=$('.cmp');cmpFresh=false;if(cmp)cmpFill(cmp)}
function cmpRenderPanel(k){const s=document.querySelector(`.cmp-panel[data-cmp="${k}"]`),p=cmpPanelAt(k);if(!s||!p)return;const b=s.querySelector('.cmp-body');b.innerHTML=cmpBody(p);b.scrollTop=0;cmpFill(s)}
// Called whenever the chapter in view changes: panels that belong to a chapter follow it; open profiles and the word stay.
const cmpSize=()=>{const lay=$('.study-layout');if(!lay)return;lay.style.setProperty('--cmp-w',cmpWidth()+'px');if(readerPrefs.sh)lay.style.setProperty('--cmp-h',readerPrefs.sh+'%')};
function cmpChapter(id){const cmp=$('.cmp');if(!cmp)return;if(cmpFresh){cmpFresh=false;cmpSize();cmpFill(cmp)}if(id===cmpShown&&!cmpStale)return;cmpShown=id;cmpStale=false;
 document.querySelectorAll('.cmp-panel').forEach(s=>{const p=cmpPanelAt(s.dataset.cmp);if(!p||p.r==='word')return;s.querySelector('.cmp-ch').textContent=chapterName(id);
  if(!p.d?.length){const b=s.querySelector('.cmp-body');b.innerHTML=cmpBody(p);b.scrollTop=0;cmpFillXr(b)}});bindDetail();bindWalk()}
// Called as the verse at the top of the text changes: marks what belongs to that verse and brings it into view.
const cmpEventVerses=new Map; // event id -> [[chapter id, first verse, last verse]]
function cmpEventSpans(e){if(cmpEventVerses.has(e.id))return cmpEventVerses.get(e.id);const out=[];
 for(const r of (e.refs||'').split(';')){const m=r.trim().match(/^([1-3]\s?)?([A-Za-z]+(?: of [A-Za-z]+)?)\.?\s*(\d+)(?::(\d+))?(?:\s*[-–]\s*(\d+)(?::(\d+))?)?/);if(!m)continue;
  const b=ntBookByName[((m[1]?m[1].trim()+' ':'')+m[2]).toLowerCase()];if(!b)continue;const c1=+m[3];
  if(!m[4]){const c2=m[5]?+m[5]:c1;for(let c=c1;c<=c2;c++)out.push([b.id+'-'+c,1,999]);continue}
  if(m[6]){const c2=+m[5];out.push([b.id+'-'+c1,+m[4],999]);for(let c=c1+1;c<c2;c++)out.push([b.id+'-'+c,1,999]);out.push([b.id+'-'+c2,1,+m[6]])}
  else out.push([b.id+'-'+c1,+m[4],m[5]?+m[5]:+m[4]])}
 cmpEventVerses.set(e.id,out);return out}
function cmpVerse(id,v){if(id!==cmpShown)return;
 const mark=(body,els,on)=>{let first=null;els.forEach(el=>{const h=on(el);el.classList.toggle('here',h);if(h&&!first)first=el});
  if(first){const B=body.getBoundingClientRect(),r=first.getBoundingClientRect();if(r.top<B.top||r.bottom>B.bottom)body.scrollTo({top:body.scrollTop+r.top-B.top-8,behavior:'smooth'})}};
 document.querySelectorAll('.cmp-panel').forEach(s=>{const p=cmpPanelAt(s.dataset.cmp);if(!p||p.d?.length)return;const body=s.querySelector('.cmp-body');
  if(p.r==='xrefs'||p.r==='notes'){const sel=p.r==='xrefs'?'.cmp-xr':'.sn',els=[...body.querySelectorAll(sel)],at=el=>+el.querySelector('[data-verse-jump]')?.dataset.verseJump||0;
   const best=els.filter(el=>at(el)<=v).at(-1);mark(body,els,el=>el===best)}
  if(p.r==='events')mark(body,[...body.querySelectorAll('.cmp-card[data-event]')],el=>{const e=events.find(x=>x.id===el.dataset.event);return !!e&&cmpEventSpans(e).some(([c,a,z])=>c===id&&v>=a&&v<=z)})})}
const cmpUnused=()=>{const used=new Set(readerPrefs.cols.flat().map(p=>p.r));return (CMP_RES.find(([r])=>!used.has(r))||CMP_RES[0])[0]};
function cmpSetLayout(n){const cols=readerPrefs.cols,all=cols.flat();
 if(!n)readerPrefs.cols=[];
 else if(n===1)readerPrefs.cols=[all.length?all.slice(0,CMP_MAX):[{r:'notes'}]];
 else{if(!cols.length)cols.push([{r:'notes'}]);if(cols.length<2)cols.push(cols[0].length>1?cols[0].splice(1):[{r:cmpUnused()}])}
 cmpSave();cmpRender()}

/* Events */
const cmpMenu=open=>{const m=$('.st-layout'),b=$('[data-st-layout]');if(!m)return;m.hidden=!open;b.setAttribute('aria-expanded',open)};
document.addEventListener('click',e=>{const t=e.target;
 if(t.closest('[data-st-layout]'))return cmpMenu($('.st-layout').hidden);
 if(!t.closest('.st-layout'))cmpMenu(false);
 const lay=t.closest('[data-cmp-layout]');if(lay){cmpMenu(false);return cmpSetLayout(+lay.dataset.cmpLayout)}
 const pre=t.closest('[data-cmp-preset]');if(pre){cmpMenu(false);readerPrefs.cols=CMP_PRESETS[+pre.dataset.cmpPreset][2].map(c=>c.map(r=>({r})));cmpSave();return cmpRender()}
 const sp=t.closest('[data-cmp-split]');if(sp){const c=readerPrefs.cols[+sp.dataset.cmpSplit];if(c&&c.length<CMP_MAX){c.push({r:cmpUnused()});cmpSave();cmpRender()}return}
 const cl=t.closest('[data-cmp-close]');if(cl){const [ci,pi]=cl.dataset.cmpClose.split('.').map(Number);readerPrefs.cols[ci].splice(pi,1);readerPrefs.cols=readerPrefs.cols.filter(c=>c.length);cmpSave();return cmpRender()}
 if(t.closest('[data-cmp-back]')){const k=t.closest('.cmp-panel').dataset.cmp,p=cmpPanelAt(k);p.d.pop();return cmpRenderPanel(k)}
 const w=t.closest('[data-cmp-word]');if(w){cmpWord.id=w.dataset.cmpWord;return cmpShowWord()}});
// People and events open inside their panel instead of leaving the reader.
document.addEventListener('click',e=>{const t=e.target.closest('.cmp [data-person],.cmp [data-event]');if(!t||e.button||e.metaKey||e.ctrlKey)return;
 e.preventDefault();e.stopPropagation();const k=t.closest('.cmp-panel').dataset.cmp,p=cmpPanelAt(k);
 (p.d||(p.d=[])).push(t.dataset.person?['person',t.dataset.person]:['event',t.dataset.event]);cmpRenderPanel(k)},true);
document.addEventListener('change',e=>{const k=e.target.dataset?.cmpRes;if(!k)return;const p=cmpPanelAt(k);p.r=e.target.value;p.d=null;cmpSave();cmpRender()});
addEventListener('keydown',e=>{if(e.key==='Escape')cmpMenu(false)});
// Drag handles. The left edge sets the panels' width (remembered for one column and for two); on a phone the same handle,
// along the sheet's top, sets how much of the screen the panels take. The handle between two columns and those between
// stacked panels share the space between their neighbors. Arrow keys nudge any handle.
const cmpPhone=()=>matchMedia('(max-width:700px)').matches;
function cmpSizer(g){const cmp=g.closest('.cmp'),lay=cmp.parentNode,n=readerPrefs.cols.length;
 if(g.classList.contains('cmp-grip')){
  if(cmpPhone()){const lh=lay.offsetHeight,h0=cmp.offsetHeight;let p=readerPrefs.sh||46;
   return {axis:'y',move:(dx,dy)=>{p=Math.round(Math.max(20,Math.min(85,(h0-dy)/lh*100)));lay.style.setProperty('--cmp-h',p+'%')},end:()=>{readerPrefs.sh=p;cmpSave()}}}
  const w0=cmp.offsetWidth,lw=lay.offsetWidth;let w=w0;
  return {axis:'x',move:dx=>{w=Math.round(Math.max(280,Math.min(w0-dx,lw-360)));lay.style.setProperty('--cmp-w',w+'px')},end:()=>{const cw=readerPrefs.cw||[0,0];cw[n-1]=w;readerPrefs.cw=cw;cmpSave()}}}
 if(g.classList.contains('cmp-cgrip')){const [a,b]=cmp.querySelectorAll('.cmp-col'),a0=a.offsetWidth,t=a0+b.offsetWidth;let f=a0/t;
  return {axis:'x',move:dx=>{f=+(Math.max(200,Math.min(a0+dx,t-200))/t).toFixed(3);cmp.style.setProperty('--cmp-cols',`minmax(0,${f}fr) minmax(0,${(1-f).toFixed(3)}fr)`)},end:()=>{readerPrefs.cf=f;cmpSave()}}}
 const col=g.closest('.cmp-col'),ps=[...col.querySelectorAll('.cmp-panel')],i=ps.indexOf(g.closest('.cmp-panel')),hs=ps.map(p=>p.offsetHeight),pair=hs[i-1]+hs[i];
 return {axis:'y',move:(dx,dy)=>{const h=Math.max(80,Math.min(hs[i-1]+dy,pair-80));ps.forEach((p,j)=>p.style.flexGrow=j===i-1?h:j===i?pair-h:hs[j])},
  end:()=>{readerPrefs.rw[[...cmp.querySelectorAll('.cmp-col')].indexOf(col)]=ps.map(p=>Math.round(+p.style.flexGrow||p.offsetHeight));cmpSave()}}}
const CMP_GRIPS='.cmp-grip,.cmp-cgrip,.cmp-rgrip';
document.addEventListener('pointerdown',e=>{const g=e.target.closest(CMP_GRIPS);if(!g)return;e.preventDefault();const cmp=g.closest('.cmp'),z=cmpSizer(g),x0=e.clientX,y0=e.clientY;g.setPointerCapture(e.pointerId);cmp.classList.add('sizing');
 const move=ev=>z.move(ev.clientX-x0,ev.clientY-y0);
 const up=()=>{g.removeEventListener('pointermove',move);cmp.classList.remove('sizing');z.end()};
 g.addEventListener('pointermove',move);g.addEventListener('pointerup',up,{once:true});g.addEventListener('pointercancel',up,{once:true})});
document.addEventListener('keydown',e=>{const g=e.target.closest?.(CMP_GRIPS),d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(!g||!d)return;
 const z=cmpSizer(g);if((z.axis==='x')!==!!d[0])return;e.preventDefault();z.move(...d);z.end()});
