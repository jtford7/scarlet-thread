# Scarlet Thread

A Bible study tool that follows the "scarlet thread" of redemption through Scripture.

**Live:** https://scarlet-thread.jtford727.workers.dev

## What it does

- **Reader:** the full Berean Standard Bible (public domain), with headings, poetry and footnotes. It shows connections from the Old Testament to the New, and puts New Testament quotes of the Old in small caps.
- **Study notes:** the Tyndale Open Study Notes (CC BY-SA 4.0), plus word studies and chapter notes for all 66 books.
- **Reference pages:** people and family trees, a timeline, event maps by biblical period, topics, theologians, church history, apologetics, and the Gospels side by side.
- **Highlights and notes:** saved in the browser, and synced to an account for readers who sign in with Google.

## Layout

- `source/`: the app's source.
- `tools/`: Python build scripts. `tools/build.py` builds the single-file app and `site/`.
- `site/`: the built files that get published.
- `worker/`: a Cloudflare Worker that serves `site/` and `/api/*`. The API handles Google OAuth, sessions, note sync, export and account deletion, backed by D1.
- `README.txt`: detailed editing notes.

## Tech stack

Vanilla HTML, CSS and JavaScript, Python build scripts, Cloudflare Workers and D1, and Google OAuth.

## Run it

Open `Scarlet-Thread.html` directly, or run the Worker locally:

```bash
cd worker
npm install
cp .dev.vars.example .dev.vars
npm run db:local
npm run dev
```

The downloaded data folders `tools/tyndale-data/` and `tools/xref-data/` aren't committed. The build scripts in `tools/` fetch them.

## How AI was used

AI coding agents (Claude Code) built it. Jacob set the theology, content and design, and reviewed the study material.
