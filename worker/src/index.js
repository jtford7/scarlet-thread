/* Scarlet Thread's backend on Cloudflare Workers: serves the built site (../site, gathered by tools/build.py)
   and answers /api/* for accounts.

   Sign-in is Google OAuth (authorization code + PKCE), checked here on the server; a session is a random token in an
   HttpOnly cookie whose SHA-256 hash is kept in D1. Facebook and emailed sign-in links will be added the same way, as
   more rows in `identities`.

   Routes
     GET    /api/me                      who is signed in, their plan, and which features they can use
     GET    /api/auth/google?return=/…   starts Google sign-in, then comes back to that page
     GET    /api/auth/google/callback
     POST   /api/auth/signout
     GET    /api/annotations             the account's highlights and notes
     POST   /api/annotations/sync        {items, deleted:[{id,u}]} merged in (newest edit wins); returns the full list
     POST   /api/positions/sync          {items:[{topic,view,u}]} My positions on Compare Traditions, merged the same way
     GET    /api/account/export          everything stored for the account, as a JSON download
     DELETE /api/account                 deletes the account and all of its data
     GET    /api/auth/dev?name=…         local testing only: signs in without Google (DEV_LOGIN=1 on localhost)

   Secrets (wrangler secret put, or .dev.vars locally): GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET. */

const SESSION_COOKIE = 'st_session', OAUTH_COOKIE = 'st_oauth';
const SESSION_DAYS = 30, DAY = 864e5;
const MAX_ITEMS = 5000, MAX_ITEM_BYTES = 20000;

/* Every paid or limited feature asks here, so turning on the paywall is a change to this one function.
   Free: bookmarks, resume reading, highlights, basic notes, reading plans.
   Paid (once Stripe is connected): lessonBuilder, export, unlimitedNotes, groups, positions (marking your own views on
   Compare Traditions and matching them to theologians). Until then everyone has everything. */
const FEATURES = ['highlights', 'notes', 'sync', 'readingPlans', 'lessonBuilder', 'export', 'unlimitedNotes', 'groups', 'positions'];
function canUse(user, feature) {
  return true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // The single-file app is the site's front page.
    if (url.pathname === '/' || url.pathname === '/index.html')
      return env.ASSETS.fetch(new Request(new URL('/Scarlet-Thread', url), request));
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      return await api(request, env, url);
    } catch (e) {
      console.error(e);
      return json({ error: 'Something went wrong on our side.' }, 500);
    }
  }
};

async function api(request, env, url) {
  const path = url.pathname, method = request.method;
  // Changes must come from the site itself (SameSite=Lax already keeps the cookie off other sites' POSTs).
  if (method !== 'GET' && request.headers.get('Origin') !== url.origin) return json({ error: 'Bad origin' }, 403);

  if (path === '/api/auth/google' && method === 'GET') return googleStart(env, url);
  if (path === '/api/auth/google/callback' && method === 'GET') return googleCallback(request, env, url);
  if (path === '/api/auth/dev' && method === 'GET') return devSignIn(env, url);

  const user = await currentUser(request, env);
  if (path === '/api/me' && method === 'GET') {
    if (!user) return json({ user: null });
    const features = Object.fromEntries(FEATURES.map(f => [f, canUse(user, f)]));
    return json({ user: { id: user.id, name: user.name, email: user.email, picture: user.picture, plan: user.plan }, features });
  }
  if (path === '/api/auth/signout' && method === 'POST') {
    const token = cookie(request, SESSION_COOKIE);
    if (token) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(token)).run();
    return json({ ok: true }, 200, { 'Set-Cookie': setCookie(url, SESSION_COOKIE, '', 0) });
  }

  if (!user) return json({ error: 'Not signed in' }, 401);
  if (path === '/api/annotations' && method === 'GET') return json({ items: await annotations(env, user.id) });
  if (path === '/api/annotations/sync' && method === 'POST') {
    if (!canUse(user, 'sync')) return json({ error: 'Sync is not part of your plan' }, 403);
    return syncAnnotations(request, env, user);
  }
  if (path === '/api/positions/sync' && method === 'POST') {
    if (!canUse(user, 'positions')) return json({ error: 'My positions is not part of your plan' }, 403);
    return syncPositions(request, env, user);
  }
  if (path === '/api/account/export' && method === 'GET') {
    const data = {
      exported: new Date().toISOString(),
      account: { name: user.name, email: user.email, plan: user.plan, created: new Date(user.created_at).toISOString() },
      signIn: (await env.DB.prepare('SELECT provider, created_at FROM identities WHERE user_id = ?').bind(user.id).all()).results
        .map(r => ({ provider: r.provider, linked: new Date(r.created_at).toISOString() })),
      highlightsAndNotes: await annotations(env, user.id),
      myPositions: (await positions(env, user.id)).filter(p => p.view).map(p => ({ topic: p.topic, view: p.view, updated: new Date(p.u).toISOString() }))
    };
    return new Response(JSON.stringify(data, null, 2), { headers: {
      'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'Content-Disposition': `attachment; filename="scarlet-thread-${new Date().toISOString().slice(0, 10)}.json"` } });
  }
  if (path === '/api/account' && method === 'DELETE') {
    await env.DB.batch(['annotations', 'positions', 'sessions', 'identities'].map(t => env.DB.prepare(`DELETE FROM ${t} WHERE user_id = ?`).bind(user.id))
      .concat(env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id)));
    return json({ ok: true }, 200, { 'Set-Cookie': setCookie(url, SESSION_COOKIE, '', 0) });
  }
  return json({ error: 'Not found' }, 404);
}

/* ---------- Google sign-in ---------- */

async function googleStart(env, url) {
  if (!env.GOOGLE_CLIENT_ID) return redirect(signInNote(safeReturn(url.searchParams.get('return')), 'unavailable'));
  const state = randomToken(), verifier = randomToken(32);
  const auth = new URL('https://accounts.google.com/o/oauth2/v2/auth');
  auth.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID, redirect_uri: url.origin + '/api/auth/google/callback', response_type: 'code',
    scope: 'openid email profile', state, code_challenge: await sha256(verifier, 'base64url'), code_challenge_method: 'S256',
    prompt: 'select_account'
  });
  const pending = JSON.stringify({ state, verifier, ret: safeReturn(url.searchParams.get('return')) });
  return redirect(auth.href, setCookie(url, OAUTH_COOKIE, pending, 600, '/api/auth/'));
}

