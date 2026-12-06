/* Highlights and notes in the Study reader. Select words in a chapter to highlight them in a color or attach a note;
   select a highlight (or its note mark) to recolor it, edit its note, copy it, or remove it.
   Saved in this browser under the signed-out user ('local'); when someone signs in, account.js switches the store to
   their account and syncs it after each save (onsave). Each item:
   {id, ch: chapter id, s: [verse, offset], e: [verse, offset], c: color ('' for a note without a highlight),
    n: note, q: the words marked, t: created, u: updated}. Offsets count the characters of a verse's text as the
   reader prints it (bible.js), so a highlight survives any change of layout. */
const HL_COLORS=[['yellow','Yellow'],['green','Green'],['blue','Blue'],['pink','Pink'],['purple','Purple']];
// Marks that change the letters instead of shading them; stored in a highlight's color like the colors above.
const HL_STYLES=[['underline','Underline'],['red','Red letters'],['box','Box'],['bold','Bold']];
const hlStore={user:'local',items:null,saved:true,status:'Saved in this browser.',onsave:null,
 key(){return 'st-annotations:'+this.user},
 all(){if(!this.items)try{this.items=JSON.parse(localStorage.getItem(this.key())||'[]')}catch{this.items=[]}return this.items},
 save(){try{localStorage.setItem(this.key(),JSON.stringify(this.items));this.saved=true}catch{this.saved=false}this.onsave?.()}};
const hlFor=ch=>hlStore.all().filter(a=>a.ch===ch);
const hlCmp=(a,b)=>a[0]-b[0]||a[1]-b[1];
const hlById=id=>hlStore.all().find(a=>a.id===id);
const hlRefOf=a=>{const {book:b,c}=chapterParts(a.ch);return bibleRef(b.id,c,a.s[0])+(a.e[0]>a.s[0]?'–'+a.e[0]:'')};

// One run of text (verse v, starting at offset o) with the highlights that cover it drawn as marks; where highlights
// overlap the newest color shows. A note mark follows the last word of a highlight that has a note. q is the verse's
// quotation ranges, drawn in small caps (bible.js).
function hlSegment(list,v,o,s,q){const end=o+s.length,cuts=new Set([0,s.length]),on=[];
 for(const a of list){if(hlCmp(a.s,[v,end])>=0||hlCmp(a.e,[v,o])<=0)continue;
  const x=hlCmp(a.s,[v,o])<=0?0:a.s[1]-o,y=hlCmp(a.e,[v,end])>=0?s.length:a.e[1]-o;if(y>x){on.push([x,y,a]);cuts.add(x);cuts.add(y)}}
 if(!on.length)return bibleQuoteHTML(s,o,q);
 const pts=[...cuts].sort((p,q)=>p-q);let out='';
 for(let i=0;i<pts.length-1;i++){const x=pts[i],y=pts[i+1],txt=bibleQuoteHTML(s.slice(x,y),o+x,q),over=on.filter(z=>z[0]<=x&&z[1]>=y).sort((p,q)=>p[2].t-q[2].t);
  if(!over.length){out+=txt;continue}
  const top=over.filter(z=>z[2].c).at(-1)||over.at(-1);
  out+=`<mark class="hl hl-${top[2].c||'none'}${over.some(z=>!z[2].c)?' hl-u':''}" data-hl="${top[2].id}">${txt}</mark>`;
  for(const z of over)if(z[2].n&&z[1]===y&&hlCmp(z[2].e,[v,o+y])===0)out+=`<button class="note-pin" data-note="${z[2].id}" aria-label="Note on ${esc(hlRefOf(z[2]))}"></button>`}
 return out}

