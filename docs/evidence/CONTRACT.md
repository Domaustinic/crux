# Contract for researched content

Crux is a climbing log and training planner (plain ES modules, no build step, offline PWA). Real people, including teenagers and injured climbers, will follow what it says. Wrong advice can hurt someone.

## Evidence rules

1. Every factual or training claim needs a source you opened and read during this task (abstract at minimum; say so if only the abstract was readable). Search summaries are leads, not sources.
2. If the evidence is missing, weak or mixed, leave the claim out or say so plainly in the text. Never fill a gap with something plausible. Never invent numbers, timelines, sets, reps or dosages.
3. Preference: consensus statements, systematic reviews, trials and guidelines; then peer-reviewed observational or narrative work; then clinicians or recognised coaches writing under their own name. No forums, no AI content farms, no shops.
4. The app does not diagnose, prescribe rehab or give return-to-climbing dates. It removes loads, explains why, lists warning signs and points to a clinician.
5. Every URL must be opened and its title confirmed (`curl -sL --compressed -A "Mozilla/5.0"`; PubMed or PMC copies when a publisher blocks scripts, confirming the DOI matches through the NCBI ID converter or Crossref). YouTube: confirm title and channel through `https://www.youtube.com/oembed?format=json&url=...`. Never bypass a CAPTCHA or paywall.
6. Paraphrase. No copied sentences.

## Writing rules

Plain, short sentences, US spelling, sentence case, no emoji, no exclamation marks, no hype, no em dashes. Speak to the climber as "you". JavaScript strings are plain text (no HTML).

## Load tags (what a movement stresses)

climb (any climbing at all), maxgrip (near-limit climbing), crimp (small edges), pocket (one or two finger holds), hang (hangboard or bar hangs), pull (pull-ups, rows), press (press-ups, dips), overhead (loaded overhead or straight-arm hanging shoulder work), dynamic (explosive moves, campus, dynos), fall (jumping off or falling onto pads), heelhook (heel and toe hooks), knee (deep knee bends, drop knees, high steps), legs (loaded squats, deadlifts), spine (loaded or repeated back bending and core flexion), pump (sustained forearm work), wrist (weight through a bent wrist, slopers, press-ups)

## Session kinds

limit, fingers, power, project, pe (power endurance), test, volume, endurance, technique, strength, easyfingers, recovery

## Record keeping

Each topic has its own file here: one row per claim with the source, study type, how well it supports the claim and what was read. Each file also lists what was looked for and not found.

After the first draft, separate reviewers checked the claims against the sources. Their corrections are in `reviews.md`. Where an evidence file and the app differ, the app has the later wording.
