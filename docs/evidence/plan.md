# Plan audit: training claims and numbers in plan.js, coach.js and timer.js

Audited 24 December 2026 against the code as it stood that day. Line numbers refer to that version. No code was changed.

How to read this. Items are ordered by how much they could affect injury risk. "Read" says what was opened: full text or abstract only. Verdicts are:

- **supported**: the claim or dose matches a study or guideline.
- **partly supported**: related evidence exists, but the wording or number goes further than it does.
- **coaching convention**: no direct evidence found. Fine as a starting point if the app says so.
- **contradicted**: the evidence opened points the other way.
- **unsafe**: could plausibly hurt someone as written.

No study was found that tested a whole climbing plan like this one. The plan is a set of reasonable parts, not a proven program. Suggested sentence for the plan page, once, so it need not be repeated in every session:

> Set, rest and grade numbers in this plan are starting points. Some come from small studies of adult climbers, others from coaching practice. Do less if you are sore or tired, and stop if anything hurts.

## Sources

| ID | Source | Type and population | Climbers | Read | Strength for this audit |
|---|---|---|---|---|---|
| S1 | López-Rivera and González-Badillo 2019, https://pmc.ncbi.nlm.nih.gov/articles/PMC6458579/ | Randomized comparison, 26 finished, average about 7c+/8a, over 25 years old, at least 2 years climbing. Every group hung, so there was no climbing-only comparison | Yes | Full text | Moderate |
| S2 | Hermans et al. 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9092147/ | Randomized trial, 35 intermediate to advanced adults, 10 weeks | Yes | Full text | Moderate |
| S3 | Mundry et al. 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8241953/ | Randomized trial, 30 adults new to hangboards, 8 weeks | Yes | Full text (sections) | Moderate |
| S4 | Devise et al. 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9039162/ | Randomized trial, 54 experienced climbers, 4 weeks | Yes | Full text (sections) | Moderate |
| S5 | Medernach et al. 2015, https://pubmed.ncbi.nlm.nih.gov/26203738/ | Randomized trial, 23 advanced male boulderers, 4 weeks | Yes | Abstract | Moderate |
| S6 | Levernier and Laffaye 2019, https://pubmed.ncbi.nlm.nih.gov/28945641/ | Controlled trial, 14 elite men, 4 weeks | Yes | Abstract | Weak |
| S7 | Gilmore et al. 2024, https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/ | Retrospective app data, 526 climbers, not randomized. Two authors created the protocol and the app | Yes | Full text | Weak to moderate |
| S8 | Saeterbakken et al. 2024 review, https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/ | Narrative review | Yes | Full text (sections) | Moderate |
| S9 | Saeterbakken et al. 2024 trial, https://pubmed.ncbi.nlm.nih.gov/39450143/ | Randomized trial, 31 advanced to elite boulderers, 5 weeks | Yes | Abstract | Moderate |
| S10 | Stien et al. 2021 campus board, https://pubmed.ncbi.nlm.nih.gov/34267583/ | Randomized trial, 16 advanced to elite climbers, 5 weeks | Yes | Abstract | Weak to moderate |
| S11 | Stien et al. 2021 lead or boulder, https://pmc.ncbi.nlm.nih.gov/articles/PMC8100213/ | Randomized comparison, 14 climbers, 5 weeks | Yes | Full text (sections) | Weak |
| S12 | Quarmby et al. 2023, https://pmc.ncbi.nlm.nih.gov/articles/PMC10756908/ | Systematic review of overuse injury, 34 studies of adults, mostly cross-sectional | Yes | Full text (sections) | Moderate |
| S13 | Sjöman et al. 2023, https://pubmed.ncbi.nlm.nih.gov/37550103/ | Survey, 434 climbers. Shows association, not cause | Yes | Abstract | Weak |
| S14 | Schöffl et al. 2026, https://pmc.ncbi.nlm.nih.gov/articles/PMC13793008/ | Clinic registry, 488 injured climbers, no uninjured comparison | Yes | Full text (sections) | Moderate for youth advice |
| S15 | BMC campus board guidance, approved by the UIAA Medical Commission, https://www.thebmc.co.uk/en/campus-boards-guidance-on-use | Governing body guidance | Yes | Article | Moderate |
| S16 | BMC growth plate guide 2024, https://services.thebmc.co.uk/media/files/240221_Growth%20Plate%20Injuries%20Info%20sheet_v1_0.pdf | Governing body guide reviewed by clinicians | Yes, youth | Full text | Moderate |
| S17 | Eva López, planning MaxHangs, 2018, https://en-eva-lopez.blogspot.com/2018/07/fingerboard-training-guide-iii-periodization-samples-of-maxhangs-training-programs-.html | Coach and researcher writing under her own name. Read on the blog's 2018 archive page, https://en-eva-lopez.blogspot.com/2018 | Yes | Article | Weak (expert opinion) |
| S18 | ACSM 2009 position stand, https://pubmed.ncbi.nlm.nih.gov/19204579/ | Position stand, healthy adults | No | Abstract | Moderate |
| S19 | ACSM overview of reviews, updates S18, https://pmc.ncbi.nlm.nih.gov/articles/PMC12965823/ | Overview of systematic reviews, healthy adults, mostly novices | No | Full text (sections) | Strong for general lifting |
| S20 | Grgic et al. 2018, rest between sets, https://pubmed.ncbi.nlm.nih.gov/28933024/ | Systematic review, 23 studies | No | Abstract | Moderate |
| S21 | Men et al. 2026, rest between sets, https://pubmed.ncbi.nlm.nih.gov/43194899/ | Meta-analysis, 21 trials | No | Abstract | Moderate |
| S22 | Grgic et al. 2022, training to failure, https://pubmed.ncbi.nlm.nih.gov/33497853/ | Meta-analysis, 15 studies | No | Abstract | Strong |
| S23 | Vieira et al. 2022, failure and fatigue, https://pubmed.ncbi.nlm.nih.gov/34881412/ | Meta-analysis, 12 studies pooled | No | Abstract | Strong |
| S24 | Bosquet et al. 2007, tapering, https://pubmed.ncbi.nlm.nih.gov/17762369/ | Meta-analysis, 27 studies, competitive athletes | No | Abstract | Moderate |
| S25 | Coleman et al. 2024, week off, https://pmc.ncbi.nlm.nih.gov/articles/PMC10809978/ | Randomized trial, 39 lifters, one week with no training | No | Full text (sections) | Moderate |
| S26 | Rogerson et al. 2024, deload survey, https://pmc.ncbi.nlm.nih.gov/articles/PMC10948666/ | Survey, 246 strength athletes | No | Full text (sections) | Weak (describes practice) |
| S27 | Bell et al. 2023, deload consensus, https://pmc.ncbi.nlm.nih.gov/articles/PMC10511399/ | Delphi consensus of strength coaches | No | Full text (sections) | Weak (expert opinion) |
| S28 | Moesgaard et al. 2022, periodization, https://pubmed.ncbi.nlm.nih.gov/35044672/ | Meta-analysis, 35 studies | No | Abstract | Moderate |
| S29 | Impellizzeri et al. 2020, https://pubmed.ncbi.nlm.nih.gov/32502973/ and https://pubmed.ncbi.nlm.nih.gov/32991699/ | Critical reviews of the acute:chronic workload ratio | No | Abstracts | Strong as a caution |
| S30 | IOC consensus on load, 2016, https://pubmed.ncbi.nlm.nih.gov/27535989/ | Consensus statement | No | Abstract | Moderate |
| S31 | Haddad et al. 2017, session effort rating, https://pmc.ncbi.nlm.nih.gov/articles/PMC5673663/ | Review of 36 validation studies of Foster's method | No | Full text (sections) | Strong for the scale itself |
| S32 | McMaster et al. 2013, https://pubmed.ncbi.nlm.nih.gov/23529287/ | Systematic review, elite rugby and American football | No | Abstract | Moderate |
| S33 | Bosquet et al. 2013, stopping training, https://pubmed.ncbi.nlm.nih.gov/23347054/ | Meta-analysis, 103 studies | No | Abstract | Strong |
| S34 | Kubo et al. 2010, https://pubmed.ncbi.nlm.nih.gov/19996769/ | Training study, 8 people, knee extension | No | Abstract | Weak |
| S35 | Frizziero et al. 2016, tendon detraining, https://pubmed.ncbi.nlm.nih.gov/26973517/ | Systematic review, 8 small studies, some in animals | No | Abstract | Weak |
| S36 | Miller et al. 2005, https://pubmed.ncbi.nlm.nih.gov/16002437/ | Lab study, 14 young men, knee tendon and thigh muscle | No | Abstract | Weak for fingers |
| S37 | CSCCa and NSCA consensus on return after inactivity, 2019, https://doi.org/10.1519/ssc.0000000000000477 | Consensus, college athletes. Aimed mainly at heat illness and muscle breakdown | No | Abstract, through Crossref | Weak to moderate |
| S38 | Heyman et al. 2009, https://pubmed.ncbi.nlm.nih.gov/19461534/ | Crossover trial, 13 trained women | Yes | Abstract | Moderate |
| S39 | Watts et al. 1996, https://pubmed.ncbi.nlm.nih.gov/9062048/ | Lab study, 11 expert climbers | Yes | Abstract | Weak |
| S40 | Draper et al. 2006, https://pubmed.ncbi.nlm.nih.gov/24198686/ | Crossover trial, 10 recreational climbers | Yes | Abstract | Weak |
| S41 | Green and Stannard 2010, https://pubmed.ncbi.nlm.nih.gov/20072048/ | Lab trial, 9 climbers and 9 non-climbers, 9 second recoveries | Yes | Abstract | Weak |
| S42 | da Silva et al. 2026, https://pubmed.ncbi.nlm.nih.gov/42306128/ | 18 week bouldering study, 27 new climbers and 26 controls | Yes | Abstract | Moderate |
| S43 | Beurienne et al. 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC12312403/ | Survey, 245 adults hurt in bouldering falls | Yes | Full text (sections) | Moderate |
| S44 | Van Hooren and Peake 2018, https://pmc.ncbi.nlm.nih.gov/articles/PMC5999142/ | Narrative review of cool-downs | No | Abstract | Moderate |
| S45 | Lauersen et al. 2014, https://pubmed.ncbi.nlm.nih.gov/24100287/ | Meta-analysis, 25 injury prevention trials | No | Abstract | Strong |
| S46 | Devise et al. 2023, https://pubmed.ncbi.nlm.nih.gov/38077281/ | Partly randomized trial, finger extensor training | Yes | Abstract | Weak |
| S47 | Schweizer 2003, https://pubmed.ncbi.nlm.nih.gov/12631495/ | Three cases of lumbrical tears | Yes | Abstract | Weak |
| S48 | Lattice Training, How long does it take to climb V12?, 2026, https://latticetraining.com/blog/how-long-does-it-take-to-climb-v12 | Company survey data, 65,000 climbers, cross-sectional | Yes | Article | Weak |
| S49 | Hörst, limit bouldering, https://trainingforclimbing.com/limit-bouldering-for-building-max-climbing-strength-and-power/ | Article on a coach's site | Yes | Article | Weak (expert opinion) |
| S50 | Climbing, How long you should rest between send goes, https://www.climbing.com/skills/rest-between-send-goes/ | Magazine article quoting named coaches | Yes | Article | Weak (expert opinion) |
| S51 | Han et al. 2025, warm-ups, https://pubmed.ncbi.nlm.nih.gov/40046228/ | Crossover trial, 22 recreational climbers | Yes | Abstract | Weak to moderate |
| S52 | Nunes et al. 2021, exercise order, https://pubmed.ncbi.nlm.nih.gov/32077380/ | Meta-analysis, 11 studies | No | Abstract | Moderate |

