/* Accounts: the account button in the header, signing in with Google, and keeping highlights and notes (notes.js) in
   sync with the account. The server side is worker/src/index.js. Where there is no such server (the single-file app
   opened from disk, or a plain file server), /api/me does not answer, the button stays hidden, and notes stay in the
   browser as before.

   Signed in, the notes store switches to that account's copy in this browser (st-annotations:<user id>). Each save
   sends the whole list to the server shortly after, with markers for deleted items (st-annotations-deleted:<user id>);
   the server keeps the newest edit of each item and returns the merged list. Anything saved before signing in is
   folded into the account the first time. Signing out removes the account's copy from this browser. */
const stAccount={user:null,features:{},
 // What this reader may use. The server decides once someone is signed in (canUse in worker/src/index.js).
 canUse(f){return this.user?this.features[f]!==false:true}};
const acctDelKey=()=>'st-annotations-deleted:'+hlStore.user;
const acctGet=k=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return []}};
const acctSet=(k,v)=>{try{v.length?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k)}catch{}};
let acctKnown=new Set(),acctQuiet=false,acctTimer=0,acctBusy=false,acctAgain=false;
const acctSaveQuiet=()=>{acctQuiet=true;hlStore.save();acctQuiet=false};

// Saves made while signed in: note which items went away, then sync once the edits settle.
hlStore.onsave=()=>{if(!stAccount.user||acctQuiet)return;const now=Date.now(),ids=new Set(hlStore.all().map(a=>a.id)),del=acctGet(acctDelKey());
 for(const id of acctKnown)if(!ids.has(id))del.push({id,u:now});acctKnown=ids;acctSet(acctDelKey(),del);
 clearTimeout(acctTimer);acctTimer=setTimeout(acctSync,1200)};

/* My positions (posStore in theology.js) sync the same way, as one small map: the whole map goes up shortly after each
   change and the newest choice for each topic wins. A cleared choice stays in the map as '' so the clearing syncs too. */
let posTimer=0;
const posLocal=()=>{try{return JSON.parse(localStorage.getItem('st-positions:local')||'{}')}catch{return {}}};
const posMerge=(a,b)=>{const m={...a};for(const [t,x] of Object.entries(b))if(!m[t]||m[t].u<x.u)m[t]=x;return m};
const posSaveQuiet=()=>{acctQuiet=true;posStore.save();acctQuiet=false};
posStore.onsave=()=>{if(!stAccount.user||acctQuiet)return;clearTimeout(posTimer);posTimer=setTimeout(posSync,1200)};
async function posSync(leaving){clearTimeout(posTimer);if(!stAccount.user||!stAccount.canUse('positions'))return;const before=JSON.stringify(posStore.all());
 try{const r=await fetch('/api/positions/sync',{method:'POST',keepalive:!!leaving,headers:{'Content-Type':'application/json'},
   body:JSON.stringify({items:Object.entries(posStore.all()).map(([topic,x])=>({topic,view:x.v,u:x.u}))})});
  if(r.status===401)return acctSignedOut(true);if(!r.ok)throw new Error(r.status);
  const {items}=await r.json();posStore.map=posMerge(posStore.all(),Object.fromEntries(items.map(x=>[x.topic,{v:x.view,u:x.u}])));posSaveQuiet();
  try{localStorage.removeItem('st-positions:local')}catch{}posStore.status='Saved to your account.';
  // Choices from another device: redraw the theology page unless the reader is typing in its filter.
  if(JSON.stringify(posStore.map)!==before&&state.view==='theology'&&document.activeElement?.id!=='theo-filter')theoRedraw()}
 catch{posStore.status='Saved in this browser. It will sync to your account when the connection is back.'}}

function acctUse(user){stAccount.user=user;hlStore.user=user.id;hlStore.items=null;hlStore.status='Saved to your account.';
 posStore.user=user.id;posStore.map=null;posStore.status='Saved to your account.';const lp=posLocal();if(Object.keys(lp).length){posStore.map=posMerge(posStore.all(),lp);posSaveQuiet()}
 // Fold in what was saved before signing in; it leaves the browser's signed-out copy once the server has it.
 const local=acctGet('st-annotations:local');if(local.length){const map=new Map(hlStore.all().map(a=>[a.id,a]));
  for(const a of local)if(!map.has(a.id)||map.get(a.id).u<a.u)map.set(a.id,a);hlStore.items=[...map.values()];acctSaveQuiet()}
 acctKnown=new Set(hlStore.all().map(a=>a.id))}

