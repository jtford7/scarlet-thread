/* Printable study sheet: one page per Study chapter for small groups, with the notes, outline, key verse (BSB),
   a map of the chapter's places, its strongest Old/New Testament connections, and discussion questions with room
   to write. Built on demand into #print-sheet; the browser's print dialog prints it or saves it as a PDF. */
// The 7 Arrows of Bible Reading (Donny Mathis and Matt Rogers), as on The Bible page.
const SHEET_ARROWS=['What does this passage say?','What did this passage mean to its original audience?','What does this passage tell us about God?','What does this passage tell us about man?','What does this passage demand of me?','How does this passage change the way I relate to people?','What does this passage prompt me to pray to God?'];

// The chapter's places on land outlines, framed to fit them, with a minimum span so a single town has context.
function sheetMap(keys){const pts=keys.map(k=>[k,...coord(places[k][1],places[k][2])]);if(!pts.length)return '';
 const xs=pts.map(p=>p[1]),ys=pts.map(p=>p[2]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 let w=Math.max(70,(Math.max(...xs)-Math.min(...xs))*1.35+30),h=Math.max(52,(Math.max(...ys)-Math.min(...ys))*1.35+24);if(w/h>4/3)h=w*3/4;else w=h*4/3;
 const vb=[cx-w/2,cy-h/2,w,h],u=w/300,shapes=land?land.features.map(f=>`<path class="${f.properties?.water==='river'?'river':f.properties?.water?'lake':'land'}" d="${geoPath(f.geometry)}"/>`).join(''):'';
 return `<svg class="sheet-map" viewBox="${vb.map(n=>n.toFixed(1)).join(' ')}" role="img" aria-label="Map of places in the chapter"><rect x="${vb[0]}" y="${vb[1]}" width="${w}" height="${h}" class="sea"/>${shapes}
  ${pts.map(([,x,y])=>`<circle cx="${x}" cy="${y}" r="${3*u}"/>`).join('')}${sheetLabels(pts,u)}</svg>`}
// Labels go right of their dot, else left, above, or below, whichever first clears the labels already placed.
function sheetLabels(pts,u){const placed=[],fs=10*u,hit=(a,b)=>a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3];
 return pts.map(([k,x,y])=>{const name=places[k][0],w=name.length*fs*.56,h=fs;
  const spots=[[x+5*u,y+3.5*u,'start'],[x-5*u,y+3.5*u,'end'],[x,y-6*u,'middle'],[x,y+13*u,'middle']].map(([tx,ty,a])=>[tx,ty,a,[a==='start'?tx:a==='end'?tx-w:tx-w/2,ty-h*.85,w,h]]);
  const [tx,ty,a,box]=spots.find(s=>!placed.some(p=>hit(s[3],p)))||spots[0];placed.push(box);
  return `<text x="${tx}" y="${ty}" font-size="${fs}" text-anchor="${a}">${esc(name)}</text>`}).join('')}

// The chapter's strongest links to the other Testament: shared wording first, then reader votes.
function sheetLinks(id){const {book:b,c}=chapterParts(id);return (bibleLinks[b.id]||[]).filter(l=>l[0]===c).sort((x,y)=>y[6]-x[6]||y[5]-x[5]).slice(0,6)
 .map(l=>`<li><b>${bibleRef(b.id,c,l[1],true)}</b> → ${bibleRef(l[2],l[3],l[4],true)}${l[6]?' <i>shared wording</i>':''}</li>`).join('')}

function sheetHTML(id){const {book:b,c}=chapterParts(id),ch=ntStudy[id],L=chapterLinks(id),name=chapterName(id),pl=[...L.places].filter(k=>places[k]),ppl=[...L.people].map(personName).filter(Boolean);
 const key=ch?.k&&parseInt(ch.k),keyText=key?(bibleText[b.id]?.[c-1]||[]).slice(key-1,parseInt(ch.k.split('-')[1]||key)).join(' '):'',other=otBookIds.has(b.id)?'New':'Old',links=sheetLinks(id);
 const qs=[...(ch?.q?[ch.q]:[]),...SHEET_ARROWS];
 return `<div class="sheet${ch?.o.length>10?' dense':''}"><header class="sheet-top"><span>Scarlet Thread · Study sheet</span><span>${esc(b.section)} · ${esc(b.name)}</span></header>
 <h1>${esc(name)}</h1>${ch?`<p class="sheet-sub">${esc(ch.t)}</p>`:''}
 <div class="sheet-cols"><div>
  ${ch?`<p class="sheet-summary">${ch.s}</p>`:''}
  ${ch?`<h2>Outline</h2><ol class="sheet-outline${ch.o.length>10?' long':''}">${ch.o.map(([r,h])=>`<li><span>${c}:${r}</span>${h}</li>`).join('')}</ol>`:''}
  ${keyText?`<h2>Key verse</h2><blockquote>${bibleVerseHTML(keyText)}<cite>${esc(bibleRef(b.id,c,ch.k))} BSB</cite></blockquote>`:''}
 </div><div>
  ${pl.length?`${sheetMap(pl)}<p class="sheet-small"><b>Places:</b> ${pl.map(k=>esc(places[k][0])).join(', ')}</p>`:''}
  ${ppl.length?`<p class="sheet-small"><b>People:</b> ${ppl.map(esc).join(', ')}</p>`:''}
  ${links?`<h2>${other} Testament connections</h2><ul class="sheet-links">${links}</ul>`:''}
 </div></div>
 <h2>Discuss</h2><ol class="sheet-qs">${qs.map((q,i)=>`<li${i===0&&ch?.q?' class="lead"':''}>${q}</li>`).join('')}</ol>
 <footer class="sheet-foot">Read ${esc(name)} together first. Notes are original study aids, not Scripture; Scripture is the Berean Standard Bible (public domain). Questions 2–8 are the 7 Arrows of Bible Reading (Mathis and Rogers).</footer></div>`}

async function printSheet(id){const book=chapterParts(id).book.id;try{await loadBible(book)}catch{}
 let el=document.getElementById('print-sheet');if(!el){el=document.createElement('div');el.id='print-sheet';document.body.append(el)}
 el.innerHTML=sheetHTML(id);window.print()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-print-sheet]');if(b)printSheet(b.dataset.printSheet)});
