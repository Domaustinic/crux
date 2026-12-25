# Evidence: injury list (js/injuries.js)

40 entries, 17 with `first: true`. Checked December 24, 2026.

## How to read this

- Support: strong = guideline, consensus or systematic review that says it directly; moderate = cohort, case series or major medical body patient page; weak = small series, case report, expert opinion, or our inference.
- Read: "abstract" means only the abstract was read. "Full text" for papers means the open text through Europe PMC or NCBI, searched for the relevant passages, not read end to end. "Page" means the public page, relevant sections.
- PubMed and PMC web pages answer scripts with a bot check. That was not bypassed. Titles and abstracts were confirmed through NCBI's own E-utilities API by PubMed ID. All other links returned 200 with the expected title. The UIAA PDF has no HTML title; its text was extracted and read.
- JOSPT guidelines were abstract only, apart from the 2021 low back pain one. Their abstracts are mostly scope statements, so they are further reading. The claims rest on the other sources in the same entry.

## How tags were chosen

No study has tested a list of climbing loads to remove for each injury. **Every `omit` list is a judgment.** The source gives the mechanism or the "avoid what hurts" advice; mapping that to app tags is ours.

- `first: true`, hand, wrist and biceps tear: all climbing tags plus hang, pull, press, overhead, wrist and legs. Legs is out because the tag includes deadlifts, which need grip. Knee and spine stay.
- `first: true`, everything else: every tag. The entry says no training before assessment.
- `climb` stays only where a source supports reduced or modified activity instead of full rest. Where that support is general and not about climbing, it is marked weak below.
- Wrist sprain, hamstring strain, hip strain and ankle sprain remove `climb` without `first`, because the sources advise stopping activity early on but describe mild cases as manageable at home.
- Maxgrip and dynamic come out of nearly every entry as a precaution.

## Tag choice by entry