PubMed pages were read through the NCBI E-utilities service, which returned the matching title and identifier for each.

---

## A. Highest injury risk

### 1. Stop rule
- Where: plan.js 459, `STOP`, shown on every session.
- Now: "Stop for sharp pain, a pop, or a finger that hurts to press. Rest it, and see a clinician if it lasts more than a few days."
- Evidence: S16 says a young climber with any finger pain should stop and be assessed by a doctor, and never work through it. S14: growth plate injuries were 58.6% of finger injuries in patients under 18.
- Verdict: **unsafe**. A pop should not wait a few days, and "sharp pain" sets the bar too high for a teenager.
- Replace with:
  `'Stop if anything hurts. See a clinician promptly for a pop, swelling, numbness, or a finger you cannot fully bend or straighten. Under 18, any finger pain means stop climbing and see a doctor, even if it is mild.'`
- Note: the prompt visit for a pop, swelling or numbness is a precaution. The youth part comes from S16.

### 2. A finger injury still gives climbing sessions
- Where: plan.js 81, `swapFor`. The setup page says "Hard loading for that area is taken out".
- Now: with "Finger or pulley" set, the first twelve sessions come out as volume, strength and technique. Volume is 14 or more problems, and strength includes pull-ups on a bar and hanging leg raises.
- Evidence: S16 advises no climbing for 6 to 8 weeks for a growth plate injury. No source was found that lets an app decide which injured fingers can climb. S12 links previous injury to new injury.
- Verdict: **unsafe**.
- Replace with: every climbing and hanging kind becomes `recovery` until the user confirms a clinician has cleared climbing. Pull block: `'Skip pulling and hanging until a clinician clears it.'` Core block for this injury: use floor exercises only. The recovery session itself must also change: drop "very easy climbing" and the finger band work. This is a precaution. Coordinate with whoever owns the injury module.

