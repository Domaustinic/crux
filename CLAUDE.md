# Crux (shown as CRX)

Offline climbing log, training planner and advice library. Mobile-first PWA for iPhone. Plain HTML, CSS and ES modules: no build step, dependencies, account or server.

- Live: https://domaustinic.github.io/crux/ (GitHub Pages serves the root of `main`, so **a push to `main` is a release**)
- Repo: https://github.com/Domaustinic/crux (public)

## Rules

1. **Never invent training or health advice.** Real people, including teenagers and injured climbers, follow it. Read `docs/evidence/CONTRACT.md` before touching any claim, and change the claim and its file in `docs/evidence/` together. If something is a coaching choice with no study behind it, say so.
2. **Never test on port 8137.** The user's own entries live in that browser storage. Use 8138, and never clear storage on 8137.
3. **Push only when the user says yes.** Test everything before asking.
4. **Keep personal details out of the repo.** Commits use the GitHub no-reply address set in the local git config.

## Commands

    sh tests/run.sh                                     # syntax check + logic tests, about 30 s, exits 1 on failure
    python3 -m http.server 8138 --bind 127.0.0.1        # test server

There is no Node on this Mac. Tests run in macOS's built-in JavaScriptCore. They never run `js/app.js` (it only gets a syntax check), so check screen changes in a browser at 390 px and 320 px, dark and light.

## Code map

| File | Job |
|---|---|
| `js/app.js` | All screens, sheets, events and routing |
| `js/store.js` | State, saving, backup cleaning (`clean`), CSV |
| `js/samples.js` | Sample climbers: made-up logs and plans to look around with |
| `js/plan.js` | Phases, weekly templates, plan generation, missed and shifted sessions, session text, calendar export |
| `js/rules.js` | Turns profile + injuries into plan limits (`limitsFor`, `withLimits`, `refit`) |
| `js/profile.js`, `js/injuries.js`, `js/warmup.js`, `js/library.js` | Researched content |
| `js/dictionary.js` | Climbing words: meaning, linked topic, other search words. Each has a row in `docs/evidence/dictionary.md` |
| `js/import.js` | Mountain Project CSV: reading, grade matching, duplicates (tests in `tests/import.js`) |
| `js/coach.js` | Insights from the log (`fallStats` counts reviewed falls), copyable AI prompt |
| `js/zoom.js` | Pinch zoom and drag for anything marked `data-zoom` |
| `js/clips.js` | Video tools: review, compare, beta card, picture sheet. Its actions are added to `A` |
| `js/text.js`, `js/name.js` | Splits a text into title and rest; the visible app name |
| `js/grades.js`, `js/dates.js`, `js/charts.js`, `js/timer.js`, `js/photos.js`, `js/theme.js` | Small helpers |
| `sw.js` | Offline cache |

## How it works

