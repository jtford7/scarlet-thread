/* Map library UI: the period list, the open map's markers and legend, and its detail panel. */
let atlasFilter='',atlasOpen=new Set();
const currentAtlasMap=()=>atlasMapById[state.atlasMap];
const kindOf=k=>{const kind=placeKind[k]||'city';return {base:kind.replace('?',''),uncertain:kind.endsWith('?')}};
function atlasMapKeys(m=currentAtlasMap()){return [...new Set([...m.ev.map(e=>e[1]),...(m.route||[]),...m.ctx])].filter(k=>places[k])}

function atlasLibraryHTML(){const q=atlasFilter.trim(),active=currentAtlasMap();
 const groups=atlasPeriods.map(p=>{const maps=p.maps.map(m=>atlasMapById[m[0]]).filter(m=>searchMatch(q,m.t,m.refs,m.s,...m.ev.map(e=>e[0])));if(!maps.length)return '';const open=q||atlasOpen.has(p.id)||active?.period.id===p.id;
  return `<details class="atlas-period" data-period="${p.id}" ${open?'open':''}><summary>${esc(p.name)}<small>${p.maps.length}</small></summary><ul>${maps.map(m=>`<li><button data-atlas-map="${m.id}" class="${m.id===state.atlasMap?'active':''}">${esc(m.t)}</button></li>`).join('')}</ul></details>`}).join('');
 return `<p>${atlasMaps.length} event maps in ${atlasPeriods.length} periods. Open one to see its places and events on the map.</p><label class="atlas-filter"><span class="visually-hidden">Filter maps</span><input id="atlas-filter" type="search" placeholder="Filter maps…" value="${esc(atlasFilter)}" autocomplete="off"></label><div class="atlas-periods">${groups||'<p class="mini-note">No maps match this filter.</p>'}</div>`}

function bindAtlasLibrary(){const f=$('#atlas-filter');if(f){f.oninput=e=>{atlasFilter=e.target.value;const pos=e.target.selectionStart;$('.explore-panel').innerHTML=exploreContent();bindExplore();const n=$('#atlas-filter');n.focus();n.setSelectionRange(pos,pos)}}
 document.querySelectorAll('.atlas-period').forEach(d=>d.ontoggle=()=>{d.open?atlasOpen.add(d.dataset.period):atlasOpen.delete(d.dataset.period)})}

function openAtlasMap(id){const m=atlasMapById[id];if(!m)return;stopPlayback();guided=false;playActive=false;exploreMode='';atlasOpen.add(m.period.id);
 const layers=new Set([...state.layers.split(','),'cities','labels','roads']);
 Object.assign(state,{atlasMap:id,place:'',mapEvent:'',era:'All Scripture',q:'',border:defaultBorder(m.period.id),owners:'',layers:[...layers].join(',')});
 fitPoints(atlasMapKeys(m));linkState({view:'atlas'})}

const flagPath=(u,hollow)=>`<path class="atlas-flag ${hollow?'hollow':''}" d="M0 0V${-13*u}L${8*u} ${-10.5*u}L0 ${-8*u}" style="stroke-width:${1.3*u}px"/>`;
function atlasSymbol(k,u,minor){const {base,uncertain}=kindOf(k),cls=`atlas-sym ${uncertain?'uncertain':''} ${minor?'minor':''}`,sw=`stroke-width:${1.4*u}px`;
 if(base==='region')return '';
 if(base==='mountain')return `<path class="${cls}" style="${sw}" d="M0 ${-5.5*u}L${5*u} ${3.5*u}H${-5*u}Z"/>`;
 if(base==='pass')return `<path class="${cls} pass" style="stroke-width:${1.6*u}px" d="M${-4.5*u} ${-4*u}Q${-1.5*u} 0 ${-4.5*u} ${4*u}M${4.5*u} ${-4*u}Q${1.5*u} 0 ${4.5*u} ${4*u}"/>`;
 return `<circle class="${cls}" r="${(minor?2.8:3.6)*u}" style="${sw}"/>`}

