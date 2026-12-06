/* Inline Scripture for the Study view: the Berean Standard Bible (public domain), loaded one book at a time from
   bible/<book>.js (built by tools/build_bible.py) and laid out as the translation prints it: section headings,
   paragraphs, poetry lines, and footnotes. A lettered mark after a verse number opens that verse's Old-to-New
   Testament connections, or, with Formatting's "In margin", the first few are listed in a column beside the verse; a connection is a quotation or close echo when the two verses share wording, otherwise a
   thematic link. Words a New Testament verse quotes from the Old Testament are set in small caps, as the NASB prints
   them. Highlights and notes on the text are in notes.js. */
const bibleText={},bibleBlocks={},bibleLinks={},bibleQuotes={},bibleWaits={},bibleFns={};
let bibleVerse=null; // [chapter id, verse] to scroll to once the chapter's text is on screen
const BIBLE_LINES=new Set(['p','m','q1','q2','li1','li2','pc','qr','d']);
// bibleText keeps each chapter as plain verse strings ('' for a verse the BSB leaves out) for previews and sheets.
function bibleBook(id,chapters,links,quotes){bibleBlocks[id]=chapters;bibleLinks[id]=links;bibleQuotes[id]=quotes||[];
 bibleText[id]=chapters.map(blocks=>{const vs=[];let v=0;for(const b of blocks)if(BIBLE_LINES.has(b[0]))for(const x of b.slice(1))if(typeof x==='number')vs[(v=x)-1]='';else if(typeof x==='string'&&v)vs[v-1]+=' '+x;
  return Array.from(vs,t=>(t||'').replace(/\s+/g,' ').replace(/ ?— ?/g,'—').trim())})}
function loadBible(id){return bibleWaits[id]||(bibleWaits[id]=new Promise((ok,fail)=>{const s=document.createElement('script');s.src=`bible/${id}.js`;s.onload=ok;s.onerror=()=>{delete bibleWaits[id];s.remove();fail()};document.head.appendChild(s)}))}
// Short book names (SBL style) for compact labels, in ntBooks order.
const bibleAbbr=Object.fromEntries(ntBooks.map((b,i)=>[b.id,('Gen|Exod|Lev|Num|Deut|Josh|Judg|Ruth|1 Sam|2 Sam|1 Kgs|2 Kgs|1 Chr|2 Chr|Ezra|Neh|Esth|Job|Ps|Prov|Eccl|Song|Isa|Jer|Lam|Ezek|Dan|Hos|Joel|Amos|Obad|Jonah|Mic|Nah|Hab|Zeph|Hag|Zech|Mal|'
 +'Matt|Mark|Luke|John|Acts|Rom|1 Cor|2 Cor|Gal|Eph|Phil|Col|1 Thess|2 Thess|1 Tim|2 Tim|Titus|Phlm|Heb|Jas|1 Pet|2 Pet|1 John|2 John|3 John|Jude|Rev').split('|')[i]]));
const bibleRef=(book,c,v,abbr)=>{const b=ntBookById[book],n=abbr?bibleAbbr[book]:b.id==='psalms'?'Psalm':b.name;return b.chapters===1?`${n} ${v}`:`${n} ${c}:${v}`};
const bibleVerseHTML=t=>esc(t).replace(/\bLORD\b/g,'<span class="sc">Lord</span>').replace(/\bGOD\b/g,'<span class="sc">God</span>');
// A run of verse text starting at offset o, with the parts inside the verse's quotation ranges q ([start, end]) in small caps.
const bibleQuoteHTML=(s,o,q)=>{if(!q)return bibleVerseHTML(s);let out='',i=0;
 for(const [a,b] of q){const x=Math.max(a-o,i),y=Math.min(b-o,s.length);if(y<=x)continue;out+=bibleVerseHTML(s.slice(i,x))+`<span class="oq">${bibleVerseHTML(s.slice(x,y))}</span>`;i=y}
 return out+bibleVerseHTML(s.slice(i))};
// A verse's connections for the margin column: shared wording first, then by votes, with the rest behind "more".
const BIBLE_SIDE=3;
function bibleSide(v,xr){const ls=[...xr].sort((x,y)=>y[6]-x[6]||y[5]-x[5]),more=ls.length-BIBLE_SIDE;
 return `<span class="xr-col">${ls.slice(0,BIBLE_SIDE).map(l=>`<button class="${l[6]?'q':'e'}" data-xr-open="${l[2]}-${l[3]}|${l[4]}">${esc(bibleRef(l[2],l[3],l[4],true))}</button>`).join('')}${more>0?`<button class="xr-more" data-xrv="${v}">+${more} more</button>`:''}</span>`}
const bibleLetter=n=>(n>=26?bibleLetter(Math.floor(n/26)-1):'')+String.fromCharCode(97+n%26);

/* The chapter as the BSB prints it, one slice of the continuous book reader. Each run of text is a span.t carrying its verse (data-v) and where it starts in
   that verse's text (data-o), so highlights can be stored as [verse, offset] and drawn back onto any layout. */
