Scarlet Thread · Bible Study Tool

Double-click Scarlet-Thread.html to open the app in your browser.
The map and study content work offline. Scripture links, source links, and the web fonts need internet
(without it the app falls back to Georgia and system fonts).

Editing
- Edit the files in source/, then rebuild the single-file app:
    python3 tools/build.py
- Colors and fonts are tokens at the top of source/style.css. Brand files are in brand/.
- The map library (event maps by biblical period) lives in source/atlas-maps.js;
  its added places, symbol kinds, and Old Testament roads are in source/atlas-places.js.
- Old Testament people, events, relationships, and extra places are in source/ot.js (loads after atlas-places.js).
- Family trees on People profiles: every genealogy link (Adam to Jesus through Matthew and Luke, the tribes, priests,
  kings, Herods, New Testament families) is one line in source/lineage.js; ids that match a profile link to it.
- The header search, People and Timeline pages, and their layout live in source/pages.js and source/pages.css.
- Chapter study (all 66 books): books and the cross-linking engine are in source/nt-study.js; chapter notes are in
  source/study-law.js, study-history.js, study-kings.js, study-wisdom.js, study-psalms.js, study-prophets.js,
  study-minor-prophets.js, study-gospels.js, study-acts-paul.js, and study-letters.js (one row per chapter).
- Chapter text in Study is the Berean Standard Bible (public domain), laid out from the BSB's USFM edition with its
  headings, paragraphs, poetry lines, and footnotes, one file per book in source/bible/, each with that book's
  Old-to-New Testament connections and, in the New Testament, the words quoted from the Old (shown in small caps).
  Rebuild it after tools/build_connections.py with
    python3 tools/build_bible.py
  Keep the bible/ folder next to Scarlet-Thread.html; the reader, its connection and footnote popovers, and the outline
  jumps are in source/bible.js. Highlights and notes are in source/notes.js (saved in the reader's browser, and synced
  to their account when they sign in; see Accounts below).
  The Study notes panel shows the Tyndale Open Study Notes (CC BY-SA 4.0, Tyndale House Publishers), one file per book
  in source/tyndale/, built by
    python3 tools/build_study_notes.py
  which downloads the notes once into tools/tyndale-data/. Keep the tyndale/ folder next to Scarlet-Thread.html.
  Study panels (Layout in the reader's toolbar: notes, word study, people, events, places, connections, topics, and maps
  running beside the text, in one or two columns) are in source/companion.js; their styles are at the end of source/pages.css.
  Readers can name and save their own panel arrangements under My layouts in that menu (the quick setups are the
  starting points); they are kept in the browser with the other reader choices. The Contents list's width is set by
  dragging its right edge (source/pages.js, tocWidth).
- Every Scripture reference on the site opens that reader at the verse. The reference parser and book abbreviations are
  at the end of source/nav.js; Reftagger (source/reftagger.js) still shows hover previews and the Logos link.
- Topics (grace, covenant, prayer, and 26 more): source/topics-data.js holds each topic's summary, key passages,
  Hebrew and Greek words, and Compare Traditions links; the page in source/topics.js finds the chapters, events, and
  theologians that mention it by the topic's `match` pattern.
- Study sheets: The small "Print" link at the foot of any chapter's notes prints one page (or saves a PDF) from source/sheet.js;
  its print styles are at the end of source/pages.css.
- Theologians (theologians.html): 69 profiles in source/theologians-data.js (schema in its header comment).
  A name in a Compare Traditions view's "Representative voices" links to its profile when it matches a profile's
  name or one of its `names`; profiles list the views that name them.
- Theology tab: topics, traditions, glossary, and confession excerpts are in source/theology-data.js; the page
  and tradition lens are in source/theology.js and source/theology.css. Quote confessions only after checking the wording.
  "Compare the views" under a grid row opens that topic's views side by side. My positions (the first reference page)
  lets readers mark their own view on each topic and shows the traditions nearest them and the theologians who agree or
  differ; it is kept in the browser and synced to their account (posStore in theology.js, sync in account.js, the
  positions table in worker/migrations/0002_positions.sql). It is gated as the paid feature 'positions'.

Historical map attribution and licenses are included in the app under Reading this atlas.
- Word Study (word-study.html): data for every Hebrew, Aramaic, and Greek word lives in source/words/, built by
    python3 tools/build_words.py
  which downloads the open sources once into tools/word-data/ (BSB interlinear tables, STEPBible lexicons,
  Open Scriptures BDB and Strong's). Hebrew and Greek terms in any page link to it automatically; the list of
  recognized terms is TERMS at the top of source/wordlink.js, or mark any element with data-word="G26".

Accounts and hosting
- The site runs on Cloudflare: one Worker (worker/) serves site/ (the website's files, gathered by tools/build.py;
  do not edit them there) and the account API, with a D1 database.
  Setup, local testing, Google sign-in keys, and deploying are in worker/README.md.
- The account button, sign-in, and highlight/note sync are in source/account.js; the API and the feature gate
  canUse() (free vs paid; everyone has everything until Stripe is connected) are in worker/src/index.js.
- The single-file app opened from disk has no account button and keeps notes in the browser only.
