# Evidence: what a profile may change in a plan

Reviewed 2026-12-24. Module: `js/profile.js`. "Weak" often means expert opinion that is still the best available.
PubMed records and PMC text were read through the NCBI E-utilities API. The PubMed and PMC web pages show scripts a reCAPTCHA, which was not bypassed, so those titles were confirmed through the API and not on the page itself.

## Boundaries

| Group | Age | Why |
|---|---|---|
| child | under 12 | NSCA describes adolescence as starting at about 12 in girls and 14 in boys. The profile has no sex field, so the lower age is used. Only the wording of notes differs from teen. |
| teen | 12 to 17 | BMC and UIAA campus guidance covers everyone under 18. Fingers finish growing at about 16 to 17 (UIAA), so 18 is the cautious edge. |
| adult | 18 to 34 | No rule. |
| no birth date | unknown | Treated like under 18 for hangs, small crimps, explosive moves and added weights, because the app cannot tell who is still growing. The app only asks for a birth date in the profile. The sample climbers count as adults. This is a design choice, not a research finding. |
| older | 35 and up | The entry age of the one climbing study of older athletes (Lutter 2019), not a biological threshold. Changes notes only. |

## Claims used

| Claim | Source | Study type | Support | Read |
|---|---|---|---|---|
| Under 18: no feet-off or dynamic campusing (`dynamic`) | https://services.thebmc.co.uk/modules/article.aspx?id=4210 | Guidance, approved by UIAA Medical Commission | Moderate (expert consensus) | Article |
| Growth plates are the weak point; avoid full crimps and dynamic moves to crimps; stop for pain; MRI may be needed (`crimp`) | https://www.thebmc.co.uk/media/files/240221_Growth%20Plate%20Injuries%20Info%20sheet_v1_0.pdf | Expert guide | Moderate | Full text |
| Fingers grow until about 16 to 17; reduce intensity and do not increase finger strengthening in the growth spurt; use growth charts about every three months | https://theuiaa.org/documents/safety/UIAA_Medical_SportClimbing.pdf | Expert guidance | Moderate | Full text |
| Defer campus board and added-weight training until growth plates close (`hang`) | https://pubmed.ncbi.nlm.nih.gov/43080250/ | Registry, cross-sectional, 488 injured climbers | Weak: author recommendation, not tested by the data | Full text (PMC13793008) |
| Growth plate injury is the most common injury in adolescent climbers (45.3 percent); authors advise less crimping and load monitoring | https://pubmed.ncbi.nlm.nih.gov/39995613/ | Prospective single-center case series, 95 patients | Moderate for frequency, weak for causes | Full text (PMC11848689) |
| Counter-evidence: campus board, added weight, weekly hours and preferred grip were not significantly linked to growth plate injury | same as above | same; injured climbers only | Weak (no uninjured controls) | Full text |
| Injured ages 10 to 18, mean 14; 98 percent at the middle finger joint | https://pubmed.ncbi.nlm.nih.gov/41424400/ | Review, 11 studies, 98 climbers | Moderate | Abstract |
| Youth strength training 2 to 3 times a week on nonconsecutive days; relatively safe when well designed and supervised | https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf | Position statement | Strong for strength training, weak when applied to climbing | Relevant sections |
| No one-rep maximums or ballistic lifts before skeletal maturity; supervision; learn lifts without weight | https://www.healthychildren.org/English/healthy-living/sports/Pages/strength-training.aspx | Medical society parent guidance | Moderate. NSCA differs: supervised maximum testing can be safe | Article |
| Weekly organized sport hours no higher than age; two days off a week; delay specialization | https://www.nata.org/sites/default/files/youth_sports_specialization_recommendations.pdf | Official statement | Moderate, not climbing specific | Full text |
| 68 percent of injuries at 35 and over were overuse; impingement led degenerative conditions; age did not correlate with overuse | https://pubmed.ncbi.nlm.nih.gov/31668938/ | Single-center surveillance, 198 patients | Weak to moderate | Abstract |
| Age is not linked to greater exercise-induced muscle damage | https://pubmed.ncbi.nlm.nih.gov/40174882/ | Meta-analysis, 36 studies | Moderate, not climbers | Abstract |
| Trained men of about 52 recovered no more slowly than men of about 22 | https://pubmed.ncbi.nlm.nih.gov/34566669/ | Controlled crossover, 8 per group, squats | Weak (small) | Abstract |
| Masters endurance athletes may recover more slowly after muscle-damaging exercise | https://pubmed.ncbi.nlm.nih.gov/26402439/ | Narrative review | Weak | Abstract |
| Recovery data over 65 are too inconsistent for clear advice | https://pubmed.ncbi.nlm.nih.gov/37395837/ | Scoping review, 27 studies | Moderate | Abstract |
| Older leg tendons still adapt to loading, similar in size to younger adults over 12 to 14 weeks | https://pmc.ncbi.nlm.nih.gov/articles/PMC5835978/ | Mini review | Weak to moderate, legs only. A 2022 meta-analysis (https://pubmed.ncbi.nlm.nih.gov/35657492/, abstract) reports larger effects in "adult" participants, so size may differ | Abstract, introduction and conclusion |
| Evidence on age, experience and training volume as overuse risks conflicts; body weight not linked; strength training prevented shoulder and elbow injury | https://pubmed.ncbi.nlm.nih.gov/38162697/ | Systematic review, 34 studies | Moderate | Abstract and discussion of age |
| Tendons may need at least two years to adapt | https://theuiaa.org/documents/safety/UIAA_Medical_SportClimbing.pdf | Expert statement, no citation given | Weak | Full text |
| Regular fingerboarding: more finger trouble in advanced men under 6 years, less in climbers with 6 or more | https://pubmed.ncbi.nlm.nih.gov/37550103/ | Survey, 434 climbers | Weak (self-report, association) | Abstract |
| Strength and endurance decide performance; build counts less, with conflicting evidence | https://pubmed.ncbi.nlm.nih.gov/39216626/ | Systematic review, 74 studies | Moderate | Abstract |
| Trainable variables explained 46 percent of ability, anthropometry under 4 percent | https://pubmed.ncbi.nlm.nih.gov/26453999/ | Cross-sectional, 41 climbers | Weak to moderate | Abstract |
| Similar ape index and BMI in intermediate and elite climbers | https://pubmed.ncbi.nlm.nih.gov/43019555/ | Cross-sectional, 44 climbers | Weak to moderate | Abstract |
| Low energy availability harms health and performance | https://pubmed.ncbi.nlm.nih.gov/37752011/ | IOC consensus | Strong | Abstract |
| Many high-level climbers do not meet energy needs | https://pubmed.ncbi.nlm.nih.gov/40875976/ | Narrative review | Moderate (the 2027 study above found adequate intake) | Abstract |
| Amenorrhea in 15.8 percent of elite women, at relatively normal BMI (basis for "does not always show in your weight" and the missed-period sign) | https://pubmed.ncbi.nlm.nih.gov/36032265/ | Survey, 114 athletes | Moderate, low response | Abstract |
| Men and women gained similar muscle and lower-body strength from the same training; relative upper-body strength gains favored women | https://pubmed.ncbi.nlm.nih.gov/32218059/ | Meta-analysis | Moderate, not climbers | Abstract |
| Evidence is too mixed to say cycle phase changes strength or training results | https://pubmed.ncbi.nlm.nih.gov/37033884/ | Umbrella review | Moderate | Abstract |
| Performance factors differ somewhat by sex in high-level climbers, but training research is too limited for specific recommendations; most participants are men | https://pubmed.ncbi.nlm.nih.gov/41586007/ | Systematic review, 246 studies | Moderate | Abstract and passages of full text (PMC12827595) |
| Low energy availability affects male and female athletes | https://pubmed.ncbi.nlm.nih.gov/37752011/ | IOC consensus | Strong | Abstract |
| Avoid activities with a risk of falling during pregnancy | https://www.nhs.uk/pregnancy/keeping-well/exercise/ | National health service advice | Moderate, does not name climbing | Relevant section |