### 3. No age check
- Where: plan.js 81, 349. The plan never asks age.
- Now: a 15 year old with two years of climbing at V4 or harder gets max hangs, weighted pull-ups and explosive board moves.
- Evidence: S15 says no feet-off or dynamic campusing under 18. S14 advises delaying campus boards and added weight until growth plates close. S16 says fingers grow until about 17 and advises against full crimps and dynamic moves onto crimps.
- Verdict: **unsafe**.
- Replace with, when age is under 18: `fingers`, `easyfingers` and `power` become `technique`; the finger test is skipped; pull-ups are bodyweight only. Text: `'Finger training is left out because you are under 18. Finger bones are still growing, and hard finger loading can injure the growth plates. A qualified youth coach can help you in person.'`
- Note: no source bans light feet-on hangs for teenagers. Leaving them out is a precaution, because an app cannot judge growth. js/profile.js, written alongside this audit, omits hang, crimp and dynamic loads under 18, which agrees with this item. plan.js still has to apply it, and the finger test and weighted pull-ups need the same treatment. profile.js assumes an adult when the birth date is blank, so ask for it before building a plan with finger or power work.

### 4. Prescribed grades rise with the calendar
- Where: plan.js 324, 325, 400.
- Now: `w = c + (g - c) * item.p`. A V6 climber aiming for V10 is given limit problems at V7 to V8 from week 9 and V8 by the end, even if they have sent nothing new. "Goal-grade moves" adds 15 minutes on V10 moves.
- Evidence: S12 found that 19 of 21 studies linked higher climbing intensity with more injury. The data are observational. S29 recommends adjusting training to how the athlete responds. Nothing supports raising the grade by date.
- Verdict: **unsafe**.
- Replace with: `const g = Math.min(goal, c + 1);` and `const w = c;`, and delete the "Goal-grade moves" block. Run on a scratch copy: a V6 climber gets V6 to V7 all plan long. The existing "You have sent X" insight already prompts an update, so grades rise when the climber does.

### 5. Hard work grows with session length
- Where: plan.js 332, 354.
- Now: a 150 minute session gives 8 max hangs, 7 limit problems and 8 power problems. The 90 minute plan peaks at 6 max hangs.
- Evidence: S1 used 3 to 5 hangs. S8 recommends brief, low volume, high intensity work for climbers. S17 allows up to 8 sets only for climbers with several years of hangboarding, followed by about two weeks off.
- Verdict: **contradicted** for max hangs. No evidence for the rest.
- Replace with: `const scale = Math.min(HARD.has(item.kind) ? 1 : 1.4, Math.max(0.6, item.minutes / 90)) * ...` and `sets(3, .5)` for max hangs in place of `sets(4, .5)`. On a scratch copy this gives 3 rising to 5 hangs, the range in S1, at every session length of 90 minutes or more.

### 6. Three-finger drag hangs
- Where: plan.js 356.
- Now: "2 hangs of 20 seconds, three-finger drag, moderate load. 2 min rest."
- Evidence: S14 and S47 link lumbrical injuries to grips that use one, two or three fingers while the others curl. No study supports the 20 seconds or the dose.
- Verdict: **unsafe** as a default for everyone.
- Replace with: `['Open-hand hangs', `${sets(2, .25)} hangs of 10 seconds with all four fingers, feet helping so it feels easy. 2 min rest.`]`
- The number of sets is a starting point.

