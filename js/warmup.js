// Warm-up library and builder. Evidence for every line is in docs/evidence/warmup.md.
const P = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const S = {
  schw: ['Sport climbing from a medical point of view, Schweizer 2012', 'https://smw.ch/index.php/smw/article/view/1599'],
  bow: ['Crimp grip and pulley study, Schweizer 2001', P(11165286)],
  balg: ['Pulley injury handout with warm-up advice, Balgrist University Hospital', 'https://www.balgrist.ch/fileadmin/user_upload/Fachbereiche/Orthopaedie/Hand/Treatment-of-Flexor-Pulley-Injury-in-Rock-Climbers.pdf'],
  han: ['Three 10-minute warm-ups compared in climbers, Han 2025', 'https://www.jssm.org/jssm-24-84.xml-Fulltext'],
  quar: ['Overuse injury prevention in climbers, systematic review, Quarmby 2023', 'https://www.frontiersin.org/articles/10.3389/fspor.2023.1269870/full'],
  mac: ['Priming exercise in trained climbers, MacDougall 2023', P(37607294)],
  uiaa: ['Medical advice for young climbers, UIAA', 'https://theuiaa.org/documents/safety/UIAA_Medical_SportClimbing.pdf'],
  adol: ['Injuries and habits of adolescent climbers, 2025', P(39995613)],
  delphi: ['International expert consensus on warm-ups, Boullosa 2026', P(42476526)],
  ramp: ['RAMP warm-ups, Jeffreys, UKSCA', 'https://cdn.uksca.org.uk/assets/pdfs/UkscaIqPdfs/ramp-warmups-more-than-simply-shortterm-preparation-636825390373342631.pdf'],
  frad: ['Warm-up and performance, meta-analysis, Fradkin 2010', P(19996770)],
  inj: ['Warm-up and injury, review of trials, Fradkin 2006', P(16679062)],
  temp: ['Muscle temperature and force, meta-analysis, Wilson 2025', P(39864808)],
  upper: ['Upper body warm-ups, systematic review, McCrary 2015', P(25694615)],
  dyn: ['Dynamic stretching, review, Opplert and Babault 2018', P(29063454)],
  stat: ['Static stretching and strength, systematic review, Kay and Blazevich 2012', P(21659901)],
  behm: ['Stretching, performance and injury, systematic review, Behm 2016', P(26642915)],
  cool: ['Do we need a cool-down? Van Hooren and Peake 2018', P(29663142)],
  sore: ['Stretching and muscle soreness, Cochrane review 2011', P(21735398)],
  post: ['Stretching after exercise, meta-analysis, Afonso 2021', P(34025459)],
  nhs: ['How to warm up before exercising, NHS', 'https://www.nhs.uk/live-well/exercise/how-to-warm-up-before-exercising/'],
  aSh: ['Shoulder conditioning program, AAOS', 'https://orthoinfo.aaos.org/en/recovery/rotator-cuff-and-shoulder-conditioning-program/'],
  aFt: ['Foot and ankle conditioning program, AAOS', 'https://orthoinfo.aaos.org/en/recovery/foot-and-ankle-conditioning-program/'],
  aHip: ['Hip conditioning program, AAOS', 'https://orthoinfo.aaos.org/en/recovery/hip-conditioning-program/'],
  aSp: ['Spine conditioning program, AAOS', 'https://orthoinfo.aaos.org/en/recovery/spine-conditioning-program/'],
  haas: ['Mobility and strength moves for climbers, Outside', 'https://www.outsideonline.com/health/training-performance/climbing-injury-prevention-exercises/'],
  vagy: ['Wrist and finger warm-up, Climbing', 'https://www.climbing.com/skills/warm-up-wrists-and-fingers/'],
  hoop: ["10-minute warm-up for climbers, Hooper's Beta", 'https://www.hoopersbeta.com/library/proper-warm-up-for-climbers'],
  tfc: ['Finger warm-ups, Training for Climbing', 'https://trainingforclimbing.com/finger-warm-ups/'],
  tb: ['How to warm up for bouldering, TrainingBeta', 'https://www.trainingbeta.com/how-to-warm-up-for-a-bouldering-session/'],
  grip: ['Shoulder exercises for climbers, Gripped', 'https://gripped.com/indoor-climbing/three-shoulder-exercises-many-climbers-miss/'],
  bmc: ['Train for bouldering, Lattice for the BMC', 'https://thebmc.co.uk/en/how-to-train-for-bouldering'],
};