async function googleCallback(request, env, url) {
  let pending = null;
  try { pending = JSON.parse(cookie(request, OAUTH_COOKIE) || ''); } catch {}
  const clear = setCookie(url, OAUTH_COOKIE, '', 0, '/api/auth/');
  const fail = msg => redirect(signInNote(pending?.ret || '/', msg), clear);
  if (!pending || url.searchParams.get('state') !== pending.state) return fail('expired');
  if (url.searchParams.get('error')) return fail('cancelled');

  const token = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code: url.searchParams.get('code') || '', client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET,
      redirect_uri: url.origin + '/api/auth/google/callback', grant_type: 'authorization_code', code_verifier: pending.verifier
    })
  }).then(r => r.json());
  if (!token.access_token) { console.error('Google token exchange', token.error); return fail('failed'); }
  // Asked straight from Google over TLS with the token we just received, so it needs no further signature check.
  const profile = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: 'Bearer ' + token.access_token } }).then(r => r.json());
  if (!profile.sub) return fail('failed');

  const user = await findOrCreateUser(env, 'google', profile.sub, {
    email: profile.email_verified ? profile.email : null, name: profile.name || profile.given_name || null, picture: profile.picture || null });
  return redirect(pending.ret, [clear, await startSession(env, url, user.id)]);
}

// Local testing without Google: only when DEV_LOGIN=1 (set in .dev.vars, never in production) and only on localhost.
async function devSignIn(env, url) {
  if (env.DEV_LOGIN !== '1' || !['localhost', '127.0.0.1'].includes(url.hostname)) return json({ error: 'Not found' }, 404);
  const name = (url.searchParams.get('name') || 'Test Reader').slice(0, 60);
  const user = await findOrCreateUser(env, 'dev', name.toLowerCase(), { email: null, name, picture: null });
  return redirect(safeReturn(url.searchParams.get('return')), await startSession(env, url, user.id));
}

/* ---------- users and sessions ---------- */

async function findOrCreateUser(env, provider, subject, profile) {
  const found = await env.DB.prepare('SELECT u.* FROM identities i JOIN users u ON u.id = i.user_id WHERE i.provider = ? AND i.subject = ?')
    .bind(provider, subject).first();
  if (found) {
    // Keep the name and picture current with the provider; keep a known email if the provider stops sharing one.
    await env.DB.prepare('UPDATE users SET name = ?, picture = ?, email = COALESCE(?, email) WHERE id = ?')
      .bind(profile.name, profile.picture, profile.email, found.id).run();
    return found;
  }
  const id = crypto.randomUUID(), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO users (id, email, name, picture, created_at) VALUES (?, ?, ?, ?, ?)')
      .bind(id, profile.email, profile.name, profile.picture, now),
    env.DB.prepare('INSERT INTO identities (provider, subject, user_id, created_at) VALUES (?, ?, ?, ?)').bind(provider, subject, id, now)
  ]);
  return { id };
}

async function startSession(env, url, userId) {
  const token = randomToken(32), now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, created_at, expires_at) VALUES (?, ?, ?, ?)')
      .bind(await sha256(token), userId, now, now + SESSION_DAYS * DAY),
    // Tidy up this person's expired sessions while we are here.
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ? AND expires_at < ?').bind(userId, now)
  ]);
  return setCookie(url, SESSION_COOKIE, token, SESSION_DAYS * 86400);
}