### 7. Who gets max hangs
- Where: plan.js 82.
- Now: anyone with 2 years of climbing and V4 (or 5.12a).
- Evidence: S1 included climbers with at least 2 years, but they averaged about 7c+/8a and were over 25. S3 gave weighted hangs to intermediate climbers new to hangboards for 8 weeks. S8 advises limiting high intensity fingerboarding for beginners and intermediates. S13 linked regular fingerboarding with finger pain in men with under 6 years of climbing who had reached 7a.
- Verdict: **partly supported**. The cut-off is a judgment, not a research threshold. docs/evidence/profile.md cites UIAA expert advice for two years, which was not opened for this audit.
- Keep the floor and add a cue to max hangs: `'New to weighted hangs, or climbing under six years? Start lighter than you think. In one survey, newer climbers who had improved fast and used a hangboard reported more finger pain.'`

### 8. The first session is a maximum finger test
- Where: plan.js 175, 407.
- Now: day one of most plans asks for "the most weight you can hold for 10 seconds".
- Evidence: S1 familiarized climbers before testing. S2 started with two easy weeks to adapt and lower injury risk. S17 says to use the beginner plan after a break.
- Verdict: **unsafe** for anyone not already hanging.
- Replace with, before the finger test text on the first session: `'Only if you have hung with weight in the last four weeks. Otherwise skip it today and test in the next test week. '`
- Four weeks is a judgment.

### 9. How the finger test is done
- Where: plan.js 407.
- Now: "build up over 5 or 6 hangs to the most weight you can hold for 10 seconds with good form." For newer climbers: "Time one bodyweight hang on a comfortable 20 to 25 mm edge. Stop at 30 seconds."
- Evidence: S7 used a 20 mm edge, half crimp, 7 second holds, up to 8 sets, 2 minutes of rest and steps of no more than 5 kg. A bodyweight hang on 20 mm can be close to maximal for a new climber.
- Verdict: **partly supported** for experienced climbers. The newer climber version has no source.
- Replace with, experienced: `'On a 20 mm edge, half crimp, hang 7 seconds and add up to 5 kg at a time, resting at least 2 min. Stop at the last weight you hold with good form, or after 8 hangs.'`
- Replace with, newer climbers or no hangboard: `'No finger test yet. Count how many of the climbs below you flash instead.'`

### 10. Coming back after time off
- Where: plan.js 283, 284, 286 and coach.js 23.
- Now: a gap of 9 days makes one session lighter, 21 days makes two lighter. The coach says after 10 days "Come back at about 60% of your usual volume for the first two sessions. Fitness returns faster than tendons do."
- Evidence: S32 found strength holds for up to about 3 weeks. S33 found losses grow with time off. S35 advises caution on return but rests on few studies. S37 caps training for the first 2 to 4 weeks after inactivity. S34 found tendon stiffness fell sooner than strength once training stopped. None studied climbers' fingers, and none tested 9, 10 or 21 days or 60%.
- Verdict: **coaching convention** for the numbers. "Fitness returns faster than tendons do" has no direct source.
- Replace with, in plan.js: `.filter((i, k) => gap >= 14 ? diffDays(next[0].date, i.date) < 14 : k < 1)` in place of `.slice(...)`, and `gap >= 14` in the line below. A break of two weeks or more then gives two lighter weeks without hard sessions. Checked on a scratch copy.
- Replace with, coach text: `'Start easier than you left off and build up over a couple of weeks. Strength holds up well for about three weeks, but there is little research on fingers after a break.'`

### 11. Catching board holds at full speed
- Where: plan.js 376.
- Now: "Catch each hold at full speed and stick it."
- Evidence: S16 advises against dynamic moves onto crimps for young climbers. S8 advises limiting explosive finger training in lower grade climbers. No study was found on board bouldering doses.
- Verdict: **unsafe** wording. It pushes force onto small holds.
- Replace with: `'${sets(4)} short board problems of 3 to 5 moves on holds you can catch with an open hand. Let go if you catch one badly.'`

### 12. Campus board warning
- Where: plan.js 380.
- Now: "Adding campus board work before you have several years of climbing and healthy fingers."
- Evidence: S15 says not under 18, and only experienced climbers after that. S10 trained advanced to elite climbers only.
- Verdict: **partly supported**. It leaves out the age limit.
- Replace with: `'Campus boards with your feet off if you are under 18 or not very experienced. The British Mountaineering Council advises against both.'`

### 13. Practice falls
- Where: plan.js 433.
- Now: "5 controlled falls from increasing height. Land on both feet, bend the knees, roll back."
- Evidence: S43 found most injuries came from the middle or top of the wall and most hit the lower limb. The authors suggest teaching falls with arms crossed in front and a roll onto the back. The number five has no source. No source was found for the lead fall dose.
- Verdict: **partly supported**. "Increasing height" is the risky part.
- Replace with, bouldering: `'A few planned falls from low on the wall, only over clear pads. Land on both feet, bend your knees, cross your arms in front of you and roll onto your back. Ask gym staff to show you first.'`
- Replace with, sport: `'A few small, planned lead falls with an experienced belayer. If you have not done this before, learn it with an instructor.'`

### 14. Finger boulders for climbers without a hangboard
- Where: plan.js 357.
- Now: "6 problems on small edges ... Pause 2 seconds on each hold", growing by half a problem a week.
- Evidence: S12 found repeated crimping associated with finger injury in the two studies that looked. S11 found bouldering raised finger strength slightly. Edge size, angle, pause and count have no source.
- Verdict: **coaching convention** with a known risk.
- Replace with: `'${sets(4)} problems on edges at ${vMid}, using half crimp or open hand, never full crimp. 3 min rest. Stop when your grip starts to change.'`

## B. Finger training wording and dose

### 15. Max hang protocol
- Where: plan.js 354. Now: 10 seconds, 20 mm edge, half crimp, 3 min rest, load that leaves about 3 seconds.
- Evidence: S1 used 10 second hangs with a 3 second margin and 3 min rest, twice a week, on an 18 mm edge. S7 used 20 mm. S2, S3, S5 and S6 also found gains from hangboarding.
- Verdict: **supported** for experienced adults. No change beyond item 5.