// Draws the open map's places into the markers layer; returns markup and claims label space in `used`.
function atlasMarkers(unit,used,highlights){const m=currentAtlasMap(),evPlaces=new Map();m.ev.forEach(e=>{const cur=evPlaces.get(e[1]);evPlaces.set(e[1],cur===undefined?!!e[3]:cur&&!!e[3])});
 const onRoute=new Set(m.route||[]),keys=atlasMapKeys(m).sort((a,b)=>(evPlaces.has(b)?2:onRoute.has(b)?1:0)-(evPlaces.has(a)?2:onRoute.has(a)?1:0));let out='';
 for(const k of keys){const v=places[k],[x,y]=coord(v[1],v[2]),{base,uncertain}=kindOf(k),minor=!evPlaces.has(k)&&!onRoute.has(k),focus=highlights.has(k);
  let label='';const name=v[0]+(uncertain&&base!=='region'?'?':''),w=name.length*6.3*unit,h=15*unit;
  const spots=base==='region'?[[0,4,'middle']]:[[8,-8,'start'],[8,16,'start'],[-8,-8,'end'],[-8,16,'end'],[0,-20,'middle']];
  // Event places, route stops, and regions always get a label: if every spot is taken, the first one is used anyway.
  const must=focus||!minor||base==='region',tries=must?[...spots,spots[0]]:spots;
  for(const [i,[dx,dy,anchor]] of tries.entries()){const px=x+dx*unit,py=y+dy*unit,left=anchor==='end'?px-w:anchor==='middle'?px-w/2:px,rect=[left,py-h,left+w,py+3*unit];
   if(i<spots.length&&used.some(r=>rect[0]<r[2]&&rect[2]>r[0]&&rect[1]<r[3]&&rect[3]>r[1]))continue;
   used.push(rect);label=`<text class="place-name ${base==='region'?'atlas-region':''} ${minor?'minor':''}" x="${dx*unit}" y="${dy*unit}" text-anchor="${anchor}" style="font-size:${(base==='region'?11:minor?10.5:12)*unit}px;stroke-width:${3*unit}px">${esc(name)}</text>`;break}
  const flag=evPlaces.has(k)?`<g transform="translate(${3*unit},${-3*unit})">${flagPath(unit,evPlaces.get(k))}</g>`:'';
  out+=`<g class="pin atlas-pin ${focus?'focused':''}" role="button" tabindex="0" aria-label="Explore ${esc(v[0])}" data-pin="${k}" transform="translate(${x},${y})"><title>${esc(v[0])} · ${esc(v[3])}</title>${focus?`<circle class="pin-halo" r="${10*unit}"/>`:''}${atlasSymbol(k,unit,minor)}${flag}${label}</g>`}
 return out}

function atlasRouteHTML(){const m=currentAtlasMap();if(!m.route)return '';return `<path class="atlas-route" d="${geoPath({type:'LineString',coordinates:m.route.filter(k=>places[k]).map(k=>[places[k][1],places[k][2]])})}"><title>${esc(m.t)} · schematic route</title></path>`}