/* The chapter's highlights and notes under the text, or every one saved, by chapter in Bible order. */
let hlShowAll=false;
function hlListHTML(id){const all=hlStore.all(),here=hlFor(id).sort((a,b)=>hlCmp(a.s,b.s));
 const row=(a,jump)=>`<div class="hl-item"><i class="hl-sw hl-${a.c||'none'}"></i><div><button class="hl-ref" ${jump?`data-verse-jump="${a.s[0]}"`:`data-xr-open="${a.ch}|${a.s[0]}"`}>${esc(hlRefOf(a))}</button>
  <q>${esc(a.q.length>180?a.q.slice(0,177)+'…':a.q)}</q>${a.n?`<p class="hl-note">${esc(a.n)}</p>`:''}</div><button class="hl-edit" data-hl-edit="${a.id}" aria-label="Edit ${esc(hlRefOf(a))}">Edit</button></div>`;
 let list;
 if(hlShowAll){const order=Object.fromEntries(ntChapterIds.map((k,i)=>[k,i]));
  list=[...all].sort((a,b)=>order[a.ch]-order[b.ch]||hlCmp(a.s,b.s)).map(a=>row(a,a.ch===id)).join('')||'<p class="hl-empty">Nothing saved yet.</p>'}
 else list=here.length?here.map(a=>row(a,true)).join(''):'<p class="hl-empty">Select any words in the text above to highlight them or add a note.</p>';
 return `<section class="hl-list"><div class="hl-list-head"><h4>${hlShowAll?'All your highlights and notes':'Your highlights and notes'} <small>${hlShowAll?all.length:here.length}</small></h4>
  ${all.length&&(hlShowAll||all.length>here.length)?`<button class="hl-toggle" data-hl-all>${hlShowAll?'This chapter only':`All ${all.length} ›`}</button>`:''}</div>${list}
  <p class="hl-saved">${hlStore.saved?hlStore.status:'This browser is not saving data, so these will be lost when you leave the page.'}</p></section>`}

/* The toolbar for a selection or an existing highlight floats over the page above the words, so a narrow column never
   clips it: what to do with the words (copy, word study, note, share), how to mark them (colors and letter styles),
   and the whole verses copied three ways. The note editor sits in the reader beside the words. */
let hlPending=null; // {ch, s, e, q} for a new selection, or {id} for an existing highlight
function hlPlace(el,box,rect,below){const B=box.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;
 el.style.left=Math.max(0,Math.min(rect.left+rect.width/2-B.left-w/2,B.width-w))+'px';
 el.style.top=(below||rect.top-B.top-h-10<0?rect.bottom-B.top+10:rect.top-B.top-h-10)+'px'}
function hlClose(){document.querySelectorAll('.hl-bar,.hl-editor').forEach(x=>x.remove());hlPending=null}
const HL_ICON={copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 word:'<path d="M4 19 9 5l5 14M6 14h6"/><path d="M15 12c0-1.7 1.3-3 3-3s3 1.3 3 3v7m0-4c-1 1.5-2 2-3 2s-3-.5-3-2.5 2-2.5 6-2.5"/>',
 note:'<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 16h5"/>',share:'<path d="M12 15V4M8 8l4-4 4 4"/><path d="M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"/>',
 remove:'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>'};