### 16. Repeaters
- Where: plan.js 355. Now: 3 sets of 6 hangs, 7 seconds on, 3 off, 20 mm, moderate effort, 3 min rest.
- Evidence: S2 used 7 on and 3 off, seven hangs, 2.5 min rest, on mixed holds and at higher volume, after two easy weeks. S4 found 10 on and 6 off at 60% and 80% raised endurance.
- Verdict: **partly supported**. Close to tested protocols, not identical.
- Add: `' Keep the first two weeks easy.'`

### 17. Why repeaters come first
- Where: plan.js 360. Now: "Moderate repeated loading builds the tolerance your fingers need before heavy hangs begin."
- Evidence: S2 and S4 show endurance and strength gains. No study shows repeaters prepare fingers for heavy hangs or prevent injury.
- Verdict: **coaching convention**.
- Replace with: `'Repeated hangs at moderate effort improved finger endurance in small studies. Doing them before heavy hangs is a cautious order, not a proven one.'`

### 18. Why max hangs
- Where: plan.js 360. Now: "Short, heavy hangs raise peak finger force. That makes every other hold a smaller share of your maximum."
- Evidence: S2 to S6 found strength gains. S9 raised finger strength in boulderers without improving their bouldering over 5 weeks.
- Verdict: **partly supported**. The gain in strength is real, the promise of better climbing is not shown.
- Replace with: `'Short, heavy hangs raise finger strength in experienced adults. Stronger fingers do not always show up as harder sends straight away, so keep climbing too.'`

### 19. Easy hangs
- Where: plan.js 367, 369. Now: "Light, regular loading adds more without the risk of heavy hangs." Dose: 6 hangs of 10 seconds, 50 seconds rest, 4 out of 10 effort.
- Evidence: S7 used 10 second hangs, 20 seconds rest, about 40% effort, at least 3 times a week. Strength rose within the group, but the gain was not clearly larger than climbing alone. Injury was not measured. S42 supports the first sentence, that climbing itself builds strength in new climbers.
- Verdict: **partly supported**. "Without the risk" is not supported.
- Replace with: `'Climbing itself builds finger strength when you are new. Light hangs with your feet on the floor may add a little. Whether they lower injury risk has not been tested.'`
- The 50 second rest is a starting point.

### 20. Fingers first, and not to failure
- Where: plan.js 362. Now: "Hanging to failure, or doing this after hard climbing. Fingers go first, while fresh."
- Evidence: S1 kept a margin and hung at the start of sessions. S19 and S52 found strength gains are larger for work done early in a session. S15 says tiredness raises injury risk on campus boards.
- Verdict: **supported**. No change.

### 21. One hard finger session a week
- Where: plan.js 19. Now: one `fingers` session in most weeks.
- Evidence: S1, S2, S4 and S8 all used or recommend two a week.
- Verdict: **partly supported**. Safe, but below the tested dose.
- Add to why, for adults: `' Studies used two sessions a week, so expect smaller gains from one.'`

## C. Week structure and recovery

### 22. Hard days are never back to back
- Where: plan.js 103, 134. Now: at least one day between hard sessions.
- Evidence: S4 required at least one day between hang sessions. S17 asks for 48 to 72 hours. S49 says never limit boulder two days in a row. S36 found tendon and muscle building still raised at 72 hours.
- Verdict: **supported** by practice and protocol. Not tested as an injury measure in climbers.

### 23. "Fingers recover more slowly than muscles do"
- Where: coach.js 27.
- Evidence: S36 found a similar time course for collagen in tendon and for muscle after one hard session, in knees.
- Verdict: **contradicted** by the only direct study opened, though it did not study fingers.
- Replace with: `'Take a full rest day before anything hard. Most finger training studies left at least a day between sessions.'`
- "Most" reflects the studies in this file that report spacing. The three day trigger is a starting point.

### 24. A lighter week every fourth week at 60%
- Where: plan.js 127, 332, 457. Now: every fourth week, one session fewer and sets cut to 60%. At three days a week that is about 40% of normal volume, not 60%.
- Evidence: S26 found strength athletes do it every 5.6 weeks on average. S27 experts agree on cutting volume but not on one method. In S25 a full week off gave slightly smaller strength gains and no benefit.
- Verdict: **coaching convention**. Low risk.
- Keep the schedule. Replace "This is a lighter week, so leave wanting more" with: `'This is a lighter week. How often to take one is a coaching choice, so move it if you feel fresh or take it sooner if you are worn down.'`

### 25. Test every four weeks
- Where: plan.js 410. Now: "The same test every four weeks shows whether the plan works."
- Evidence: S1 retested at 4 weeks. Finger endurance had improved by then in the intermittent hang group, but only by week 8 in the max hang group.
- Verdict: **partly supported**.
- Replace with: `'Repeating the same test shows your trend. Four weeks can be too soon to see a change, so look at two or three tests together. Compare with your own results only.'`

### 26. Send week
- Where: plan.js 10, 90. Now: one week. "Volume drops so you arrive fresh. You cannot gain fitness now, only uncover it."
- Evidence: S24 found the best results with two weeks and volume cut by 41 to 60%, keeping intensity and frequency. No climbers.
- Verdict: **partly supported**. The second sentence is too strong.
- Replace with: `'Less climbing, same intensity, so you arrive fresh. In other sports, cutting volume by about half before an event helps. It has not been tested in climbers.'`

### 27. Phase order and proportions
- Where: plan.js 5, 71. Now: base, strength, power, performance, at 28, 32, 20 and 20%.
- Evidence: S28 found periodized lifting slightly better for strength. S19 could not confirm an effect. S8 describes strength in the off season and power nearer competition as typical practice. The percentages have no source.
- Verdict: **coaching convention**.
- Replace base why with: `'Easier climbing and movement practice before harder work begins.'`
- Replace power why with: `'Explosive moves, few tries, full rest.'`
- Replace perform why with: `'Less training, more time on your project.'`
- Add under the phase bar: `'The order follows common coaching practice. The length of each phase is a starting point.'`