| Entry | Why these tags | Climb stays? | Basis for tags |
|---|---|---|---|
| finger-pulley | Crimp is the mechanism; UIAA says diagnosis first and no climbing for a period after a single rupture | No | moderate |
| lumbrical | Pocket is the mechanism; other finger loads are precaution | Yes: UIAA lists less intensive, open-handed climbing for other finger injuries | moderate for pocket, weak for the rest |
| flexor-tenosynovitis | Full crimp, campus, dynamic moves linked; pump is precaution (sustained load) | Yes: clinic advised easy climbing on large holds near vertical | moderate |
| finger-capsulitis | Crimp gives high joint pressure; pocket, dynamic and hang are precaution | Yes, but the clinic protocol starts with 0 to 14 days off. The app cannot time this, so `ease` says it | moderate for crimp, weak for the rest |
| finger-collateral | Whole list is precaution | Yes: sport with protection is described as possible | weak |
| finger-growth-plate | Repeated finger load is the cause; untreated damage can be permanent | No | strong |
| finger-fracture | Unassessed structural injury | No | moderate |
| trigger-finger | Repeated gripping should be avoided or reduced | Yes, only if symptom free. Sources do not discuss climbing | weak |
| ulnar-wrist | Precaution, mixed diagnoses | Yes. No source says climbing is safe or unsafe here | weak |
| wrist-sprain | Rest from strenuous use; hidden scaphoid fracture | No | moderate |
| carpal-tunnel | Repeated use and bent wrist raise pressure; numbness means assess first | No | moderate |
| hook-of-hamate | Flexor tendon pressure from gripping is the cause | No | moderate |
| wrist-fracture | Unassessed fracture | No | moderate |
| medial-elbow | Avoid painful activity; braces are used during activity | Yes | moderate |
| lateral-elbow | Stop or reduce painful activity; press and wrist added because the tendon steadies the wrist | Yes, reduced | moderate |
| front-elbow | Avoid heavy lifting (from advice on tears); legs because of deadlifts | Yes. No source addresses this | weak |
| distal-biceps-tear | Tendon does not reattach by itself | No | moderate |
| elbow-fracture | Unassessed fracture or dislocation | No | moderate |
| rotator-cuff | Limit overhead activity that causes symptoms | Yes, easy only | moderate for overhead, weak for the rest |
| slap-labrum | Pain with overhead lifting; activity change plus therapy first | Yes. One climber case report resumed activity gradually | weak |
| shoulder-instability | Dislocation or repeated slipping needs assessment | No | moderate |
| biceps-long-head | Worse with overhead lifting; avoid what hurts | Yes | weak |
| neck-pain | Falls and jolts are a known cause of neck sprain; the rest is precaution | Yes | weak |
| neck-nerve | Numbness or weakness | No | moderate |
| low-back | Stay active, so climb stays; heavy and jolting loads are precaution | Yes | strong for staying active, weak for the tags |
| back-nerve | Nerve signs. Guidelines allow exercise, so stopping everything is deliberately cautious until assessed | No | moderate |
| hamstring | Heel hook is the mechanism; rest from the causing activity | No | moderate |
| hip-impingement | Twisting and squatting provoke pain; heel hooks, landings and dynamic are precaution | Yes: NHS says keep moving without overdoing it | weak |
| hip-strain | Avoid load on the hip for the first days | No | moderate |
| knee-meniscus | High step, drop knee, heel hook and falls are the mechanisms | No | moderate |
| knee-ligament | Unstable knee risks more damage | No | moderate |
| kneecap-pain | Squatting and jumping provoke it | Yes | moderate |
| kneecap-dislocation | Needs checking even if it went back | No | moderate |
| ankle-sprain | Rest, no return to sport early on | No | moderate |
| ankle-foot-fracture | Unassessed fracture | No | moderate |
| achilles | Reduce aggravating and high-impact activity; heelhook and legs are precaution | Yes, easy only | moderate for impact, weak for the rest |
| achilles-rupture | Needs prompt diagnosis | No | moderate |
| heel-pain | Rest the heel; shoe edge pressure on the back of the heel | Yes | weak |
| toe-shoe-pain | Tight shoes are the cause; tags are precaution | Yes | weak for the tags |
| concussion | Medical assessment first | No | strong |

## Claims

PM = https://pubmed.ncbi.nlm.nih.gov/ID/ . OI = https://www.orthoinfo.org/bodypart/ (AAOS). NHS = https://www.nhs.uk/ . UIAA = https://theuiaa.org/documents/safety/UIAA_Medical_SportClimbing.pdf