- **Screens:** the hash route (`#item/<id>`) picks a function from `VIEWS`, which returns an HTML string that `render()` puts on the page. Escape all user text with `esc()`.
- **Back:** `track()` keeps visited pages and scroll positions. A page's `back` link in `head()` is only the fallback. Use `go(r, true)` to replace a finished or deleted page.
- **Events:** delegated. `data-act="x"` runs `A.x`, and `data-form="x"` runs `F.x`. Temporary screen state lives in `ui`; saved state lives in `state`. Call `commit()` after changing `state`.
- **Storage:** `localStorage` holds `crux.v1` (data), `crux.draft`, `crux.theme` and `crux.grades`. Photos are in IndexedDB (`crux-photos`), videos in their own database (`crux-videos`), unshrunk and never in backups. A climb's `videos` entry points to its still in `crux-photos`. `state.cover` is the Dashboard photo. Every photo id must be in `usedPhotos()`, or it is deleted at the next launch.
- **Safety copies:** `keepCopy()` puts the whole state in IndexedDB `crux-copies`, one a day (7 kept) plus `before`, made just before a restore. Photos used by a copy survive the sweep; videos do not. Delete everything removes them too.
- **Backup after each session:** `state.autoBackup` opens the share sheet after Finish. iPhone only allows sharing right after a tap, so `deliver` falls back to a "File ready" sheet.
- **New saved fields must be added to `clean()` in `store.js`**, or they vanish on the next load. Old saves and backups must still load.
- **Imported climbs** carry `src` (used to skip duplicates), and their sessions share a `batch` (used to undo). A climb with `review: true` never counts: use `isSend` or `counted` from `grades.js`.
- **Name:** only what people see is "CRX" (`APP`, `SLOGAN`, `ABOUT` and `LOGO` in `name.js`, `index.html`, manifest, `icons/`). `ABOUT` is the same sentence in all three; the tests check it. Storage keys, the backup marker `app: 'crux'`, databases and the address stay "crux", or saved data is lost.
- **Layers:** `layer(key, icon, title, sub, html)` makes a tile that opens a sheet. `chunks([...])` splits long text. Never shorten advice to fit: move it a layer down. Warnings (`stop`, `leave`, holds) stay visible.
- **Icons:** `chip(name)` draws an icon as plain lines. Only plan phases have color (`phaseIcon`, `HUE`). One icon keeps one color everywhere, and its name is always next to it. `PHASE_ICON` holds the plan phases.
- **From your log:** `insights()` returns `tone`, `title`, `text`, `sub`, `icon`, and optional `act`, `bars`, `climbs`, `topic`. `logTile` puts the first one on the Coach and the rest in its sheet.
- **Start:** `#start` and `#start/N` ask the questions in `START`, and `#setup` is Edit plan. Unfinished answers wait in `localStorage` `crux.draft`. Age is only asked in the profile. `profile.adult` is left over from test saves (and set for samples); a birth date wins over it. `samples.js` holds the sample climbers. Sample data sets `plan.demo`, and the user's own plan waits in `state.ownPlan`.
- **Clips:** `clips.js` keeps the video element across renders (`mount`). Review fields live on the clip (`first`, `end`, `result`, `why`, `next`, `diff`), the beta card on the climb (`beta`). A clip chosen from Photos to compare is never saved.
- **Session types** are in `TYPES` (`boulder`, `sport`, `trad`). Trad uses the sport grades. Rope climbs have `pitches` (1 to 100). Onsight and flash both count as first try (`firstTry`).
- **Dates** are local `YYYY-MM-DD` strings. Use the helpers in `dates.js`.
- **Security policy** in `index.html` allows no inline scripts and no outside requests.

## Plan model

- `plan.input` holds the settings and `plan.items` the sessions (`planned`, `done`, `skipped` or `missed`). `plan.track` maps each calendar week to a training week, so missed weeks can repeat.
- **Hybrid:** `type: 'hybrid'`, with `goal`/`current` for bouldering and `goal2`/`current2` for sport. Sessions that take turns carry `disc`. With two goal dates, `target` is the later one and `early` holds the first goal's type and date; after that date only the second goal is trained.
- **Trad:** `type: 'trad'` builds the sport plan. Inside `plan.js` it counts as sport, and only the `GEAR` line is added. In a hybrid plan `rope` (`sport`, `trad`, `both`) changes words and adds that line; `disc` stays `boulder` or `sport`. Use `logTypesOf` to match logged sessions to a goal.
- **Limits:** each load in `LOADS` can be left out (`load.omit`). With no birth date the plan stays on the careful side. Sex only adds health notes and never changes sessions.
- Generated plans never put hard sessions on back-to-back days. The tests enforce this.

## Releasing

1. Raise `VERSION` in both `sw.js` and `js/app.js` (the tests fail if they differ), or phones keep the old copy. Move "Unreleased" in `CHANGELOG.md` under the new number and tag the release `v` plus that number. Add any new app file to `FILES` there.
2. Run the tests and check in a browser. Offline mode is off on localhost unless the address has `?sw=1`.
3. Get the user's yes, then push. The Dashboard and Settings then show "New version ready" with a Reload button. Phones still on 1.0.0 need two launches once.

The Claude desktop app's built-in browser can't register the offline worker on the live site. Regular Chrome can.

## Status (December 27, 2026)

Version 1.3.0: the clean update, video tools, 107 topics, a dictionary, backup after each session and safety copies. Checked: updating from 1.2.0 with a log, offline use in Chrome, backup and restore. Not yet done: calendar import on a phone, VoiceOver by ear, larger text (sizes are fixed, so the iPhone text size setting has no effect). Nobody has watched the linked videos; only their titles and channels were checked.

The automatic video coach (`video-coach` branch) is on hold and must not ship.