async function currentUser(request, env) {
  const token = cookie(request, SESSION_COOKIE);
  if (!token) return null;
  return env.DB.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?')
    .bind(await sha256(token), Date.now()).first();
}

/* ---------- highlights and notes ---------- */

async function annotations(env, userId) {
  const { results } = await env.DB.prepare('SELECT data FROM annotations WHERE user_id = ? AND deleted = 0').bind(userId).all();
  return results.map(r => JSON.parse(r.data));
}

async function syncAnnotations(request, env, user) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
  const items = Array.isArray(body.items) ? body.items : [], deleted = Array.isArray(body.deleted) ? body.deleted : [];
  if (items.length + deleted.length > MAX_ITEMS) return json({ error: 'Too many items in one sync' }, 413);
  const okId = id => typeof id === 'string' && /^[\w-]{1,40}$/.test(id), okTime = u => Number.isFinite(u) && u > 0;
  const stmts = [];
  for (const a of items) {
    if (!a || !okId(a.id) || !okTime(a.u) || typeof a.ch !== 'string') continue;
    const data = JSON.stringify(a);
    if (data.length > MAX_ITEM_BYTES) continue;
    stmts.push(env.DB.prepare(`INSERT INTO annotations (user_id, id, data, updated_at, deleted) VALUES (?, ?, ?, ?, 0)
      ON CONFLICT (user_id, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, deleted = 0
      WHERE excluded.updated_at > annotations.updated_at`).bind(user.id, a.id, data, a.u));
  }
  for (const d of deleted) {
    if (!d || !okId(d.id) || !okTime(d.u)) continue;
    stmts.push(env.DB.prepare(`INSERT INTO annotations (user_id, id, data, updated_at, deleted) VALUES (?, ?, NULL, ?, 1)
      ON CONFLICT (user_id, id) DO UPDATE SET data = NULL, updated_at = excluded.updated_at, deleted = 1
      WHERE excluded.updated_at >= annotations.updated_at`).bind(user.id, d.id, d.u));
  }
  for (let i = 0; i < stmts.length; i += 100) await env.DB.batch(stmts.slice(i, i + 100));
  return json({ items: await annotations(env, user.id) });
}

// My positions: one row per topic; view '' means the reader cleared it (kept so an older choice elsewhere cannot return).
async function positions(env, userId) {
  const { results } = await env.DB.prepare('SELECT topic, view, updated_at AS u FROM positions WHERE user_id = ?').bind(userId).all();
  return results;
}

async function syncPositions(request, env, user) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Bad JSON' }, 400); }
  const items = Array.isArray(body.items) ? body.items : [];
  if (items.length > 500) return json({ error: 'Too many items in one sync' }, 413);
  const okId = s => typeof s === 'string' && /^[\w-]{0,40}$/.test(s);
  const stmts = items.filter(p => p && p.topic && okId(p.topic) && okId(p.view) && Number.isFinite(p.u) && p.u > 0)
    .map(p => env.DB.prepare(`INSERT INTO positions (user_id, topic, view, updated_at) VALUES (?, ?, ?, ?)
      ON CONFLICT (user_id, topic) DO UPDATE SET view = excluded.view, updated_at = excluded.updated_at
      WHERE excluded.updated_at > positions.updated_at`).bind(user.id, p.topic, p.view, p.u));
  for (let i = 0; i < stmts.length; i += 100) await env.DB.batch(stmts.slice(i, i + 100));
  return json({ items: await positions(env, user.id) });
}

/* ---------- helpers ---------- */

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } });
}

function redirect(to, cookies = []) {
  const h = new Headers({ Location: to, 'Cache-Control': 'no-store' });
  for (const c of [].concat(cookies)) h.append('Set-Cookie', c);
  return new Response(null, { status: 302, headers: h });
}

function cookie(request, name) {
  const m = (request.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : null;
}

function setCookie(url, name, value, maxAge, path = '/') {
  return `${name}=${encodeURIComponent(value)}; Path=${path}; Max-Age=${maxAge}; HttpOnly; SameSite=Lax` + (url.protocol === 'https:' ? '; Secure' : '');
}

// Only a page on this site: a path that starts with one slash.
function safeReturn(ret) {
  return typeof ret === 'string' && /^\/(?![\/\\])/.test(ret) ? ret : '/';
}

// Tells the page why sign-in did not finish (?signin=expired|cancelled|failed), keeping its #view=… hash.
function signInNote(ret, reason) {
  const [page, hash] = ret.split(/#(.*)/s);
  return page + (page.includes('?') ? '&' : '?') + 'signin=' + reason + (hash ? '#' + hash : '');
}

function randomToken(bytes = 16) {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)));
}

async function sha256(text, encoding = 'hex') {
  const buf = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  return encoding === 'hex' ? [...buf].map(b => b.toString(16).padStart(2, '0')).join('') : b64url(buf);
}

function b64url(buf) {
  return btoa(String.fromCharCode(...buf)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
