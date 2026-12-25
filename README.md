# Crux

A dark, offline climbing log with stats, a goal-based training plan for bouldering, sport or both, a profile, injury settings, warm-ups, an advice library and a hang timer. Plain HTML, CSS and JavaScript: no build step, account or server.

## Put it on an iPhone

Offline use needs an `https://` address, so host this folder on any static host (GitHub Pages works and is free with a public repository). Then:

1. Open the address in Safari.
2. Tap Share, then Add to Home Screen.
3. Open Crux from the icon and log there. The Home Screen app keeps its own data, separate from Safari.

The code contains none of your climbing data. Sessions, your profile and your injuries stay on the phone in localStorage, photos in IndexedDB.

Crux gives general information. It is not medical advice, a diagnosis or a rehab plan.

## Try it on this Mac

    python3 -m http.server 8137 --bind 127.0.0.1

Then open http://localhost:8137

## Change it

- `js/plan.js` holds the phases, weekly templates, exercises and per-session advice.
- `js/coach.js` holds the log insights, `js/library.js` the advice library.
- `js/injuries.js`, `js/profile.js` and `js/warmup.js` hold the researched content, and `js/rules.js` turns a profile and injuries into limits for the plan.
- `docs/evidence/` records the source behind each claim. Change a claim and its evidence together.
- Raise `VERSION` in `sw.js` with every release, or phones keep the old copy. The update appears the second time the app is opened.

## Test it

    sh tests/run.sh