const hlIcon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${HL_ICON[k]}</svg>`;
function hlBar(target,rect){hlClose();bibleClosePop();const a=target.id&&hlById(target.id),ch=target.ch||a?.ch;if(!ch||!document.querySelector(`.bible[data-bible="${ch}"]`))return;
 const bar=document.createElement('div'),on=c=>a&&a.c===c,btn=(k,l)=>`<button data-hl-${k}>${hlIcon(k)}<span>${l}</span></button>`;
 bar.className='hl-bar';bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Selected words');
 bar.innerHTML=`<div class="hl-row hl-acts">${btn('copy','Copy')}${btn('word','Word study')}${btn('note',a?.n?'Edit note':'Note')}${btn('share','Share')}${a?btn('remove','Remove'):''}</div>
  <div class="hl-row hl-marks">${HL_COLORS.map(([c,l])=>`<button class="hl-dot hl-${c}${on(c)?' on':''}" data-hl-color="${c}" aria-label="${l} highlight${on(c)?' (current)':''}" title="${l}"></button>`).join('')}<span class="hl-sep"></span>
  ${HL_STYLES.map(([c,l])=>`<button class="hl-style hl-st-${c}${on(c)?' on':''}" data-hl-color="${c}" aria-label="${l}${on(c)?' (current)':''}" title="${l}">A</button>`).join('')}
  <button class="hl-style hl-clear" data-hl-clear aria-label="Remove formatting" title="Remove formatting"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M5.5 18.5 18.5 5.5"/></svg></button></div>
  <div class="hl-row hl-cv"><span>Copy verse:</span><button data-hl-cv="quote">With reference</button><button data-hl-cv="lines">Lines</button><button data-hl-cv="text">Text only</button></div>`;
 document.body.append(bar);hlPending=target;hlPlaceBar(rect)}
// Keeps the toolbar beside its words: above them, or below when there is no room (and always below on touch screens,
// where the system's own selection menu sits above). It hides while the words are scrolled out of the reader.
function hlPlaceBar(rect){const bar=document.querySelector('.hl-bar');if(!bar)return;rect=rect||hlBarRect();if(!rect)return hlClose();
 const pane=document.getElementById('reading-pane')?.getBoundingClientRect(),w=bar.offsetWidth,h=bar.offsetHeight,m=8;
 bar.style.visibility=pane&&(rect.bottom<pane.top||rect.top>pane.bottom)?'hidden':'';
 bar.style.left=Math.max(m,Math.min(rect.left+rect.width/2-w/2,innerWidth-w-m))+'px';
 const above=rect.top-h-10,below=rect.bottom+10;bar.style.top=(matchMedia('(pointer:coarse)').matches||above<(pane?.top??0)?Math.min(below,innerHeight-h-m):above)+'px'}
function hlBarRect(){if(!hlPending)return null;if(hlPending.id){const m=document.querySelector(`.bible mark[data-hl="${hlPending.id}"]`);return m?.getBoundingClientRect()}
 const sel=getSelection();return sel.rangeCount&&!sel.isCollapsed?sel.getRangeAt(0).getBoundingClientRect():null}
document.addEventListener('scroll',()=>{if(document.querySelector('.hl-bar'))hlPlaceBar()},true);
addEventListener('resize',()=>{if(document.querySelector('.hl-bar'))hlPlaceBar()});
function hlEditor(id){const a=hlById(id);if(!a)return;const box=document.querySelector(`.bible[data-bible="${a.ch}"]`);if(!box)return;
 const anchor=box.querySelector(`[data-note="${id}"]`)||box.querySelector(`mark[data-hl="${id}"]`)||box.querySelector(`#v-${a.ch}-${a.s[0]}`);
 hlClose();bibleClosePop();const ed=document.createElement('div');ed.className='hl-editor';ed.dataset.id=id;
 ed.innerHTML=`<div class="hl-ed-head"><b>${esc(hlRefOf(a))}</b><q>${esc(a.q.length>120?a.q.slice(0,117)+'…':a.q)}</q></div>
  <textarea rows="4" placeholder="Write a note" aria-label="Note on ${esc(hlRefOf(a))}">${esc(a.n||'')}</textarea>
  <div class="hl-ed-actions"><button class="full-button" data-hl-save>Save</button><button class="ghost-button" data-hl-cancel>Cancel</button>${a.n?'<button class="ghost-button hl-del" data-hl-delnote>Delete note</button>':''}</div>`;
 box.append(ed);hlPlace(ed,box,(anchor||box).getBoundingClientRect(),true);ed.querySelector('textarea').focus()}

// The current selection inside a chapter's text as [verse, offset] ends, or null.
function hlSelection(){const sel=getSelection();if(!sel.rangeCount||sel.isCollapsed)return null;const r=sel.getRangeAt(0);
 const text=[...document.querySelectorAll('.bible-text')].find(el=>r.intersectsNode(el));if(!text)return null;
 const ts=[...text.querySelectorAll('.t')].filter(t=>r.intersectsNode(t));if(!ts.length)return null;
 const off=(t,node,o)=>{const x=document.createRange();x.setStart(t,0);x.setEnd(node,o);return x.toString().length};
 const f=ts[0],l=ts.at(-1),so=f.contains(r.startContainer)?off(f,r.startContainer,r.startOffset):0,eo=l.contains(r.endContainer)?off(l,r.endContainer,r.endOffset):l.textContent.length;
 const s=[+f.dataset.v,+f.dataset.o+so],e=[+l.dataset.v,+l.dataset.o+eo];if(hlCmp(s,e)>=0)return null;
 const q=ts.map(t=>t.textContent.slice(t===f?so:0,t===l?eo:undefined)).join(' ').replace(/\s+/g,' ').trim();if(!q)return null;
 return {ch:text.dataset.ch,s,e,q,rect:r.getBoundingClientRect()}}

function hlCommit(change){const now=Date.now();let a;
 if(hlPending.id){a=hlById(hlPending.id);Object.assign(a,change,{u:now})}
 else{a={id:now.toString(36)+Math.random().toString(36).slice(2,6),ch:hlPending.ch,s:hlPending.s,e:hlPending.e,c:'',n:'',q:hlPending.q,t:now,u:now,...change};hlStore.all().push(a)}
 if(!a.c&&!a.n)hlStore.items=hlStore.all().filter(x=>x!==a);
 hlStore.save();getSelection().removeAllRanges();hlClose();fillBible(a.ch);return a}