| Claim | Source | Study type | Support | Read |
|---|---|---|---|---|
| Crimping is the mechanism for pulley injury; A2, A3, A4 most at risk; ultrasound first | PM 33966972 | Narrative review | moderate | abstract |
| Pulley care depends on grade; both conservative and surgical groups did well | PM 37701320 | Systematic review of 4 small studies | moderate | abstract |
| Single pulley rupture: diagnosis first, then a period with no climbing | UIAA | Expert factsheet | moderate | full text |
| A pop then swelling may be a torn tendon and needs a physician | UIAA | Expert factsheet | moderate | full text |
| Lumbrical tears come from one-finger pockets with neighbors curled | PM 12631495, 38924964 | 3 cases; cadaver study | moderate | abstract |
| 57 of 60 patients with lumbrical signs were climbers, all recovered; severe grades took longer | PM 29591320 | Case series | moderate | abstract |
| Climbers' reported triggers for tenosynovitis: hard training, repeated single moves, crimping; 91% cut load; all resumed; symptoms averaged 30.5 weeks | PM 35741336 | Retrospective series, n=65 | moderate | full text |
| Clinic advice: open grip, easy climbing, large holds, near-vertical walls | PM 35741336 | Same | moderate | full text |
| Capsulitis: middle finger PIP most affected; crimp likely linked; 0 to 14 days off, then stepwise | PM 39902135 | Case series, n=50 | moderate | full text |
| Capsulitis can be repeated load or one trauma; crimp sparingly on return | PM 37325798 | Single case | weak | full text |
| Undertreated finger joint and ligament injuries can cause lasting disability; splinted sport may be possible | PM 25455398 | Narrative review | moderate | abstract |
| 17 of 42 elite climbers had injured a PIP collateral ligament | PM 10949000 | Cross-sectional | moderate | abstract |
| Growth plate injuries: 98% at the PIP joint, 74% fractures | PM 41424400 | Scoping review, 11 studies | strong | abstract |
| Most frequent sport-specific injury in adolescent climbers; 36 of 37 from repeated stress | PM 34817275 | Prospective case series | moderate | abstract |
| Untreated growth plate injury can permanently impair the finger; pain at the back of the PIP joint needs careful assessment | PM 31103479, 36508599 | Case series; critical review | strong | abstract |
| Finger fracture first aid and emergency signs | NHS conditions/broken-finger | Patient page | moderate | page |
| Trigger finger: avoid or reduce repeated gripping; splint; stuck finger may need a doctor | OI hand-wrist/trigger-finger, NHS conditions/trigger-finger, PM 39716186 | Patient pages; narrative review | moderate | page, abstract |
| Ulnar-side injuries most common in climbers' wrists; many had more than one diagnosis; a third had lasting discomfort | PM 37800447 | Case series, 78 injuries | moderate | abstract |
| Ulnar wrist imaging must be matched to symptoms, since findings occur without pain | PM 28185125 | Narrative review | moderate | abstract |
| Wrist sprain can hide a scaphoid fracture; see a doctor if pain and swelling pass 48 hours | OI hand-wrist/wrist-sprains | Patient page | moderate | page |
| PRICE for the first 2 to 3 days, then gentle movement; emergency signs | NHS conditions/sprains-and-strains | Patient page | moderate | page |
| Carpal tunnel: symptoms, night splint, lasting loss if untreated | OI hand-wrist/carpal-tunnel-syndrome, NHS conditions/carpal-tunnel-syndrome | Patient pages | moderate | page |
| Carpal tunnel is described in climbers | PM 8792052 | Narrative review, 1996 | weak | abstract |
| Hamate hook fractures in climbers from tendon pressure; X-ray then CT or MRI; treated by stress reduction | PM 27793442 | Case series, n=12 | moderate | abstract |
| Late hamate diagnosis: tendon rupture, nonunion, nerve compression | PM 30431614 | Literature review, 120 patients | moderate | full text |
| Broken arm or wrist emergency signs and first aid | NHS conditions/broken-arm-or-wrist | Patient page | moderate | page |
| Medial elbow is the most common elbow problem in climbers; brachialis injury is rare outside climbing | PM 36757124 | Narrative review | moderate | abstract |
| Medial elbow care: activity change, brace, then strengthening; ulnar nerve symptoms possible | OI elbow/medial-epicondylitis-golfers-elbow, PM 26001427 | Patient page; review | moderate | page, abstract |
| Snap, tingling, or swelling with fever in the arm needs care | NHS symptoms/elbow-and-arm-pain | Patient page | moderate | page |
| Tennis elbow: reduce aggravating activity, strap, see a clinician after 2 weeks | NHS conditions/tennis-elbow, OI elbow/tennis-elbow-lateral-epicondylitis | Patient pages | moderate | page |
| Partial distal biceps tear can cause vague elbow pain and weakness | PM 35591898 | Narrative review | moderate | abstract |
| Full distal biceps tear: pop, bulge, does not reattach, pain may fade | OI elbow/biceps-tendon-tear-at-the-elbow | Patient page | moderate | page |
| Full rupture repair advised within 3 to 4 weeks | PM 23016111 | Clinical review, 2012 | moderate | abstract |
| Bouldering trauma: ankle fractures 40%, radial head fractures 7%, elbow dislocations 6% | PM 42155532 | Retrospective cohort, n=176, one hospital | moderate | abstract |
| Elbow dislocation from a fall on an outstretched hand; nerve check needed | OI elbow/elbow-dislocation | Patient page | moderate | page |
| Shoulder impingement is common in climbers from overhead reaching | UIAA | Expert factsheet | weak | full text |
| Limit overhead activity that causes symptoms, plus physical therapy | OI shoulder/shoulder-impingementrotator-cuff-tendinitis | Patient page | moderate | page |
| Urgent shoulder signs; 2 week check | NHS symptoms/shoulder-pain (not linked in the app) | Patient page | moderate | page |
| Symptomatic SLAP: therapy and activity change first | PM 34272296 | Current concepts review | moderate | abstract |
| SLAP in a climber after a far reach in abduction and rotation | PM 26500357 | Single case | weak | abstract |
| SLAP symptoms: catching, grinding, about to pop out | OI shoulder/slap-tears | Patient page | moderate | page |
| Dislocation recurrence depends on age, demands and damage | PM 36706837 | Current concepts review | moderate | abstract |
| Dislocated shoulder: emergency care, do not reduce it yourself | NHS conditions/dislocated-shoulder | Patient page | moderate | page |
| Biceps tendinitis: front pain, worse overhead, avoid what hurts, bulge if torn | OI shoulder/biceps-tendinitis | Patient page | moderate | page |
| Long head problems go with cuff disease; evidence for rehab is sparse | PM 36978047, 38219522 | Scoping reviews | strong | abstract |
| Belayer's neck: breaks, prism glasses | https://www.climbing.com/gym-climbing/prevent-belayers-neck/ | Named physiotherapist, magazine | weak | article |
| Not a formal diagnosis; change position often | https://www.climbing.com/skills/belayers-neck/ (not linked in the app) | Magazine | weak | article |
| Neck warning signs | OI neck/neck-sprain, NHS symptoms/neck-pain-and-stiff-neck | Patient pages | moderate | page |
| Pinched neck nerve: arm pain, numbness, weakness | OI neck/cervical-radiculopathy-pinched-nerve | Patient page | moderate | page |
| Low back pain: stay active, exercise; also usable with leg pain | PM 34719942 | Clinical guideline | strong | full text |
| 74.4% of 180 climbers aged 13 to 19 had back complaints in 12 months, mostly low grade | PM 38186399 | Cross-sectional | moderate | abstract |
| Back and sciatica emergency signs | NHS conditions/back-pain, conditions/sciatica, conditions/slipped-disc | Patient pages | strong | page |
| Heel hooks often cause hamstring injury; rehab needs concentric strength too | PM 33189522 | Narrative review | moderate | abstract |
| Hamstring first care, warning signs, avulsion, adolescent risk | NHS conditions/hamstring-injury, OI hip-thigh/hamstring-muscle-injuries | Patient pages | moderate | page |
| Hip impingement: twisting and squatting hurt; change activity, therapy | OI hip-thigh/femoroacetabular-impingement | Patient page | moderate | page |
| Hip warning signs; keep moving without overdoing it | NHS symptoms/hip-pain | Patient page | moderate | page |
| Hip strain: keep weight off for the first few days | OI hip-thigh/hip-strains | Patient page | moderate | page |
| Knee mechanisms: heel hook 40.3%, fall 22.1%, high step 20.8%, drop knee 16.9%; medial meniscus tear most common; IT band strain with heel hooks | PM 32004071 | Case series, 77 injuries | moderate | abstract |
| Meniscus: walkable at first, stiffens over 2 to 3 days, many need no immediate surgery | OI kneelower-leg/meniscus-tears | Patient page | moderate | page |
| ACL: pop, swelling within 24 hours, more damage if you carry on | OI kneelower-leg/anterior-cruciate-ligament-acl-injuries | Patient page | moderate | page |
| MCL and LCL symptoms, bracing | OI kneelower-leg/collateral-ligament-injuries | Patient page | moderate | page |
| Knee urgent signs | NHS symptoms/knee-pain | Patient page | moderate | page |
| Kneecap pain is worse with squatting, stairs, jumping, long sitting | PM 31475628, OI kneelower-leg/patellofemoral-pain-syndrome | Guideline; patient page | strong | abstract, page |
| Dislocated kneecap needs checking even if it goes back; no sport until strength returns | NHS conditions/dislocated-kneecap | Patient page | moderate | page |
| Ankle sprain: rest from sport, then rehab; incomplete rehab is the main cause of instability | OI foot-ankle/sprained-ankle | Patient page | moderate | page |
| Ottawa rules (weight bearing and bone tenderness) are accurate for ruling out fracture | PM 12595378 (not linked in the app) | Systematic review | strong | abstract |
| Ankle and heel fracture signs; falls can also injure the spine | NHS conditions/broken-ankle, OI foot-ankle/calcaneus-heel-bone-fractures | Patient pages | moderate | page |
| Climbers' feet: ankle sprains 27.8%, heel bursitis 19.4%, Achilles 12.5%, plantar fasciitis 5.6%; shoe edge presses the heel | PM 23536501 | Cross-sectional, n=144 | moderate | abstract |
| Achilles: cut aggravating activity, low impact, pop means see a doctor | OI foot-ankle/achilles-tendinitis | Patient page | moderate | page |
| Achilles rupture signs; link with some antibiotics and steroids | OI foot-ankle/achilles-tendon-rupture-tear | Patient page | moderate | page |
| Heel and arch pain care and warning signs | NHS symptoms/foot-pain/heel-pain, conditions/plantar-fasciitis | Patient pages | moderate | page |
| Tight climbing shoes: forefoot load, nail damage, hallux valgus and rigidus | PM 24147257, UIAA | Narrative review; factsheet | moderate | abstract, full text |
| Bunion care and warning signs | NHS conditions/bunions | Patient page | moderate | page |
| Concussion: early light activity instead of strict rest (statement covers children and adolescents) | PM 38044802, 37316210 | Consensus | strong | abstract |
| Head injury emergency signs, 24 hour supervision, alcohol and driving | NHS conditions/head-injury-and-concussion | Patient page | strong | page |

