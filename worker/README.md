# Scarlet Thread on Cloudflare

One Cloudflare Worker serves the whole site and the account API:

- **The site:** the `site/` folder, which `python3 tools/build.py` fills with the published pages and data. `source/`, `tools/` and `worker/` are never published. `/` serves `Scarlet-Thread.html`.
- **The API:** `/api/*` in `src/index.js`. It handles Google sign-in, sessions, highlight and note sync, data export, and account deletion.
- **The database:** D1, named `scarlet-thread`. Tables are in `migrations/`.
- **Feature gates:** `canUse(user, feature)` in `src/index.js` returns `true` for everyone until Stripe is connected.

The site's side is `source/account.js` (the account button, sign-in, and sync) and the `onsave` hook in `source/notes.js`.

## Run it locally

```bash
cd worker
npm install
cp .dev.vars.example .dev.vars
npm run db:local
npm run dev
```

Open http://localhost:8787. `npm run dev` serves the built files, so run `python3 tools/build.py` after editing `source/`. The build replaces the `bible/`, `words/` and `tyndale/` folders, which can stop `npm run dev`; start it again if it does.

Without Google keys, sign in for testing at http://localhost:8787/api/auth/dev?name=Test. This works only when `.dev.vars` has `DEV_LOGIN=1`, and only on localhost.

## Set up Google sign-in

1. In [Google Cloud Console](https://console.cloud.google.com/), create a project and open **APIs & Services → OAuth consent screen**. Choose **External**, set the app name to Scarlet Thread, and add the privacy policy and terms URLs. Request only the `openid`, `email` and `profile` scopes.
2. Under **Credentials → Create credentials → OAuth client ID**, choose **Web application** and add these as **Authorized redirect URIs**:
   - `http://localhost:8787/api/auth/google/callback`
   - `https://<your domain>/api/auth/google/callback`
3. Put the client ID and secret in `.dev.vars` for local use. For production, run:

```bash
npx wrangler secret put GOOGLE_CLIENT_ID
```

```bash
npx wrangler secret put GOOGLE_CLIENT_SECRET
```

## First deploy

```bash
npx wrangler login
```

```bash
npx wrangler d1 create scarlet-thread
```

Copy the `database_id` it prints into `wrangler.jsonc`. Then:

```bash
npm run db:remote
```

```bash
npm run deploy
```

Wrangler prints the site's `*.workers.dev` address. Add your own domain under **Workers & Pages → scarlet-thread → Settings → Domains & Routes**.

## Cost

The Workers Free plan covers 100,000 requests a day and 5 GB of D1 storage. Workers Paid is $5 a month and covers far more. Check current limits at https://developers.cloudflare.com/workers/platform/pricing/.