export const PHASES = [
  { key: 'raise', name: 'Raise', why: 'Gets you warm with easy movement. A warmer muscle produces force faster, though its peak force changes little.' },
  { key: 'mobilise', name: 'Mobilize', why: 'Moves your joints through the range you are about to use. Keep it moving: static stretches of 60 seconds or more per muscle can briefly reduce strength, while shorter ones have little effect.' },
  { key: 'activate', name: 'Activate', why: 'Light, controlled work for the shoulders, trunk, hips and ankles. These are common coaching choices, and no trial shows that one exercise is essential.' },
  { key: 'fingers', name: 'Fingers', why: 'Gentle finger movement before you load your hands. It does not replace easy climbing, which is what changed the finger tendons and pulleys in the one group that measured it.' },
  { key: 'climb', name: 'Easy climbing', why: 'Builds load on the fingers a little at a time. In a small study the tissue around the finger tendons kept adapting over the first 100 to 120 climbing moves.' },
  { key: 'potentiate', name: 'Build up', why: 'The last step up in effort, so your first hard try is not a shock. Keep it short and rest before you start.' },
];

// gear: 'none' unless stated. adult: true means it is left out while you are still growing.
export const EXERCISES = [
  // Raise
  { id: 'march', phase: 'raise', name: 'March on the spot', min: 3, omit: [],
    how: 'Stand tall and march on the spot, then march a few steps forward and back. Bend your elbows and swing your arms in time with your steps, with soft fists. Keep going for 3 minutes. You should feel warmer and breathe a little faster, but still be able to talk.',
    why: 'Easy whole-body movement raises your temperature, and it needs no equipment or space.', easy: 'March slowly and keep your feet low.', s: [S.nhs, S.temp] },
  { id: 'heel-digs', phase: 'raise', name: 'Heel digs', min: 1, omit: [],
    how: 'Place one heel on the floor in front of you with the toes up, then swap sides in a steady rhythm. Punch gently forward with each dig and keep a slight bend in the standing leg. Aim for about 60 in a minute. It should feel light and rhythmic.',
    why: 'It keeps your temperature rising and gets your legs and arms working together.', easy: 'Skip the punches and go at half the pace.', s: [S.nhs] },
  { id: 'knee-lifts', phase: 'raise', name: 'Knee lifts', min: 1, omit: ['knee'],
    how: 'Stand tall and lift one knee, touching it with the opposite hand, then swap. Keep your back straight, your stomach gently tight and a slight bend in the standing leg. Do about 30 lifts in 30 seconds, rest, and repeat if you want to. You should feel your hips loosen and your breathing pick up.',
    why: 'It adds hip movement while you are still getting warm.', easy: 'Hold a wall and lift only as high as is comfortable.', s: [S.nhs] },
  { id: 'brisk-walk', phase: 'raise', name: 'Brisk walk or easy bike', min: 5, omit: [],
    how: 'Walk briskly or pedal an exercise bike against light resistance. The walk to the gym or crag counts if you start climbing soon after. Keep going for 5 to 10 minutes, until you feel warm or just begin to sweat. You should still be able to hold a conversation.',
    why: 'Low-impact movement raises your temperature without tiring the muscles you climb with.', easy: 'Walk at your normal pace.', s: [S.vagy, S.aSh] },
  { id: 'skipping', phase: 'raise', name: 'Skipping rope', min: 2, gear: 'rope', omit: ['fall', 'dynamic'],
    how: 'Hold the handles loosely with your elbows close to your sides. Make small jumps, just high enough to clear the rope, and land softly on the balls of your feet. Work for 30 to 60 seconds at a time with short rests. You should feel warm and springy, not out of breath.',
    why: 'It warms you quickly in a small space, and some young competition climbers already use it.', easy: 'Step over the rope one foot at a time, or march.', s: [S.adol, S.temp] },
  { id: 'jumping-jacks', phase: 'raise', name: 'Jumping jacks', min: 2, omit: ['fall', 'dynamic', 'overhead'],
    how: 'Start with your feet together and arms by your sides. Jump your feet apart as your arms sweep out and up, then jump back. Keep the landings quiet and the pace even, resting when you need to. You should feel your whole body warm up within a couple of minutes.',
    why: 'It is a no-equipment way to raise your temperature before you move on to mobility.', easy: 'Step out to each side instead of jumping.', s: [S.vagy] },
  { id: 'shoulder-rolls', phase: 'raise', name: 'Shoulder rolls', min: 1, omit: [],
    how: 'Let your arms hang loose while you march gently. Roll your shoulders forward 5 times, then backward 5 times, and repeat. Make the circles slow and as large as is comfortable. You should feel your upper back and neck relax.',
    why: 'It moves the shoulder blades before anything asks them to hold load.', easy: 'Do them sitting down.', s: [S.nhs] },

  // Mobilize
  { id: 'arm-circles', phase: 'mobilise', name: 'Arm circles', min: 1, omit: ['overhead'],
    how: 'Stand tall with your ribs down and your arms relaxed. Draw slow circles with straight arms, starting small and growing to your full comfortable range. Do about 10 forward and 10 backward as a starting point. It should feel smooth, with no pinch at the top.',
    why: 'Controlled dynamic movement increases range for a short time without the strength loss linked to long static stretches.', easy: 'Bend your elbows and circle them instead.', s: [S.dyn, S.haas] },
  { id: 'lunge-arm-wheels', phase: 'mobilise', name: 'Lunge with arm wheels', min: 2, omit: ['knee', 'legs', 'overhead'],
    how: 'Step into a long lunge with the back leg straight and the back heel free to lift. Sweep your arms forward and overhead, then pull your elbows back and down as your arms circle round. Do 3 slow repeats, then swap legs. You should feel the front of the back hip and your chest open, without arching your lower back.',
    why: 'It moves the hips and shoulders together, much as a long reach does.', easy: 'Take a shorter step, or do the arm part standing.', s: [S.haas, S.ramp] },
  { id: 'squats', phase: 'mobilise', name: 'Bodyweight squats', min: 1, omit: ['knee', 'legs'],
    how: 'Stand with your feet about shoulder width apart. Sit your hips down and back while your knees follow the line of your toes, then stand up. Begin shallow and go a little deeper on each one, for about 10 repeats as a starting point. Your thighs and hips should feel warm, not tired.',
    why: 'The squat is one of the basic patterns in the RAMP warm-up, and coaches use it to prepare for high steps and drop knees.', easy: 'Bend only about 10 cm, holding a wall if you like.', s: [S.ramp, S.nhs, S.tb] },
  { id: 'side-lunges', phase: 'mobilise', name: 'Side lunges', min: 1, omit: ['knee', 'legs'],
    how: 'Stand with your feet wide apart. Bend one knee and sit toward that side while the other leg stays straight, then move across to the other side. Keep moving slowly for about 5 each way as a starting point. You should feel the inner thigh of the straight leg lengthen.',
    why: 'Coaches use it to open the hips for high steps and wide positions.', easy: 'Keep your hips high and hold a wall.', s: [S.bmc, S.ramp] },
  { id: 'leg-swings', phase: 'mobilise', name: 'Leg swings', min: 1, omit: ['heelhook'],
    how: 'Hold a wall and stand on one leg. Swing the other leg forward and back, relaxed and under control, letting it rise a little more as it loosens. Do about 10, then swap sides. You should feel a light pull behind the thigh, never a jerk at the end.',
    why: 'Controlled dynamic stretching improves range for a short time, and fast bouncing appears less useful.', easy: 'Make the swings small and slow.', s: [S.bmc, S.dyn] },
  { id: 'rock-back', phase: 'mobilise', name: 'Rock forward and back', min: 1, omit: ['spine', 'wrist', 'knee'],
    how: 'Start on your hands and knees with your hands under your shoulders. Rock forward onto your arms and let your lower back dip, then pause for up to 5 seconds. Sit back toward your heels with your arms long and pause again. Repeat 5 to 10 times. Your back and shoulders should feel looser each time.',
    why: 'It moves the spine, hips and shoulders through a gentle range before you reach and twist on the wall.', easy: 'Make the movement smaller and skip the pauses.', s: [S.aSp] },
  { id: 'wrist-glides', phase: 'mobilise', name: 'Wrist and elbow glides', min: 1, omit: ['wrist'],
    how: 'Bend your elbows and curl your wrists in. Now straighten your elbows as you bend your wrists back, then reverse it in one smooth motion. Keep a steady rhythm for 30 seconds, rest, and do it again. You should feel movement along the forearm rather than a strong stretch.',
    why: 'It takes the forearm and wrist through their range while moving, instead of holding a long stretch.', easy: 'Do slow wrist circles with relaxed hands.', s: [S.vagy] },
  { id: 'palm-press', phase: 'mobilise', name: 'Moving palm press', min: 1, omit: ['wrist'],
    how: 'Press your palms together in front of your chest with your fingers up. Slowly lower your hands until you feel a mild stretch, pause for a second, spread your fingers, then come back up. Do 3 repeats. Stop lowering when your palms start to separate.',
    why: 'It takes the wrist toward the bent-back position used on slopers and mantles.', easy: 'Press more lightly and move through half the range.', s: [S.haas] },
  { id: 'ankle-letters', phase: 'mobilise', name: 'Ankle alphabet', min: 1, omit: [],
    how: 'Sit or stand with one foot off the floor. Draw the letters of the alphabet in the air with your big toe, moving only your foot and ankle. Get as far as you can in 30 seconds, then swap feet. It should feel loose and easy in every direction.',
    why: 'It moves the ankle in all directions before you stand on small footholds.', easy: 'Draw simple circles.', s: [S.aFt] },

  // Activate
  { id: 'scap-set', phase: 'activate', name: 'Shoulder blade setting', min: 1, omit: [],
    how: 'Lie on your front, or stand if there is no floor space. Draw your shoulder blades gently together and down, then ease off about halfway and hold for 10 seconds. Relax and repeat 3 to 5 times, keeping your neck soft. You should feel light work between the shoulder blades.',
    why: 'It is a low-load way to practice the shoulder position you want on the wall.', easy: 'Hold for 5 seconds.', s: [S.aSh] },
  { id: 'band-rotation', phase: 'activate', name: 'Band pull-outs, elbows in', min: 1, gear: 'band', omit: ['pull'],
    how: 'Hold a light band with your palms up, elbows bent and tucked by your sides. Rotate your hands apart while your shoulder blades draw gently together. Pause for a second, then return slowly, 10 to 12 times. You should feel the back of your shoulders working, with no shrugging.',
    why: 'Climbers gained range and some shoulder strength straight after a 10-minute routine that included this kind of band work.', easy: 'Use a lighter band. With no band, do the movement slowly with empty hands.', s: [S.han, S.hoop] },
  { id: 'band-row', phase: 'activate', name: 'Band row', min: 1, gear: 'band', omit: ['pull'],
    how: 'Loop a light band around something solid at waist height. Start with your arms forward, then pull your elbows straight back, close to your sides, and squeeze your shoulder blades together. Return slowly and do one set of about 8 to 12. It should feel easy to finish.',
    why: 'It wakes up the upper back with a load you control before you pull on holds.', easy: 'Stand closer so the band is looser.', s: [S.aSh, S.han] },
  { id: 'band-fly', phase: 'activate', name: 'Band reverse fly', min: 1, gear: 'band', omit: ['pull'],
    how: 'Hold a light band at chest height with your arms long, palms up and elbows slightly bent. Open your arms out to the sides, pause, and return with control. Do one set of 8 to 12. You should feel your upper back working while your neck stays relaxed.',
    why: 'A climbing physical therapist recommends one light set to get the shoulder blade muscles working before you climb.', easy: 'Take a wider grip on the band.', s: [S.haas] },
  { id: 'scap-shrugs', phase: 'activate', name: 'Hanging shrugs, feet helping', min: 1, gear: 'bar', omit: ['hang', 'overhead', 'pull'],
    how: 'Hold a bar or big holds with your feet on the floor or a chair, taking part of your weight. Keep your arms nearly straight, draw your shoulder blades down, hold for a second or two, then relax with control. Do 6 to 12 slow repeats. Your body should rise a little without your elbows bending.',
    why: 'Coaches use it to practice a supported shoulder position before full hanging.', easy: 'Put more weight through your feet.', s: [S.grip] },
  { id: 'bridge', phase: 'activate', name: 'Hip bridge', min: 1, omit: ['spine', 'heelhook'],
    how: 'Lie on your back with your knees bent and feet flat. Tighten your stomach and buttocks, then lift your hips until your shoulders, hips and knees form a line. Hold for up to 15 seconds, lower slowly, and do 2 or 3. You should feel your buttocks and the backs of your thighs, not a pinch in your back.',
    why: 'It works the back of the hips and thighs, which you use to pull with your feet on steep ground.', easy: 'Lift halfway and hold for 5 seconds.', s: [S.aSp] },
  { id: 'bird-dog', phase: 'activate', name: 'Bird dog', min: 1, omit: ['spine', 'wrist'],
    how: 'Start on your hands and knees with your back flat. Reach one arm forward, get your balance, then lift the opposite leg straight behind you. Hold for up to 15 seconds and swap sides, once or twice each. Your trunk should feel steady, with your hips level.',
    why: 'It trains you to keep your trunk still while an arm and the opposite leg reach.', easy: 'Lift only the arm or only the leg.', s: [S.aSp] },
  { id: 'brace', phase: 'activate', name: 'Stomach brace', min: 1, omit: [],
    how: 'Lie on your back with your knees bent and arms by your sides. Tighten your stomach so your lower back settles toward the floor. Hold for up to 15 seconds while you keep breathing, then relax, 2 or 3 times. It should feel firm but easy.',
    why: 'It is a gentle way to find trunk tension with no load on the arms or legs.', easy: 'Hold for 5 seconds.', s: [S.aSp] },
  { id: 'clamshell', phase: 'activate', name: 'Clamshell', min: 2, omit: ['knee'],
    how: 'Lie on your side with your knees bent and your feet together. Lift your top knee without letting your hips roll back, pause, and lower slowly. Do about 10 on each side. You should feel it at the side of your hip.',
    why: 'It works the muscles that turn the hip out, the direction you use to bring your hips close to the wall.', easy: 'Lift the knee only a little way.', s: [S.aHip] },
  { id: 'calf-raises', phase: 'activate', name: 'Calf raises', min: 1, omit: ['fall'],
    how: 'Stand with your weight even on both feet and one hand on a wall. Rise as high as you can onto the balls of your feet, then lower slowly. Do 10, rest, and do 10 more. You should feel your calves warm up.',
    why: 'It loads the calves and ankles, which hold you on small footholds.', easy: 'Do one set, or do them sitting.', s: [S.aFt] },
  { id: 'balance', phase: 'activate', name: 'One-leg balance', min: 1, omit: ['fall'],
    how: 'Stand beside a wall you can touch. Lift one foot and balance for up to 30 seconds, then swap. Take your shoes off if you want it harder. You should feel small corrections in your foot and ankle.',
    why: 'It practices ankle control before you stand on small holds and step down onto pads.', easy: 'Keep one or two fingers on the wall.', s: [S.aFt] },

  // Fingers
  { id: 'tendon-glides', phase: 'fingers', name: 'Finger tendon glides', min: 2, omit: [],
    how: 'Open your hand fully. Curl your fingers into a hook, open them, make a full fist, open them, then fold your fingers flat to your palm. That is one round. Do up to 10 smooth rounds with each hand, without squeezing hard. Your fingers should feel looser, and you should skip this if it hurts.',
    why: 'Hand and climbing therapists use it to move the finger tendons through their full range with almost no load.', easy: 'Slowly open and close your hands.', s: [S.hoop, S.vagy, S.haas] },
  { id: 'finger-spreads', phase: 'fingers', name: 'Finger spreads', min: 1, gear: 'band', omit: ['pocket', 'crimp'],
    how: 'Put a rubber band around your fingertips and keep your wrist straight. Spread your fingers wide, hold for about 5 seconds, and let them close slowly. Do about 6 with each hand. You should feel light work on the back of your forearm.',
    why: 'It works the muscles that open the hand, which climbing itself loads less.', easy: 'Do it without a band.', s: [S.vagy, S.haas] },
  { id: 'putty', phase: 'fingers', name: 'Putty or soft ball squeezes', min: 2, gear: 'putty', omit: ['crimp', 'pump'],
    how: 'Hold therapy putty or a soft ball in your palm. Squeeze slowly with all your fingers together, then open your hand fully. Start very lightly and build to a moderate squeeze over a minute on each side. Your forearm should feel warm, not pumped.',
    why: 'A hand surgeon who studies climbers suggests it as a first step, before easy climbing.', easy: 'Squeeze a rolled-up sock.', s: [S.schw] },
  { id: 'wrist-band', phase: 'fingers', name: 'Wrist circles against a band', min: 1, gear: 'band', omit: ['wrist'],
    how: 'Loop a light band around both hands with your elbows bent at your sides. Keep one wrist still and draw small circles with the other, both ways, for about 30 seconds. Swap hands. You should feel light, steady work around the wrist.',
    why: 'It gets the muscles that steady the wrist working before you grip.', easy: 'Do the circles without a band.', s: [S.vagy] },
  { id: 'big-hold', phase: 'fingers', name: 'Big hold, feet on', min: 1, gear: 'hold', omit: ['hang', 'overhead'],
    how: 'Hold the biggest, most comfortable holds you can find, with both feet on the floor or on large footholds. Keep your shoulders engaged and slowly let your hands take some of your weight. Stay for up to 30 seconds, moving your body from side to side. It should feel like a gentle stretch, not a test.',
    why: 'Coaches use it as a first taste of load for the hands and shoulders, with your feet in control.', easy: 'Keep almost all your weight on your feet.', s: [S.tb, S.tfc] },

  // Easy climbing
  { id: 'traverse', phase: 'climb', name: 'Easy traverse', min: 4, gear: 'wall', omit: ['climb'],
    how: 'Move sideways across a vertical wall, close to the ground, on large holds. Climb for 1 minute, rest for 30 seconds, and do that 3 times. Use an open hand and place your feet quietly. Your forearms should feel warm and never pumped.',
    why: 'Climbers had more shoulder range and some more upper-body strength after a 10-minute warm-up that included this. The small trial had no group that skipped warming up.', easy: 'Stay on the biggest holds and step down whenever you like.', s: [S.han] },
  { id: 'easy-climbs', phase: 'climb', name: 'Very easy climbs', min: 5, gear: 'wall', omit: ['climb'],
    how: 'Choose climbs so easy that you could talk your way up them. Climb slowly on large holds with an open hand, and climb or step down rather than jumping off. Rest a minute or two between them. Your fingers should feel looser with each one.',
    why: 'Climbing itself is the only warm-up shown to change how the finger tendons sit under the pulleys, so start it gently.', easy: 'Do fewer, with longer rests.', s: [S.schw, S.tb] },
  { id: 'build-climbs', phase: 'climb', name: 'Build up the grade', min: 8, gear: 'wall', omit: ['climb'],
    how: 'Climb a little harder each time, but stay at least two grades below your hardest, or on the easiest climbs in the gym if you are new. A hand surgeon suggests 8 to 12 boulder problems, or 3 to 4 routes of about 40 moves, counting your very easy climbs. He allows 20 to 30 minutes of climbing for this, so take longer than the time shown if you need it. You should finish every one without falling. If you feel pumped or stiff, repeat the same level and take more time.',
    why: 'In a small study the finger tissue kept adapting over the first 100 to 120 climbing moves, with difficulty rising through them.', easy: 'Stay at one easy level throughout.', s: [S.schw, S.balg, S.bow, S.tb] },

  // Build up
  { id: 'hold-practice', phase: 'potentiate', name: "Today's holds, gently", min: 3, gear: 'wall', adult: true, omit: ['climb', 'crimp'],
    how: 'Find two or three easy climbs with the hold type you will use today. Use an open hand first, then a half crimp if you plan to crimp, at a moderate effort. Rest for a minute between them. The holds should feel secure before you try hard.',
    why: 'Coaches advise loading your fingers in the positions you are about to use, a step at a time.', easy: 'Touch and hold the shapes with your feet on the floor.', s: [S.hoop, S.ramp] },
  { id: 'edge-hangs', phase: 'potentiate', name: 'Three easy edge hangs', min: 2, gear: 'hangboard', adult: true, omit: ['hang', 'crimp', 'overhead'],
    how: 'Use a comfortable edge of about 2.5 cm with your feet on the floor or a chair. Hold for 10 seconds with your shoulders engaged, then rest for 30 seconds. Do 3, taking a little more weight on your hands each time. Every one should feel comfortable, with plenty left.',
    why: 'A small climbing trial used three 10-second holds like this inside its warm-up, though finger strength did not measurably change.', easy: 'Keep most of your weight on your feet for all three.', s: [S.han] },
  { id: 'hold-ladder', phase: 'potentiate', name: 'Big holds to smaller holds', min: 3, gear: 'hangboard', adult: true, omit: ['hang', 'crimp', 'overhead'],
    how: 'Start on the biggest holds of a hangboard with your feet taking some weight. Hold for about 10 seconds, rest, then move to a slightly smaller hold. Stop at an edge that still feels comfortable. Keep your shoulders and elbows engaged and never hang loose.',
    why: 'Coaches use it to raise finger load in small steps, and no trial has tested it.', easy: 'Stay on the two biggest holds.', s: [S.tfc] },
  { id: 'recruitment-pulls', phase: 'potentiate', name: 'Feet-on finger pulls', min: 3, gear: 'hangboard', adult: true, omit: ['hang', 'crimp', 'maxgrip', 'overhead'],
    how: 'Stand under a comfortable edge with your feet on the floor. Pull down smoothly for 5 seconds, ease off for a second, and repeat 5 times. Start light, and add a little effort in each of 2 or 3 sets, with full rest between them. Build pressure slowly, never snatch, and stay below an all-out effort.',
    why: 'Climbing therapists use it before hard finger work, but its effect on performance or injury has not been tested in a trial we found.', easy: 'Do one light set.', s: [S.hoop] },
  { id: 'assisted-pull-ups', phase: 'potentiate', name: 'Slow pull-ups, feet helping', min: 1, gear: 'bar', omit: ['pull', 'hang', 'overhead'],
    how: 'Hold a bar or large holds with your feet on a chair or the wall. Pull up slowly while your legs help, pause, and lower with control. Do 2 to 5. They should feel easy and smooth.',
    why: 'Coaches use a couple of assisted pull-ups to introduce pulling before it is needed at full strength.', easy: 'Do band rows instead.', s: [S.tb] },
  { id: 'bigger-moves', phase: 'potentiate', name: 'Bigger moves, step by step', min: 3, gear: 'wall', omit: ['climb', 'dynamic', 'fall'],
    how: 'On easy terrain with large holds, make a few longer reaches, then a few small, controlled jumps between holds. Start low and add a little distance each time. Catch with your shoulders and elbows engaged rather than hanging loose. Stop while the moves still feel sharp.',
    why: 'A review found that high-load dynamic warm-ups help upper-body power, but this climbing version is coaching practice.', easy: 'Keep one foot on for every move.', s: [S.upper, S.ramp, S.schw] },
  { id: 'first-moves', phase: 'potentiate', name: 'Easier moves first', min: 3, gear: 'wall', omit: ['climb', 'maxgrip'],
    how: "Go to today's hard climb and try its easier moves one at a time, stepping off between them. Leave the hardest move alone until the others feel good. Then rest until you feel completely fresh, about 5 to 10 minutes, before your first full try. You should feel eager, not tired.",
    why: 'Coaches use it to bridge the gap between easy climbing and full effort.', easy: 'Try only two or three moves.', s: [S.tb] },
  { id: 'light-upper', phase: 'potentiate', name: 'Light set, upper body', min: 3, gear: 'weights', omit: ['pull', 'press'],
    how: "Take each upper-body exercise on today's list and do one light set first. Use much less load than you plan to train with, or let your feet or a band help. Move slowly and stop far from tired. Each one should feel smooth before you add weight.",
    why: 'Practicing the same movement lightly gives you a gradual step up to the working load.', easy: 'Do half the repeats.', s: [S.ramp, S.delphi] },
  { id: 'light-lower', phase: 'potentiate', name: 'Light set, legs', min: 2, gear: 'weights', omit: ['legs', 'knee', 'spine'],
    how: "Take each leg exercise on today's list and do one light set first. Use body weight or an empty bar and a depth you control well. Move slowly and stop far from tired. Your hips and thighs should feel ready, not worked.",
    why: 'Practicing the same movement lightly gives you a gradual step up to the working load.', easy: 'Use a smaller range.', s: [S.ramp, S.delphi] },
];