async function acctSync(leaving){clearTimeout(acctTimer);if(!stAccount.user)return;if(acctBusy){acctAgain=true;return}acctBusy=true;
 const deleted=acctGet(acctDelKey()),hadLocal=!!acctGet('st-annotations:local').length,sent=new Map(hlStore.all().map(a=>[a.id,JSON.stringify(a)]));
 try{const r=await fetch('/api/annotations/sync',{method:'POST',keepalive:!!leaving,headers:{'Content-Type':'application/json'},
   body:JSON.stringify({items:hlStore.all(),deleted})});
  if(r.status===401)return acctSignedOut(true);if(!r.ok)throw new Error(r.status);
  const {items}=await r.json(),map=new Map(items.map(a=>[a.id,a]));
  // Keep anything edited or removed while the request was out; it goes up with the next sync.
  const edited=hlStore.all().filter(a=>sent.get(a.id)!==JSON.stringify(a)),late=acctGet(acctDelKey()).slice(deleted.length);
  for(const a of edited)map.set(a.id,a);for(const d of late)map.delete(d.id);
  hlStore.items=[...map.values()];acctSaveQuiet();acctSet(acctDelKey(),late);acctKnown=new Set(map.keys());
  if(hadLocal)try{localStorage.removeItem('st-annotations:local')}catch{}
  hlStore.status='Saved to your account.';acctRefresh();if(edited.length||late.length)acctAgain=true}
 catch{hlStore.status='Saved in this browser. It will sync to your account when the connection is back.'}
 finally{acctBusy=false;if(acctAgain){acctAgain=false;acctTimer=setTimeout(acctSync,1200)}}}

// Redraws open chapters with the synced highlights, unless the reader is in the middle of marking or writing.
function acctRefresh(){if(document.querySelector('.hl-bar,.hl-editor'))return;
 document.querySelectorAll('.bible[data-bible]').forEach(b=>{if(b.querySelector('.bible-text'))b.innerHTML=bibleChapter(b.dataset.bible)})}

function acctSignedOut(expired){const id=hlStore.user;stAccount.user=null;stAccount.features={};
 try{localStorage.removeItem('st-annotations:'+id);localStorage.removeItem('st-annotations-deleted:'+id)}catch{}
 hlStore.user='local';hlStore.items=null;hlStore.status='Saved in this browser.';acctKnown=new Set();
 try{localStorage.removeItem('st-positions:'+id)}catch{}posStore.user='local';posStore.map=null;posStore.status='Saved in this browser.';
 acctRender();acctRefresh();if(state.view==='theology')theoRedraw();
 if(expired)toast('You were signed out. Sign in again to sync your notes.')}

/* ---------- the account button and its menu ---------- */
const ACCT_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.8-3.9 3.8-6 7.5-6s6.7 2.1 7.5 6"/></svg>';
const ACCT_GOOGLE='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.2C12.5 13.6 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.2z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.5 0 20.1 0 24s1 7.5 2.7 10.8l7.8-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.8l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>';
const acctBtn=()=>document.getElementById('account');
function acctRender(){const b=acctBtn();if(!b)return;const u=stAccount.user;b.hidden=false;
 b.setAttribute('aria-label',u?`Account: ${u.name||u.email||'signed in'}`:'Sign in');b.classList.toggle('signed-in',!!u);
 b.innerHTML=u?(u.picture?`<img src="${esc(u.picture)}" alt="" referrerpolicy="no-referrer">`:`<span>${esc((u.name||u.email||'?').trim()[0].toUpperCase())}</span>`):ACCT_ICON;
 const img=b.querySelector('img');if(img)img.onerror=()=>{img.replaceWith(Object.assign(document.createElement('span'),{textContent:(u.name||'?')[0].toUpperCase()}))};
 if(document.querySelector('.acct-menu'))acctMenu(true)}