### 28. Weekly growth
- Where: plan.js 333. Now: up to one extra set or problem a week for four weeks within a phase.
- Evidence: S1 and S17 added about one set a week. S18 suggests raising load by 2 to 10%. S30 names rapid changes in load as a concern. S29 rejects using a load ratio to set limits, and the app correctly does not.
- Verdict: **partly supported** for hangs, convention for volume.

### 29. Missed session wording
- Where: plan.js 276. Now: "It is the easiest kind to miss, so nothing needs making up."
- Evidence: none found.
- Verdict: **coaching convention** stated as fact.
- Replace with: `'${itemTitle(item)} is dropped. One missed session matters little, so nothing needs making up.'` S32 supports the idea that short gaps cost little strength.

## D. Goals and expectations

### 30. Months per grade
- Where: plan.js 36, 51. Now: "V6 to V10 often takes around 33 months of steady training", with Realistic, Ambitious or A stretch.
- Evidence: no study was found that follows climbers from grade to grade. S48 is a snapshot of years climbing by grade, varies widely by age, and does not record when anyone reached a grade.
- Verdict: **coaching convention** presented as fact. The numbers were invented.
- Replace the function body after `months` with:

```js
  const gap = g - c, next = gradeAt(type, c + 1);
  if (gap <= 0) return { level: 'hold', months, milestone: goal, text: `You have already climbed ${goal} or harder. This plan aims to help you repeat it.` };
  if (gap === 1) return { level: 'next', months, milestone: goal, text: `${goal} is the next step up from your hardest send. There is no good research on how long a step takes, so treat your date as a target, not a prediction.` };
  return { level: 'far', months, milestone: next, text: `${goal} is ${gap} steps above your hardest send. There is no good research on how long that takes. Work toward ${next} first and update the plan when you send it. Do not add sessions to catch up with a date.` };
```

- Delete `stepMonths`. Labels in app.js 212 and 244: `{ next: 'Next step', far: 'Long-range goal', hold: 'Consolidation' }`. coach.js 53 should test for `'far'`. tests/test.js 55 checks the old levels and needs updating.

### 31. Sends wanted below the goal
- Where: coach.js 8, 55. Now: 2, 4, 8 and 12 sends. "You have 3 logged of the 8 that would support V10 well."
- Evidence: none found for any count.
- Verdict: **coaching convention**.
- Replace with: `'You have ${wide.have} sends logged at ${wide.grade}. Many coaches like a wider base below a goal. ${wide.need} is a rough target, not a tested one.'`

## E. Session explanations

### 32. Limit bouldering, why
- Where: plan.js 345. Now: "Strength comes from moves you can barely do, tried fresh. A few excellent attempts beat an hour of tired ones."
- Evidence: S11 found a small gain in finger strength from bouldering. No study compares few attempts with many.
- Verdict: **partly supported**.
- Replace with: `'Hard moves tried fresh train strength and skill together. Stop when your tries get worse, not when the list is finished.'`

### 33. Limit bouldering, dose and rest
- Where: plan.js 342, 343. Now: 4 problems, up to 5 tries each, 3 to 5 min rest, plus 5 tries on one move.
- Evidence: S18 advises 3 to 5 min for heavy lifting. S20 found over 2 min helps trained lifters. S21 and S19 found no clear effect of rest length. The full list takes longer than 90 minutes.
- Verdict: **partly supported** for rest. The counts are convention.
- Replace with: `` `Up to ${sets(4)} problems at ${lim}. Up to 5 tries each, 3 to 5 min rest between tries. You do not need to finish them all.` ``

### 34. Power, why
- Where: plan.js 378. Now: "It only improves when each rep is fast, so quality drops the moment you tire."
- Evidence: S19 found power improved more with fast lifting, moderate loads and low volume. "Only" is too strong. S10 improved reach with campus training in advanced climbers.
- Verdict: **partly supported**.
- Replace with: `'Power is strength delivered quickly. Fast reps and low volume train it best, so stop when you slow down.'`

### 35. Power endurance, why
- Where: plan.js 389. Now: "Hard climbs are often lost in the last third. This teaches you to keep moving well while pumped."
- Evidence: none found for "the last third". S8 says evidence that endurance training improves climbing performance is limited.
- Verdict: **coaching convention**, with one invented detail.
- Replace with: `'Practice climbing well while you are getting tired. Research on this kind of training in climbers is thin.'`

### 36. Power endurance, dose
- Where: plan.js 385, 386, 387. Now: 4 problems back to back with 4 min rest, or route doubles with 8 min rest.
- Evidence: S11 used five sets of four problems with 5 min rest, and three sets of two routes with 10 min rest. The lead group improved forearm endurance. Neither group climbed harder.
- Verdict: **partly supported**. Rests are slightly shorter than the study.
- Change 8 min to `10 min`, and 4 min to `5 min`, to match the study.

### 37. "Shake out before you need it"
- Where: plan.js 390.
- Evidence: S41 found no benefit from shaking out during 9 second rests and advises putting body position first.
- Verdict: **contradicted** for short shakes. Longer rests on good holds were not tested.
- Replace with: `'Rest where your body position is good, not wherever you can let go'`

### 38. Endurance, why and cue
- Where: plan.js 426, 427. Now: "Easy continuous climbing improves blood flow in the forearms, so you recover faster on the wall and between tries." Cue: "Loosen your grip until you almost slip".
- Evidence: S42 found better forearm blood flow after 18 weeks of bouldering in beginners. S11 found better forearm endurance with lead training. Faster recovery was not measured.
- Verdict: **partly supported**. The cue could cause a fall.
- Replace why with: `'Regular climbing improves forearm blood flow and endurance. Easy, steady climbing is a gentle way to get more of it.'`
- Replace cue with: `'Hold on only as hard as you need to, low on the wall first'`