// Remove formatting: a highlight loses its color or style; a selection clears every mark under its words, trimming or
// splitting highlights that run past it. Notes stay, on the part of a split highlight before the selection.
function hlTextBetween(ch,s,e){const out=[];document.querySelectorAll(`.bible-text[data-ch="${ch}"] .t`).forEach(t=>{const v=+t.dataset.v,o=+t.dataset.o,txt=t.textContent;
 const x=hlCmp([v,o],s)>=0?0:s[0]===v?s[1]-o:txt.length,y=hlCmp([v,o+txt.length],e)<=0?txt.length:e[0]===v?e[1]-o:0;if(y>x)out.push(txt.slice(x,y))});
 return out.join(' ').replace(/\s+/g,' ').trim()}
function hlClear(){const now=Date.now(),p=hlPending;
 if(p.id){const a=hlById(p.id);a.c='';a.u=now;if(!a.n)hlStore.items=hlStore.all().filter(x=>x!==a);return hlDone(a.ch)}
 const keep=[];
 for(const a of hlStore.all()){if(a.ch!==p.ch||!a.c||hlCmp(a.e,p.s)<=0||hlCmp(a.s,p.e)>=0){keep.push(a);continue}
  const before=hlCmp(a.s,p.s)<0,after=hlCmp(a.e,p.e)>0;
  if(before)keep.push({...a,e:p.s,q:hlTextBetween(a.ch,a.s,p.s),u:now});
  if(after)keep.push({...a,id:now.toString(36)+Math.random().toString(36).slice(2,6),s:p.e,q:hlTextBetween(a.ch,p.e,a.e),n:before?'':a.n,u:now});
  if(!before&&!after&&a.n)keep.push({...a,c:'',u:now})}
 hlStore.items=keep;hlDone(p.ch)}
const hlDone=ch=>{hlStore.save();getSelection().removeAllRanges();hlClose();fillBible(ch)};
const hlCopied=b=>{const l=b?.querySelector('span')||b;if(!l)return;const was=l.textContent;l.textContent='Copied';setTimeout(()=>{if(l.isConnected)l.textContent=was},1400)};
function hlCopy(){const p=hlPending.id?hlById(hlPending.id):hlPending,text=`“${p.q}” (${hlRefOf(p)} BSB)`;
 navigator.clipboard?.writeText(text).then(()=>hlCopied(document.querySelector('[data-hl-copy]')),()=>{})}
// The whole verses the words fall in: with the reference, one numbered verse per line, or the text alone.
function hlCopyVerses(kind,btn){const p=hlPending.id?hlById(hlPending.id):hlPending,{book:b,c}=chapterParts(p.ch),vs=[];
 for(let v=p.s[0];v<=p.e[0];v++){const t=bibleText[b.id]?.[c-1]?.[v-1];if(t)vs.push([v,t])}
 const ref=bibleRef(b.id,c,p.s[0])+(p.e[0]>p.s[0]?'–'+p.e[0]:''),text=kind==='lines'?`${ref} (BSB)\n`+vs.map(([v,t])=>`${v} ${t}`).join('\n')
  :kind==='text'?vs.map(x=>x[1]).join(' '):`“${vs.map(x=>x[1]).join(' ')}” ${ref} (BSB)`;
 navigator.clipboard?.writeText(text).then(()=>hlCopied(btn),()=>{})}
// A link that opens the reader at the first verse; the system share sheet where there is one, otherwise the clipboard.
function hlShare(btn){const p=hlPending.id?hlById(hlPending.id):hlPending,url=location.href.split('#')[0]+`#view=study&chapter=${p.ch}&verse=${p.s[0]}`,title=hlRefOf(p);
 if(navigator.share&&matchMedia('(pointer:coarse)').matches)return navigator.share({title,text:`“${p.q}” (${title} BSB)`,url}).catch(()=>{});
 navigator.clipboard?.writeText(url).then(()=>{const l=btn.querySelector('span');l.textContent='Link copied';setTimeout(()=>{if(l.isConnected)l.textContent='Share'},1400)},()=>{})}