function bibleChapter(id){const {book:b,c}=chapterParts(id),blocks=bibleBlocks[b.id]?.[c-1];if(!blocks)return '';
 const links={},marks=hlFor(id),fns=bibleFns[id]=[];
 for(const l of bibleLinks[b.id])if(l[0]===c)(links[l[1]]||(links[l[1]]=[])).push(l);
 const quotes={};for(const [qc,qv,a,e] of bibleQuotes[b.id]||[])if(qc===c)(quotes[qv]||(quotes[qv]=[])).push([a,e]);
 let v=0,xn=0,n=0;const at={};
 const text=s=>{const o=at[v]||0;at[v]=o+s.length;return `<span class="t" data-v="${v}" data-o="${o}">${hlSegment(marks,v,o,s,quotes[v])}</span>`};
 const item=x=>{if(typeof x==='string')return text(x);
  if(typeof x==='number'){v=x;const xr=links[v];n+=xr?xr.length:0;
   return xr?`<span class="vm">${bibleSide(v,xr)}<sup class="vn" id="v-${id}-${v}">${v}</sup><button class="xr-mark ${xr.some(l=>l[6])?'q':'e'}" data-xrv="${v}" aria-label="${xr.length} connection${xr.length>1?'s':''} for verse ${v}">${bibleLetter(xn++)}</button></span>`:`<sup class="vn" id="v-${id}-${v}">${v}</sup>`}
  fns.push(x[0]);return `<button class="fn-mark" data-fn="${fns.length-1}" aria-label="Footnote ${fns.length}">${fns.length}</button>`};
 const body=blocks.map(([kind,...items])=>{
  if(kind==='b')return '<div class="bible-b"></div>';
  if(kind==='s1')return `<h4 class="bible-head">${esc(items[0])}</h4>`;
  if(kind==='s2')return `<h5 class="bible-sub">${esc(items[0])}</h5>`;
  if(kind==='r')return `<p class="bible-par"><span class="par-k">Also in</span>${items[0].split(/;\s*/).map(r=>`<a href="${bible(r)}">${esc(r)}</a>`).join('; ')}</p>`;
  if(kind==='ms'||kind==='mr'||kind==='qa')return `<p class="bible-${kind}">${esc(items[0])}</p>`;
  return `<p class="bl ${kind}">${items.map(item).join('')}</p>`}).join('');
 return `<div class="bible-text" data-ch="${id}">${body}</div>${marks.length?hlListHTML(id):''}`}
// The reading aids and credit, shown once at the top and foot of a book. The aids count what is in the book's file, so
// bibleBookSlot draws them again once it has loaded.
function bibleKey(book){const n=bibleLinks[book]?.length||0,other=otBookIds.has(book)?'New':'Old',fns=bibleBlocks[book]?.some(ch=>ch.some(bl=>bl.some(x=>Array.isArray(x))));
 return `<div data-key-book="${book}">${n||fns?`<p class="bible-key">${n?`<span><b class="xr-mark q">a</b>${n} ${other} Testament connection${n>1?'s':''}</span>`:''}${fns?`<span><b class="fn-mark">1</b>Translators’ notes</span>`:''}</p>`:''}</div>`}
const bibleFoot=book=>`<p class="bible-foot">Berean Standard Bible, public domain. Connections from <a href="connections.html#${encodeURIComponent(bibleConnCode(book))}" target="_blank" rel="noopener">Connecting Scripture ↗</a>, based on OpenBible.info cross references.</p>`;
// Connecting Scripture names books by OSIS code.
const bibleConnCode=id=>'Gen Exod Lev Num Deut Josh Judg Ruth 1Sam 2Sam 1Kgs 2Kgs 1Chr 2Chr Ezra Neh Esth Job Ps Prov Eccl Song Isa Jer Lam Ezek Dan Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Matt Mark Luke John Acts Rom 1Cor 2Cor Gal Eph Phil Col 1Thess 2Thess 1Tim 2Tim Titus Phlm Heb Jas 1Pet 2Pet 1John 2John 3John Jude Rev'.split(' ')[ntBooks.findIndex(b=>b.id===id)];

// Placeholder markup for the book reader; fills itself in once the book's file has loaded.
function bibleBookSlot(book,html){
 if(!bibleBlocks[book])loadBible(book).then(()=>{const el=document.querySelector(`.reader-chapters[data-book="${book}"]`);if(!el)return;el.innerHTML=html();const key=document.querySelector(`[data-key-book="${book}"]`);if(key)key.outerHTML=bibleKey(book);readerSettle(false);showVerse(state.chapter)},
  ()=>{const el=document.querySelector(`.reader-chapters[data-book="${book}"]`);if(el)el.innerHTML='<p class="view-note">The text could not load. Keep the bible folder next to this page and reload.</p>'});
 else setTimeout(()=>showVerse(state.chapter));
 return `<div class="reader-chapters" data-book="${book}">${bibleBlocks[book]?html():'<p class="view-note">Loading the text…</p>'}</div>`}