### 39. Volume, why
- Where: plan.js 416, 418. Now: "It is also the safest way to build tendon capacity."
- Evidence: S12 found conflicting results on training volume and injury. No study shows volume climbing is safest or builds finger tendons best.
- Verdict: **coaching convention** stated as fact. Risky, because it invites more climbing.
- Replace with: `'Lots of easier climbing gives you practice on many moves. More is not always better, so stop while you still move well.'`
- Also cap the growth: `sets(12, .5)` in place of `sets(14, 1)`. Both are starting points.

### 40. Technique, why
- Where: plan.js 435. Now: "Better movement is the cheapest strength there is. It is learned best when you are relaxed and climbing well below your limit."
- Evidence: none found that tests this in climbers.
- Verdict: **coaching convention**.
- Replace with: `'On easier climbs you have attention to spare, so pick one thing and practice it.'`

### 41. Drill "Perfect repeats"
- Where: plan.js 311. Now: "Repeat one problem until it feels two grades easier than the first time."
- Evidence: none. The other drills are also convention, but make no numerical claim.
- Verdict: **coaching convention**.
- Replace with: `'Repeat one problem until it feels smooth. Stop if you get tired.'`

### 42. Strength and core, why
- Where: plan.js 445. Now: "Fingers and shoulders are where climbers get hurt most. Balanced strength protects them and helps on steep ground."
- Evidence: S8 confirms the first sentence. In S12, two reports from one group of climbers found exercise 3 to 4 times a week for a year reduced shoulder and elbow injuries. S45 found strength training reduced injuries across sports. S12 calls for finger trials because none exist.
- Verdict: **partly supported**. It overclaims for fingers.
- Replace with: `'Fingers and shoulders are where climbers get hurt most. In one study of climbers, regular strength work reduced shoulder and elbow injuries. Fingers have not been tested.'`

### 43. Stop short of failure
- Where: plan.js 447. Now: "Training to failure. It steals recovery from climbing."
- Evidence: S22 found failure is not needed for strength. S23 found it causes more fatigue and can lengthen recovery.
- Verdict: **supported**. No change.

### 44. Strength sets and reps
- Where: plan.js 441, 443. Now: 3 sets of 5 to 8, 2 in reserve, 3 min rest, once a week.
- Evidence: S18 and S19 support multiple sets and heavier loads for strength. S19 favors at least two sessions a week. S18 suggests 8 to 12 reps for novices.
- Verdict: **partly supported**. The dose is modest.
- For anyone new to lifting add: `' New to lifting? Use a weight you could lift 8 to 12 times and learn the movement first.'`

### 45. Projecting, why
- Where: plan.js 401. Now: "Climbing your hardest is a skill of its own: sequences, tactics and nerve. It needs practice at the real grade."
- Evidence: none found that tests it.
- Verdict: **coaching convention**. Reasonable, but the last sentence invites harder climbing.
- Replace the last sentence with: `'Practice it on climbs close to your level.'`

### 46. Rest between redpoint tries
- Where: plan.js 396, 399. Now: 20 to 30 min on routes, 6 to 10 min on boulders.
- Evidence: S38 found 20 min was enough to repeat an exhausting route only with easy cycling or cold water, not with sitting. S39 found grip strength and endurance still down after 20 min of rest. S40 found 3.5 min too short. S50 quotes coaches who scale rest with time on the wall. No boulder rest study was found.
- Verdict: **partly supported** for routes, convention for boulders.
- Replace with, routes: `'at least 20 to 30 min rest, moving gently for some of it'`. Keep boulders and call it a starting point.

### 47. Warm-up
- Where: plan.js 335. Now: easy movement, bands, 6 to 8 problems, then 3 easy hangs of 10 seconds for hard sessions.
- Evidence: S1 used 3 to 5 progressive hangs. S2 used 15 min of easy climbing. S51 found ten minutes of any of three warm-ups improved range of motion and some strength, but not finger strength. S12 found warm-ups did not lower injury in adults. S14 found fewer growth plate fractures among those who warmed up, from only 17 cases.
- Verdict: **partly supported**. The problem count is convention. Never say it prevents injury.

### 48. Cool-down
- Where: plan.js 336. Now: "Easy climbing, then forearm, chest and hip stretches."
- Evidence: S44 found cool-downs do little for recovery. S45 found no injury benefit from stretching.
- Verdict: **coaching convention**.
- Replace title with `'Cool-down, optional'` and text with `'A few easy climbs or stretches if you like them. Research shows little effect on recovery. Write your log while you rest.'`

### 49. Finger extensions as "tissue care"
- Where: plan.js 368, 451.
- Evidence: S46 found extensor training raised extensor strength. Injury was not measured.
- Verdict: **partly supported**. The dose is convention.
- Rename `'Tissue care'` to `'Hands and skin'`.

### 50. Grade offsets
- Where: plan.js 329, 330. Now: volume at 2 to 4 grades below your best, endurance 4 to 7 letter grades below.
- Evidence: none found.
- Verdict: **coaching convention**. Low risk, because they are below the climber's level.
- Covered by the plan page sentence at the top.

## F. Coach insights

### 51. Flash rate over 70%
- Where: coach.js 36. Now: "That is comfortable. Swap a third of your volume for climbs you expect to fall off."
- Evidence: none for 70% or a third.
- Verdict: **coaching convention**. The advice raises intensity, so soften it.
- Replace with: `'Most of your climbs go first try. If you want more challenge and nothing hurts, add one or two harder climbs to a session.'`

### 52. Unsent share over 60%
- Where: coach.js 37. Now: "Finishing is a skill, and it builds your base."
- Evidence: none.
- Verdict: **coaching convention**.
- Replace with: `'If that is frustrating, mix in climbs you can finish within a few tries. If you are enjoying the projects, carry on.'`