## Judgment calls

- Sex adds health notes and never changes sessions. No source gives a sex-specific climbing program. The growth limits apply to everyone under 18, because the app cannot tell when growth has finished.
- Hybrid plans mix the bouldering and sport templates. The mix, the turn taking, the phase lengths and peaking twice for two dates are coaching choices, with no trial behind them. The total number of hard days is kept close to a one-goal plan.
- `hang` is removed for all minors, which goes beyond the sources: they name added weight and the growth spurt. The tag cannot separate light from heavy hangs, and the app cannot assess skeletal maturity. The note tells the climber this.
- `crimp` is removed, while the BMC says to avoid full crimps "where possible". The tag cannot separate grip types.
- `hardPerWeek: 3` and `hardGapDays: 1` for minors transfer strength training guidance to hard climbing. The note says so.
- `maxgrip` is not removed for minors. No source says young climbers must avoid hard climbing.
- The two-day weekly rest and hours limit have no field in the rules, so they appear as a coach note only.

## Looked for and not found

- An IFSC youth training guideline, or an IFSC age limit for hangboards.
- A tested safe age, weekly volume or load threshold for young climbers. A 2026 review (https://pubmed.ncbi.nlm.nih.gov/43125500/, abstract) says load thresholds remain poorly defined.
- The recommendations inside the IOC youth statement (https://pubmed.ncbi.nlm.nih.gov/26084524/) and the AAP clinical reports on resistance training (https://pubmed.ncbi.nlm.nih.gov/32457216/) and specialization (https://pubmed.ncbi.nlm.nih.gov/27573090/). Only abstracts were readable and they give no specifics, so no claim rests on them.
- Any trial of rest days, session limits or finger training by age in climbers over 35.
- Finger tendon or pulley adaptation compared by age.
- Evidence that height, weight or ape index should change training.