## Entries resting on weak evidence

- finger-collateral, front-elbow, hip-impingement, slap-labrum, biceps-long-head: little or no climbing research on what to remove.
- neck-pain: no peer-reviewed study of belayer's neck was found. It rests on one named physiotherapist and general neck pages.
- ulnar-wrist: climbing data describe who gets it, not which loads are safe.
- trigger-finger, heel-pain, toe-shoe-pain: the general advice is sound, but the climbing tags are inference.

## Looked for and not found, or left out

- Dupuytren's disease: papers on climbers exist, but nothing found supports removing a training load.
- De Quervain's and intersection syndrome, stress fracture of the lower back: searches returned nothing on climbers.
- Hip impingement or labral tears in climbers: no peer-reviewed study found.
- Return to climbing after shoulder dislocation: none found.
- TFCC as its own entry: folded into ulnar-wrist, because climbers' studies report the area as a mix of diagnoses.
- Full text of the concussion consensus statement and the Concussion Recognition Tool: publisher blocks scripts. CDC pages also refused. No return-to-sport stages or timelines are given.
- Climbing-specific clinic articles on theclimbingdoctor.com and mendcolorado.com: blocked, so not used.
- Exercise doses, sets, reps and return dates: left out on purpose under the contract.

## Limits the app should respect

- Belaying, shoe fit, side pulls and underclings have no tag. The neck and toe entries tell the climber to manage belaying and shoes themselves. The finger entries do not mention side pulls or underclings, because no readable source covered them.
- "Legs" covers both squats and deadlifts, so hand injuries lose squats too.
- NHS thresholds are UK advice, written here without UK phone numbers.
