# CRX

**Get past your crux.** Log your climbs, follow a training plan built for your goal, and see what to work on next. Works offline, no account needed.

The project, its web address and its saved data keep the older name, crux.

An offline climbing log with stats, a goal-based training plan for bouldering, sport, trad or a mix, video tools, a profile, injury settings, warm-ups, an advice library, a dictionary and a hang timer. Plain HTML, CSS and JavaScript: no build step, account or server.

## Put it on an iPhone

Offline use needs an `https://` address, so host this folder on any static host (GitHub Pages works and is free with a public repository). Then:

1. Open the address in Safari.
2. Tap Share, then Add to Home Screen.
3. Open CRX from the icon and log there. The Home Screen app keeps its own data, separate from Safari.

The code contains none of your climbing data. Sessions, your profile and your injuries stay on the phone in localStorage, photos and videos in IndexedDB. The app keeps a safety copy of the log for each of the last 7 days it was opened, and a backup file can be saved anywhere the phone offers.

The app gives general information. It is not medical advice, a diagnosis or a rehab plan.

## Try it on this Mac

    python3 -m http.server 8137 --bind 127.0.0.1

Then open http://localhost:8137

## Change it

- `js/plan.js` holds the phases, weekly templates, exercises and per-session advice.
- `js/coach.js` holds the log insights, `js/library.js` the advice library, `js/dictionary.js` the climbing words.
- `js/injuries.js`, `js/profile.js` and `js/warmup.js` hold the researched content, and `js/rules.js` turns a profile and injuries into limits for the plan.
- `docs/evidence/` records the source behind each claim. Change a claim and its evidence together.
- Raise `VERSION` in `sw.js` and `js/app.js` with every release, or phones keep the old copy. The app then shows "New version ready" with a Reload button.

## Test it

    sh tests/run.sh