### 53. "Your mix looks healthy"
- Where: coach.js 38.
- Evidence: no healthy range exists. "Healthy" also suggests low injury risk.
- Verdict: **coaching convention** stated as fact.
- Replace title with `` `Your ${label} mix` `` and drop "Keep that balance."

### 53a. "From your log" tile (added after this audit)
- The next grade up repeats the text of `assess()`, already covered above. No new claim.
- Sends by grade and "still to send" are counts of the climber's own log. The 90 days and the matching by name and grade are ours. Unsent climbs are not listed when the plan is on hold or leaves out climbing or hard grips.
- Links to library topics: each topic has its own sources. The base insight links to "Breaking into a new grade" and not to the plateau topic, because no source we link names a narrow base as the cause of a plateau.

### 54. Three sessions at effort 9 or more
- Where: coach.js 29. Now: "Halve the volume of the next one, or push the plan back a few days."
- Evidence: S31 shows session effort ratings are a valid measure of load. No study sets a threshold or a halving rule. S29 recommends adjusting to how the athlete responds.
- Verdict: **partly supported**. Measuring effort is sound, the numbers are not.
- Replace with: `'Make the next one easier, or push the plan back a few days. How hard sessions feel is a useful guide to load.'`

### 55. Missed weekdays and low completion
- Where: coach.js 45 to 49. Now: "Consistency beats an ideal schedule you cannot keep."
- Evidence: none needed for a scheduling suggestion. The thresholds only decide when it appears.
- Verdict: **coaching convention**. Replace the last sentence with `'A plan you can keep is more useful than one you cannot.'`

### 61. Remaining cues and avoid lines
- Where: plan.js, `cues` and `avoid` in every session kind.
- Now: most are plain technique tips, such as "Look at the exact spot you will grab" and "One focus per session". They make no health or number claim.
- Evidence: none opened that tests them.
- Verdict: **coaching convention**. Keep them, except these three, which state something as fact:
  - "Rest until you want to climb, then one more minute" becomes `'Rest until you feel ready to try hard again'`
  - "One bad rep costs more than a low score." becomes `'Stop when your form slips.'`
  - Recovery why, "You get stronger between sessions. Light movement helps you arrive ready for the next hard day." becomes `'An easy day between hard ones. Gentle movement is fine if it feels good, and full rest is fine too.'` S44 found little recovery benefit from light activity after training.

## G. Timer presets

### 56. Max hangs
- Where: timer.js 5. Now: 10 seconds, 5 sets, 3 min.
- Evidence: S1. Verdict: **supported**, but five is the top of the tested range.
- Change `sets: 5` to `sets: 3`. Hint: `'10 seconds on, 3 minutes off. For experienced adults'`

### 57. Repeaters
- Where: timer.js 6. Now: 7 on, 3 off, 6 hangs, 4 sets, 3 min.
- Evidence: S2, as item 16. Verdict: **partly supported**. Change `sets: 4` to `sets: 3` to match the plan.

### 58. Easy hangs
- Where: timer.js 7. Now: 10 on, 50 off, 6 hangs.
- Evidence: S7 used 20 seconds off. Verdict: **partly supported**. Longer rest is the gentler choice. No change.

### 59. 4x4
- Where: timer.js 8. Now: 4 min climbing, 4 min rest.
- Evidence: S11 used 5 min rest between sets of four problems. Verdict: **coaching convention**. Change `between: 240` to `between: 300` and the hint to `'4 minutes climbing, 5 minutes rest'`.

### 60. Rest
- Where: timer.js 4. Now: 3 min.
- Evidence: S18 and S20 favor over 2 min for trained lifters. S21 and S19 found no clear effect. Verdict: **partly supported**. No change.

---

## Also seen, outside the items asked for

These are in `TOPICS` in coach.js and will need a source or a rewrite by whoever owns the library:

- "Return through open-hand climbing on large holds. Add crimps last." This is rehab advice, which the contract rules out.
- "See a clinician ... if it hurts to press or lasts more than a few days." Same problem as item 1.
- "Light, frequent hangs are ... kinder on tired fingers." S7 did not measure this.
- "A week off costs very little. Two hard weeks to catch up can cost a finger." The first half fits S32. The second is not sourced.
- "Take your best try early, usually the second or third." No source found.
- "Do pressing and rotation work twice a week." The climber study in S12 used 3 to 4 times a week.

## Looked for and not found

- Any study that follows climbers over time and reports months or years per grade.
- Any trial of a full climbing plan, of phase order, or of phase length in climbers.
- Any trial of lighter weeks or tapering in climbers.
- Any controlled comparison of rest length between hard boulder attempts.
- Any evidence for a target number of sends below a goal grade, or for a healthy flash rate.
- Any trial showing that hangboarding, light or heavy, prevents finger injury.
- Any study of how fingers respond to 1 to 3 weeks off.
- A readable abstract of López-Rivera and González-Badillo 2012. The publisher blocked access, so its protocol is cited only as described in S1.
- The full text of S37. The publisher copies were blocked. Its percentages were seen only in secondary sources and are not used here.

## Trad plans (added for 1.2)

- A trad plan uses the sport plan unchanged. No study compares training for trad and sport climbing, so this is a coaching choice, not evidence.
- "Work hard moves, repeat laps and practice falls on bolted routes or a top rope, not on gear you placed." Cautious coaching choice with no study behind it. The sport sessions ask for repeated tries, laps and planned falls, and those assume fixed protection. The line appears on project, power endurance, test and endurance rope sessions, and wherever falling practice is planned.
- The plan says it does not teach gear placement, anchors or rope systems, and points to a qualified guide or instructor.

## Verdict count

61 items: 7 unsafe, 3 contradicted, 25 partly supported, 21 coaching convention, 5 supported.