function fillBible(id){const el=document.querySelector(`.bible[data-bible="${id}"]`);if(el){el.innerHTML=bibleChapter(id);showVerse(id)}}
function showVerse(id){if(!bibleVerse||bibleVerse[0]!==id)return;const v=bibleVerse[1],el=document.getElementById(`v-${id}-${v}`);bibleVerse=null;if(!el)return;
 el.scrollIntoView({block:'center'});document.querySelectorAll(`.bible[data-bible="${id}"] .t[data-v="${v}"]`).forEach(t=>{t.classList.remove('flash');void t.offsetWidth;t.classList.add('flash')})}

/* One popover at a time beside a mark in the text: a verse's connections, or a translators' note. */
function biblePop(mark,html){bibleClosePop();const box=mark.closest('.bible'),pop=document.createElement('div');pop.className='bpop';pop.innerHTML=html;box.append(pop);
 const B=box.getBoundingClientRect(),r=mark.getBoundingClientRect(),w=Math.min(380,B.width);pop.style.width=w+'px';
 pop.style.left=Math.max(0,Math.min(r.left-B.left-24,B.width-w))+'px';pop.style.top=(r.bottom-B.top+8)+'px';mark.classList.add('on');return pop}
function bibleClosePop(){document.querySelectorAll('.bpop').forEach(p=>p.remove());document.querySelectorAll('.xr-mark.on,.xr-more.on,.fn-mark.on').forEach(m=>m.classList.remove('on'))}
async function openConnections(mark){if(mark.classList.contains('on'))return bibleClosePop();
 const id=mark.closest('.bible').dataset.bible,{book:b,c}=chapterParts(id),v=+mark.dataset.xrv;
 const xr=bibleLinks[b.id].filter(l=>l[0]===c&&l[1]===v).sort((x,y)=>y[6]-x[6]||y[5]-x[5]);
 const pop=biblePop(mark,`<div class="bpop-head"><b>${esc(bibleRef(b.id,c,v))}</b><small>${otBookIds.has(b.id)?'In the New Testament':'In the Old Testament'}</small></div>${xr.map(l=>`<div class="bpop-item"><div class="bpop-ref"><button data-xr-open="${l[2]}-${l[3]}|${l[4]}">${esc(bibleRef(l[2],l[3],l[4]))}</button><small>${l[6]?'Shared wording':'Thematic link'} · ${l[5]} reader votes</small></div><p data-xr-text="${l[2]}|${l[3]}|${l[4]}">…</p></div>`).join('')}`);
 await Promise.all([...new Set(xr.map(l=>l[2]))].map(k=>loadBible(k).catch(()=>{})));
 pop.querySelectorAll('[data-xr-text]').forEach(p=>{const [k,cc,vv]=p.dataset.xrText.split('|');p.innerHTML=bibleVerseHTML(bibleText[k]?.[cc-1]?.[vv-1]||'The text could not load.')})}
function openFootnote(mark){if(mark.classList.contains('on'))return bibleClosePop();const id=mark.closest('.bible').dataset.bible;
 const pop=biblePop(mark,`<div class="bpop-head"><b>Note ${+mark.dataset.fn+1}</b><small>Berean Standard Bible</small></div><p class="bpop-fn">${bibleFns[id][mark.dataset.fn]}</p>`);
 pop.querySelectorAll('a.fn-ref').forEach(a=>a.href=bible(a.textContent))}

document.addEventListener('click',e=>{const t=e.target.closest('[data-xrv],[data-fn],[data-xr-open],[data-verse-jump]');
 if(!t){if(!e.target.closest('.bpop'))bibleClosePop();return}
 if(t.dataset.xrv)return openConnections(t);
 if(t.dataset.fn)return openFootnote(t);
 if(t.dataset.xrOpen){const [id,v]=t.dataset.xrOpen.split('|');bibleVerse=[id,+v];paneOpen=true;return linkState({view:'study',chapter:id,place:'',mapEvent:''})}
 const ch=t.dataset.verseCh||state.chapter,el=document.getElementById(`v-${ch}-${t.dataset.verseJump}`);if(!el)return;e.preventDefault();bibleVerse=[ch,+t.dataset.verseJump];showVerse(ch)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')bibleClosePop()});

/* Every Scripture reference on the site links here (nav.js builds the links). Inside the app a reference opens the
   reader at its verse; resource pages framed in the app (or in a study panel) send theirs up as a message. */
window.stOpenBible=hash=>{const h=new URLSearchParams(hash),id=h.get('chapter');paneOpen=true;document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 if(!ntChapterIds.includes(id))return linkState({view:'study',place:'',mapEvent:''});
 bibleVerse=+h.get('verse')?[id,+h.get('verse')]:null;linkState({view:'study',chapter:id,place:'',mapEvent:''})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#view=study"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();stOpenHash(a.getAttribute('href').slice(1))});
addEventListener('message',e=>{const f=[...document.querySelectorAll('.dives-frame iframe,.cmp-frame')].find(x=>e.source===x.contentWindow);if(f&&typeof e.data?.stGo==='string'&&/^view=study(&|$)/.test(e.data.stGo))stOpenBible(e.data.stGo)});