function acctMenu(open,note){document.querySelector('.acct-menu')?.remove();const b=acctBtn();b.setAttribute('aria-expanded',!!open);if(!open)return;
 const u=stAccount.user,m=document.createElement('div');m.className='acct-menu';m.setAttribute('role','dialog');m.setAttribute('aria-label',u?'Your account':'Sign in');
 m.innerHTML=(note?`<p class="acct-note" role="alert">${esc(note)}</p>`:'')+(u?`
  <div class="acct-who"><b>${esc(u.name||'Signed in')}</b>${u.email?`<small>${esc(u.email)}</small>`:''}</div>
  <p class="acct-line">${u.plan==='free'?'Free plan':esc(u.plan[0].toUpperCase()+u.plan.slice(1))+' plan'} · ${esc(hlStore.status)}</p>
  <div class="acct-acts"><a class="ghost-button" href="/api/account/export" download>Download my data</a><button class="ghost-button" data-acct-signout>Sign out</button></div>
  <button class="acct-del" data-acct-delete>Delete account…</button>`:`
  <h4>Sign in</h4><p>Keep your highlights and notes on every device. Reading stays free, with or without an account.</p>
  <button class="acct-google" data-acct-google>${ACCT_GOOGLE}<span>Continue with Google</span></button>
  <p class="acct-fine">Facebook and email sign-in are coming. See how your data is handled in the <a href="privacy.html#accounts">Privacy Policy</a>.</p>`);
 document.body.append(m);const r=b.getBoundingClientRect();
 m.style.top=r.bottom+8+'px';m.style.right=Math.max(8,innerWidth-r.right)+'px';(m.querySelector('button,a')||m).focus()}

function acctConfirmDelete(m){m.innerHTML=`<h4>Delete your account?</h4>
  <p>This deletes your account and every highlight and note saved to it, on every device. It cannot be undone.</p>
  <div class="acct-acts"><a class="ghost-button" href="/api/account/export" download>Download my data first</a></div>
  <div class="acct-acts"><button class="full-button" data-acct-delete-yes>Delete account</button><button class="ghost-button" data-acct-cancel>Cancel</button></div>`;
 m.querySelector('[data-acct-cancel]').focus()}

document.addEventListener('click',async e=>{const t=e.target,m=document.querySelector('.acct-menu');
 if(t.closest('#account'))return acctMenu(!m);
 if(!m)return;if(!t.closest('.acct-menu'))return acctMenu(false);
 if(t.closest('[data-acct-google]'))return location.assign('/api/auth/google?return='+encodeURIComponent(location.pathname+location.search+location.hash));
 if(t.closest('[data-acct-signout]')){await Promise.all([acctSync(),posSync()]);const r=await fetch('/api/auth/signout',{method:'POST'}).catch(()=>null);
  if(!r?.ok)return acctMenu(true,'Could not reach the server to sign out. Please try again.');acctMenu(false);return acctSignedOut()}
 if(t.closest('[data-acct-delete]'))return acctConfirmDelete(m);
 if(t.closest('[data-acct-cancel]'))return acctMenu(true);
 if(t.closest('[data-acct-delete-yes]')){const r=await fetch('/api/account',{method:'DELETE'}).catch(()=>null);
  if(!r?.ok)return acctMenu(true,'The account could not be deleted. Please try again.');acctMenu(false);acctSignedOut();return toast('Your account and its data were deleted.')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.acct-menu')){acctMenu(false);acctBtn().focus()}});
addEventListener('resize',()=>{if(document.querySelector('.acct-menu'))acctMenu(false)});
// Catch up with other devices on return to the tab; send anything waiting when leaving it.
document.addEventListener('visibilitychange',()=>{if(!stAccount.user)return;if(document.visibilityState==='visible'){acctSync();posSync()}else{if(acctTimer)acctSync(true);if(posTimer)posSync(true)}});

(async()=>{if(!/^https?:$/.test(location.protocol))return;let me;
 try{const r=await fetch('/api/me');if(!r.ok||!r.headers.get('Content-Type')?.includes('json'))return;me=await r.json()}catch{return}
 if(me.user){stAccount.features=me.features||{};acctUse(me.user);if(state.view==='theology')theoRedraw()}
 acctRender();if(me.user){acctSync();posSync()}
 // Back from Google without signing in (worker/src/index.js adds ?signin=…).
 const q=new URLSearchParams(location.search),why=q.get('signin');if(why){q.delete('signin');
  history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);
  if(!me.user)acctMenu(true,{cancelled:'Sign-in was cancelled.',unavailable:'Google sign-in is not switched on yet.',expired:'That sign-in took too long. Please try again.'}[why]||'Sign-in did not finish. Please try again.')}})();