// A selection opens the toolbar once it settles; a click on a highlight opens it for that highlight.
let hlPointer=false,hlTimer=0;
const hlCheck=()=>{if(hlPointer)return;const s=hlSelection();if(s)hlBar(s,s.rect);else if(hlPending&&!hlPending.id&&!document.querySelector('.hl-editor'))hlClose()};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.hl-bar,.hl-editor'))hlPointer=true});
document.addEventListener('pointerup',()=>{hlPointer=false;clearTimeout(hlTimer);hlTimer=setTimeout(hlCheck,10)});
// Touch screens move selection handles without pointer events, so wait for the handles to settle there.
document.addEventListener('selectionchange',()=>{if(hlPointer)return;clearTimeout(hlTimer);hlTimer=setTimeout(hlCheck,matchMedia('(pointer:coarse)').matches?400:120)});
// Toolbar buttons keep the selection alive while they are pressed.
document.addEventListener('mousedown',e=>{if(e.target.closest('.hl-bar button'))e.preventDefault()});
document.addEventListener('click',e=>{const t=e.target;
 const bar=t.closest('.hl-bar button'),ed=t.closest('.hl-editor');
 if(bar){if(bar.dataset.hlColor)return hlCommit({c:bar.dataset.hlColor});
  if(bar.hasAttribute('data-hl-clear'))return hlClear();
  if(bar.hasAttribute('data-hl-note'))return hlPending.id?hlEditor(hlPending.id):hlNewNote(hlPending);
  if(bar.hasAttribute('data-hl-copy'))return hlCopy();
  if(bar.dataset.hlCv)return hlCopyVerses(bar.dataset.hlCv,bar);
  if(bar.hasAttribute('data-hl-share'))return hlShare(bar);
  if(bar.hasAttribute('data-hl-word')){const p=hlPending.id?hlById(hlPending.id):hlPending;getSelection().removeAllRanges();hlClose();return cmpWordFrom(p.ch,p.s[0],p.q)}
  if(bar.hasAttribute('data-hl-remove')){const a=hlById(hlPending.id);hlStore.items=hlStore.all().filter(x=>x!==a);hlStore.save();hlClose();return fillBible(a.ch)}}
 if(ed){const a=hlById(ed.dataset.id)||ed._new;
  if(t.closest('[data-hl-save]')){hlPending=a.id&&hlById(a.id)?{id:a.id}:a;return hlCommit({n:ed.querySelector('textarea').value.trim()})}
  if(t.closest('[data-hl-cancel]'))return hlClose();
  if(t.closest('[data-hl-delnote]')){hlPending={id:a.id};return hlCommit({n:''})}
  return}
 if(t.closest('.hl-bar'))return;
 const pin=t.closest('[data-note]');if(pin)return hlEditor(pin.dataset.note);
 const edit=t.closest('[data-hl-edit]');if(edit){const a=hlById(edit.dataset.hlEdit);const m=document.querySelector(`.bible mark[data-hl="${a.id}"]`);
  if(m){m.scrollIntoView({block:'center'});return hlBar({id:a.id},m.getBoundingClientRect())}return}
 if(t.closest('[data-hl-all]')){hlShowAll=!hlShowAll;const l=t.closest('.hl-list');l.outerHTML=hlListHTML(l.closest('.bible').dataset.bible);return}
 const mark=t.closest('mark.hl');if(mark&&getSelection().isCollapsed)return hlBar({id:mark.dataset.hl},mark.getBoundingClientRect());
 hlClose()});
// A note on words that are not saved yet: the editor holds them until Save.
function hlNewNote(p){const box=document.querySelector(`.bible[data-bible="${p.ch}"]`),rect=document.querySelector('.hl-bar')?.getBoundingClientRect()||p.rect;hlClose();
 const ed=document.createElement('div');ed.className='hl-editor';ed._new=p;
 ed.innerHTML=`<div class="hl-ed-head"><b>${esc(hlRefOf(p))}</b><q>${esc(p.q.length>120?p.q.slice(0,117)+'…':p.q)}</q></div>
  <textarea rows="4" placeholder="Write a note" aria-label="Note on ${esc(hlRefOf(p))}"></textarea>
  <div class="hl-ed-actions"><button class="full-button" data-hl-save>Save</button><button class="ghost-button" data-hl-cancel>Cancel</button></div>`;
 box.append(ed);hlPlace(ed,box,rect,true);ed.querySelector('textarea').focus()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.hl-bar,.hl-editor'))hlClose();
 if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)&&e.target.closest('.hl-editor textarea'))e.target.closest('.hl-editor').querySelector('[data-hl-save]').click()});