/* ---------- Builder ---------- */
// Each list runs from most to least important. A nested list means "the first of these that is allowed".
const SHOULDER = ['band-rotation', 'scap-set'], HIPS = ['squats', 'leg-swings', 'ankle-letters'], RAISE = ['march', 'brisk-walk'];
const EDGE = ['edge-hangs', 'hold-practice'];
const HARD = { share: .3, lo: 15, hi: 30 }, MID = { share: .2, lo: 12, hi: 20 }, LIGHT = { share: .15, lo: 7, hi: 12 };
const RECIPES = {
  limit: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', 'tendon-glides', SHOULDER, EDGE, HIPS, 'arm-circles', 'first-moves', 'wrist-glides', 'side-lunges', 'bridge', 'brace', 'ankle-letters'],
    lead: 'Limit climbing puts close to your maximum load on small areas of your fingers and shoulders, so this warm-up is long and steps up slowly.' },
  fingers: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', 'tendon-glides', SHOULDER, ['recruitment-pulls', 'hold-practice'], 'big-hold', 'finger-spreads', 'wrist-glides', 'arm-circles', 'wrist-band', 'scap-set', 'brace', 'ankle-letters'],
    lead: 'Finger training loads the tendons and pulleys directly, so most of this warm-up goes to your hands, and it adds load in small steps.' },
  power: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', SHOULDER, 'bigger-moves', 'tendon-glides', HIPS, 'arm-circles', 'leg-swings', 'assisted-pull-ups', 'side-lunges', 'brace', 'ankle-letters'],
    lead: 'Power training asks for fast, forceful moves. Warm muscle produces force faster, so this warm-up gets you properly warm and then introduces bigger moves gradually.' },
  project: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', 'first-moves', 'tendon-glides', SHOULDER, HIPS, EDGE, 'arm-circles', 'wrist-glides', 'side-lunges', 'leg-swings', 'brace', 'ankle-letters'],
    lead: 'On a project day you want your best tries early, so this warm-up brings you close to full effort and then leaves time to rest before the first real attempt.' },
  pe: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', 'tendon-glides', SHOULDER, HIPS, 'arm-circles', 'finger-spreads', 'wrist-glides', 'leg-swings', 'brace', 'ankle-letters'],
    lead: 'Power endurance work pumps you quickly, so the aim here is to arrive warm but fresh. You do not need to get pumped first: in a study of 12 trained climbers, a harder priming warm-up did not beat a standard one.' },
  test: { ...HARD, list: [RAISE, 'easy-climbs', 'build-climbs', 'tendon-glides', SHOULDER, EDGE, 'arm-circles', 'assisted-pull-ups', HIPS, 'finger-spreads', 'wrist-glides', 'brace', 'ankle-letters'],
    lead: 'A test only means something if you prepare the same way each time, so repeat this warm-up in the same order at every test. It brings you up to a strong effort without tiring you.' },
  volume: { ...MID, list: [RAISE, 'easy-climbs', 'build-climbs', SHOULDER, HIPS, 'tendon-glides', 'arm-circles', 'leg-swings', 'wrist-glides', 'brace', 'ankle-letters'],
    lead: 'A volume day is long but never very hard, so the warm-up can be shorter. The first climbs of the session carry on the job.' },
  endurance: { ...MID, list: [RAISE, 'easy-climbs', 'traverse', SHOULDER, 'tendon-glides', HIPS, 'arm-circles', 'finger-spreads', 'wrist-glides', 'brace', 'ankle-letters'],
    lead: 'Endurance climbing stays easy by design, so this warm-up is short and gentle. Its main job is to let you start relaxed, with warm forearms and no early pump.' },
  technique: { ...MID, list: [RAISE, 'easy-climbs', HIPS, 'traverse', 'balance', SHOULDER, 'side-lunges', 'tendon-glides', 'leg-swings', 'arm-circles', 'ankle-letters', 'brace'],
    lead: 'Technique practice needs loose hips, steady feet and a clear head more than strength, so this warm-up gives extra time to the lower body and to slow, tidy climbing.' },
  strength: { ...LIGHT, lo: 8, hi: 15, list: [RAISE, 'light-upper', 'light-lower', SHOULDER, 'squats', 'bridge', 'arm-circles', 'brace', 'leg-swings', 'scap-set', 'ankle-letters'],
    lead: "Strength work off the wall needs warm joints and a few light practice sets rather than easy climbing. This warm-up prepares your shoulders, hips and trunk, then rehearses today's exercises with little load." },
  easyfingers: { ...LIGHT, list: [RAISE, 'tendon-glides', 'big-hold', 'traverse', SHOULDER, 'finger-spreads', 'wrist-glides', 'arm-circles', 'ankle-letters', 'brace'],
    lead: 'This session is light on purpose, and its first hangs or climbs are a warm-up in themselves. You only need to get warm, move your fingers and take a first gentle hold.' },
  recovery: { ...LIGHT, share: .1, lo: 5, hi: 8, list: [RAISE, 'shoulder-rolls', 'tendon-glides', 'ankle-letters', 'arm-circles', 'brace', 'leg-swings'],
    lead: 'Recovery days do not need a real warm-up, because nothing in them is hard. These few minutes of easy movement help you notice stiffness and settle into the session.' },
};
const PART = {
  raise: 'easy movement to raise your temperature', mobilise: 'moving stretches for the joints you will use', activate: 'light work for your shoulders, trunk or legs',
  fingers: 'gentle finger movement', climb: 'easy climbing', potentiate: 'a short build-up toward the main work',
};
const byId = Object.fromEntries(EXERCISES.map(e => [e.id, e]));
const order = PHASES.map(p => p.key);
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export function buildWarmup(kind, { minutes = 90, omit = [], hangboard = false, sport = false, easy = '', youth = false } = {}) {
  const r = RECIPES[kind] || RECIPES.volume, hard = r.lo === HARD.lo && r.share === HARD.share;
  const target = Math.max(5, Math.min(r.hi, Math.round(minutes / 2), Math.max(r.lo, Math.round(minutes * r.share))));
  const ok = e => !e.omit.some(t => omit.includes(t)) && !(youth && e.adult) && (hangboard || e.gear !== 'hangboard');
  const picked = [];
  let left = target;
  for (const slot of r.list) {
    const e = [slot].flat().map(id => byId[id]).find(x => ok(x) && x.min <= left && !picked.includes(x));
    if (e) { picked.push(e); left -= e.min; }
  }
  // Time left over goes to climbing, where the finger evidence is.
  const stretch = picked.find(e => e.id === 'build-climbs') || picked.find(e => e.id === 'easy-climbs');
  const steps = picked.sort((a, b) => EXERCISES.indexOf(a) - EXERCISES.indexOf(b)).map(e => {
    let how = e.how;
    if (easy && (e.id === 'easy-climbs' || e.id === 'build-climbs')) how += e.id === 'easy-climbs' ? ` Start at or below the bottom of your easy range, ${easy}.` : ` Your easy range today is ${easy}.`;
    if (e.id === 'build-climbs' && sport) how += ' With no easy routes free, use easy boulders or a traverse and count the moves.';
    return { id: e.id, name: e.name, min: e.min + (e === stretch ? left : 0), how, why: e.why };
  });
  const has = p => picked.some(e => e.phase === p), min = steps.reduce((n, s) => n + s.min, 0);
  const intro = [r.lead,
    `The ${min} minutes cover ${list(order.filter(has).map(p => PART[p]))}, in that order, so each step prepares the next.`,
    hard && has('climb') ? 'One small study found the tissue around the finger tendons kept adapting over the first 100 to 120 climbing moves, so if you have done fewer by the end, keep your next few climbs easy.' : '',
    omit.includes('climb') ? 'Climbing and any other load you are resting have been left out.' : omit.length ? 'Anything that uses a load you are resting has been left out.' : '',
    youth && (hard || kind === 'easyfingers') ? 'You are still growing, so there are no edge hangs or hard finger pulls here. Medical advice for young climbers is to hold back on finger loading during growth spurts, because the growth plates in the fingers can fracture.' : '',
    'Warming up usually helps performance in sport. Studies of climbers have not shown that it prevents injury, so it does not make a hard session safe on its own. Stop if anything hurts.',
  ].filter(Boolean).join(' ');
  return { min, intro, steps };
}

export const COOLDOWN = {
  text: 'A cool-down is optional. Research finds that easy movement after training does little for next-day performance, soreness or injury risk, although it helps your heart rate and breathing settle sooner. Stretching afterward makes no meaningful difference to soreness, and there is no good evidence that it speeds recovery. If you enjoy it, spend 5 to 10 minutes on easy climbing or walking, then stretch gently without forcing a joint. It is a good time to write your log and notice anything that feels sore. If you are short of time, skipping it is fine.',
  s: [S.cool, S.sore, S.post],
};

export const WARMUP_SOURCES = [S.schw, S.bow, S.balg, S.han, S.quar, S.mac, S.uiaa, S.delphi, S.ramp, S.frad, S.inj, S.temp, S.upper, S.dyn, S.stat, S.behm];