const legendIcon=svg=>`<svg viewBox="-8 -8 16 16" aria-hidden="true">${svg}</svg>`;
function atlasLegendHTML(){const m=currentAtlasMap();
 const rows=[['<path class="atlas-flag" d="M-3 6V-7L5 -4.5L-3 -2" style="stroke-width:1.3px"/>','Event with location'],['<path class="atlas-flag hollow" d="M-3 6V-7L5 -4.5L-3 -2" style="stroke-width:1.3px"/>','Event with uncertain location'],
  ['<circle class="atlas-sym" r="3.6" style="stroke-width:1.4px"/>','City'],['<circle class="atlas-sym minor" r="2.8" style="stroke-width:1.4px"/>','City · less relevant'],['<circle class="atlas-sym uncertain" r="3.6" style="stroke-width:1.4px"/>','City · location uncertain'],
  ['<path class="atlas-sym" style="stroke-width:1.4px" d="M0 -5.5L5 3.5H-5Z"/>','Mountain'],['<path class="atlas-sym uncertain" style="stroke-width:1.4px" d="M0 -5.5L5 3.5H-5Z"/>','Mountain · location uncertain'],
  ['<path class="atlas-sym pass" style="stroke-width:1.6px" d="M-4.5 -4Q-1.5 0 -4.5 4M4.5 -4Q1.5 0 4.5 4"/>','Mountain pass'],['<path class="historic-road" d="M-7 0H7" style="stroke-width:2.5px"/>','Road'],
  ...(m.route?[['<path class="atlas-route" d="M-7 0H7" style="stroke-width:2px"/>','Route · schematic']]:[])];
 return keyBox(rows)}

function atlasMapDetail(){const m=currentAtlasMap(),i=atlasMaps.indexOf(m),prev=atlasMaps[i-1],next=atlasMaps[i+1];
 const extra=m.ctx.filter(k=>!m.ev.some(e=>e[1]===k));
 return `<div class="kicker">${esc(m.period.name)} / Map ${m.period.maps.findIndex(x=>x[0]===m.id)+1} of ${m.period.maps.length}</div><h2>${esc(m.t)}</h2><div class="refs">${refs(m.refs)}</div><p>${esc(m.s)}</p>${chapterChips(m.refs)}
 ${m.ev.length?`<h3>Events on this map</h3><ol class="atlas-events">${m.ev.map(([label,k,ref,u])=>`<li><svg class="atlas-ev-flag" viewBox="-4 -14 12 15" aria-hidden="true">${flagPath(1,!!u)}</svg><div><button class="atlas-ev-place" data-place="${k}">${esc(label)}</button><small>${esc(places[k][0])}${u?' · location uncertain':''}</small>${/^[1-3]?\s?[A-Z][a-z]+ \d/.test(ref)?`<div class="refs">${refs(ref)}</div>`:`<small class="ext-ref">${esc(ref)}</small>`}</div></li>`).join('')}</ol>`:''}
 ${extra.length?`<h3>${m.ev.length?'Also on this map':'Places on this map'}</h3><div class="place-list">${extra.map(k=>`<button data-place="${k}">${esc(places[k][0])}</button>`).join('')}</div>`:''}
 <div class="atlas-pager">${prev?`<button data-atlas-map="${prev.id}" aria-label="Previous map: ${esc(prev.t)}">‹ ${esc(prev.t)}</button>`:'<span></span>'}${next?`<button data-atlas-map="${next.id}" aria-label="Next map: ${esc(next.t)}">${esc(next.t)} ›</button>`:'<span></span>'}</div>
 <button class="full-button" data-share>Copy map link</button><button class="small-button" data-atlas-close>Close map</button>
 <p class="mini-note">Places use approximate coordinates. A question mark or hollow symbol means the site’s identification is uncertain. Routes connect named stops and are not reconstructed paths.</p>`}

const atlasBack=()=>state.atlasMap?`<button class="st-btn st-back atlas-back" data-atlas-map="${state.atlasMap}" title="Back to ${esc(currentAtlasMap().t)}" aria-label="Back to ${esc(currentAtlasMap().t)}"><span class="st-ico" aria-hidden="true">&lt;</span></button>`:'';

// Library links can appear in the explore panel and in the detail panel; one listener serves both.
document.addEventListener('click',e=>{const open=e.target.closest('[data-atlas-map]');if(open){e.preventDefault();if(open.closest('.detail')&&open.dataset.atlasMap===state.atlasMap&&state.place){linkState({place:''});return}openAtlasMap(open.dataset.atlasMap);return}
 if(e.target.closest('[data-atlas-close]')){state.atlasMap='';selectPreset('all')}});
