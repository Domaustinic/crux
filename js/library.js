// Advice library: plain data, no logic. Every topic lists the sources it rests on.
// Claim by claim notes are in docs/evidence/library.md. Keep the two in step.

export const CATEGORIES = ["Start here", "Footwork", "Movement", "Holds and grips", "Walls and styles", "Training", "Tactics", "Head game", "Body and recovery"];

export const TOPICS = [
  {
    id: "first-months", cat: "Start here", level: "new",
    t: "Your first months of climbing",
    k: "beginner new start first session gym course novice how often",
    b: [
      "Take the gym intro class first. It is the best place to learn the risks, the rules and how ropes work.",
      "Never tie in, belay or lead from an app or a video. Have a qualified instructor teach you and check you.",
      "Climb about three times a week, with at least 24 hours between days. That is what one climbing physical therapist suggests for new climbers.",
      "Warm up before you pull hard, and stop before you are worn out.",
      "Push with your legs and look at each foothold until your foot is on it. Legs are much stronger than arms.",
      "Common mistake: copying the training of professional climbers. They have coaches, years behind them and more rest days than you would guess.",
    ],
    s: [
      ["The basics: climbing indoors, British Mountaineering Council", "https://services.thebmc.co.uk/the-basics-climbing-indoors"],
      ["5 training myths, Climbing", "https://www.climbing.com/skills/5-training-myths-that-are-probably-hurting-you/"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
    ],
    v: [
      ["5 tips every new climber needs to know, Catalyst Climbing", "https://www.youtube.com/watch?v=B9BiMMrrLxo"],
      ["Your biggest climbing mistakes fixed, V0 to V4, Lattice Training", "https://www.youtube.com/watch?v=zxW-b2pFu5U"],
    ],
  },
  {
    id: "grades", cat: "Start here", level: "all",
    t: "Climbing grades explained",
    k: "v scale yds font french 5.10 v0 difficulty rating number conversion",
    b: [
      "Boulders in North America use the V scale. It starts at V0 and currently goes up to V17. Some gyms add VB below V0.",
      "Roped climbs use the Yosemite Decimal System, such as 5.9. From 5.10 up, a letter from a to d splits each grade, and d is the hardest.",
      "Much of Europe uses the Font scale for boulders and French numbers for routes.",
      "The two US scales do not line up exactly, because one was made for short hard moves and the other for long climbs. Any conversion chart is approximate.",
      "A grade is an opinion that settles as more people climb the route. The same climb can feel easy to you and hard to a friend.",
    ],
    s: [
      ["Grade comparison chart, American Alpine Institute", "https://www.alpineinstitute.com/articles/rock-climbing-grade-comparison-chart/"],
      ["A complete guide to climbing grades, ExplorersWeb", "https://explorersweb.com/guide-to-climbing-grades-ratings/"],
    ],
    v: [
      ["The 8 levels of indoor bouldering grades explained, Hannah Morris Bouldering", "https://www.youtube.com/watch?v=CpvtoSjd_FU"],
      ["Adam Ondra #78: Climbing Grades / How I Grade Routes, Adam Ondra", "https://www.youtube.com/watch?v=tDB4b1w8ATc"],
    ],
  },
  {
    id: "shoes", cat: "Start here", level: "all",
    t: "How climbing shoes should fit",
    k: "shoe size tight pain toes rubber bunion kids fit buy",
    b: [
      "Look for a precise fit with no empty space inside the shoe. Precise does not mean painful.",
      "You do not need to buy two sizes down. That is old advice, and the author knew of no study showing that crushed toes improve climbing for everyone.",
      "A 2007 review linked most climbing foot injuries to shoes that are too small or an unnatural shape.",
      "Try shoes on in the late afternoon, when feet are slightly larger. Feet differ, so go by fit and not by what a strong climber wears.",
      "Children need room to grow. Check the fit every month, since they may not tell you that a shoe hurts.",
    ],
    s: [
      ["Climbing shoes: is pain insane, British Mountaineering Council", "https://services.thebmc.co.uk/climbing-shoes-is-pain-insane"],
      ["Physiological responses to climbing in young climbers, Br J Sports Med 2007", "https://pubmed.ncbi.nlm.nih.gov/18037632/"],
    ],
    v: [
      ["Guide to Climbing Shoes, Catalyst Climbing", "https://www.youtube.com/watch?v=CYTYTTpUaLI"],
      ["Should climbing shoes hurt?, Robbie Phillips", "https://www.youtube.com/watch?v=UtBMhL-hfcI"],
    ],
  },
  {
    id: "silent-feet", cat: "Footwork", level: "all",
    t: "Precise, quiet feet",
    k: "footwork silent feet precision noise placement drill beginner",
    b: [
      "Decide where your foot goes before you move it. Watch it until it is set, then leave it still.",
      "Use the big toe area, not the middle of your foot. That lets you pivot and turn your hips.",
      "Drill: climb something easy without a sound from your feet. If one lands loudly, take it off and place it again.",
      "Drill: spend five to ten minutes traversing quietly near the ground.",
      "Common mistake: looking up at the next handhold before the foot is on.",
      "Wipe your soles before you start. Clean rubber sticks better.",
    ],
    s: [
      ["How to improve your footwork, Climbing", "https://www.climbing.com/skills/how-to-improve-footwork-climbing/"],
      ["Footwork, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-footwork/"],
      ["Basics of footwork, Sportrock", "https://www.sportrock.com/post/basics-of-footwork"],
    ],
    v: [
      ["Essential footwork drills, Lattice Training", "https://www.youtube.com/watch?v=6IUF1HrYUJ8"],
      ["Improve your footwork, part one, Catalyst Climbing", "https://www.youtube.com/watch?v=cSUxu7bHtYw"],
    ],
  },
  {
    id: "edging", cat: "Footwork", level: "all",
    t: "Edging on small footholds",
    k: "edge inside outside edge small foothold toe stand crimp feet",
    b: [
      "Edging means standing on a small hold with the stiff rim of your shoe, by the big toe.",
      "Use the inside edge when you face the wall. Use the outside edge when you turn a hip in.",
      "Keep the foot still and let the ankle act as a hinge while your body moves up.",
      "On steeper walls, pull in with your toes as well as pressing down.",
      "Tiny pockets take the front point of the shoe better than the side.",
    ],
    s: [
      ["Footwork, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-footwork/"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
    ],
    v: [
      ["Intermediate Climbing Footwork Technique: Inside & Outside Edging, Toes and Heels, Lattice Training", "https://www.youtube.com/watch?v=yjFjJZYnqcE"],
      ["Neil Gresham's masterclass: outside edge, Crux Films", "https://www.youtube.com/watch?v=UZlGKEs31Cc"],
    ],
  },
  {
    id: "smearing", cat: "Footwork", level: "all",
    t: "Smearing on blank wall",
    k: "smear friction rubber no foothold slab volume trust feet",
    b: [
      "Smearing means pressing the sole flat on the wall and letting friction hold you.",
      "Put as much rubber on the wall as you can, with your weight over the big toe.",
      "Look for a dip or a change of angle first. Drop your heel on an even slope and lift it when the toe sits in a scoop.",
      "Friction grows with how hard you press into the surface, so weight the foot fully. A half trusted foot slips more easily.",
      "Keep your soles clean and dry.",
    ],
    s: [
      ["Footwork, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-footwork/"],
      ["How to climb slab, Climbing", "https://www.climbing.com/skills/face-climbing-techniques-slab-climbing"],
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
    ],
    v: [
      ["Smearing, The Boardroom Climbing Ltd", "https://www.youtube.com/watch?v=Psu2y-weRnM"],
    ],
  },
  {
    id: "foot-swaps", cat: "Footwork", level: "new",
    t: "Swapping feet on one hold",
    k: "foot swap switch match feet change",
    b: [
      "A foot swap puts your other foot on the same hold without losing your place on the wall.",
      "Hover the free foot just above the hold with the toe pointing down.",
      "Slide the lower foot out and let the top foot land in its place. Then settle your weight.",
      "Practice on a big foothold low on the wall, then use smaller ones.",
      "If the hold is wide, plan ahead and leave room for the second foot.",
    ],
    s: [
      ["Basics of footwork, Sportrock", "https://www.sportrock.com/post/basics-of-footwork"],
    ],
    v: [
      ["Unknown footswap technique, Louis Parkinson, Catalyst Climbing", "https://www.youtube.com/watch?v=BGQy77SXo50"],
      ["Foot Swap, The Boardroom Climbing Ltd", "https://www.youtube.com/watch?v=RPltLdzNkNg"],
    ],
  },
  {
    id: "heel-hooks", cat: "Footwork", level: "mid",
    t: "Heel hooks",
    k: "heel hook hamstring pull knee overhang lip arete",
    b: [
      "A heel hook uses your leg like a third arm. Place the heel precisely, then pull with the hamstring.",
      "Turn the foot to find the angle that bites. Small changes in toe direction matter.",
      "To move over a high heel, rock your hips toward it as you pull.",
      "Warm up your hamstrings first, and build up to hard pulls.",
      "Heel hooks were the most common cause in a study of 77 acute knee injuries in climbers, at 40 percent. Hamstring tears happen here too.",
      "If you feel a pop or sharp pain behind the knee or thigh, stop and see a clinician.",
      "Take care with heel-toe locks. Your foot can stay stuck when you fall, so ask for a spotter.",
    ],
    s: [
      ["How to heel hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-how-to-heel-hook/"],
      ["Mechanisms of acute knee injuries in climbers, Am J Sports Med 2020", "https://pubmed.ncbi.nlm.nih.gov/32004071/"],
      ["Acute hamstring tears in climbers, Wilderness Environ Med 2020", "https://pubmed.ncbi.nlm.nih.gov/33189522/"],
    ],
    v: [
      ["Make Your Heel Hooks Work, Movement for Climbers", "https://www.youtube.com/watch?v=vqUlYup0lpU"],
      ["Top 4 tips for beginner heel hooks, Louis Parkinson, Catalyst Climbing", "https://www.youtube.com/watch?v=eDmYLqBegCw"],
    ],
  },
  {
    id: "toe-hooks", cat: "Footwork", level: "mid",
    t: "Toe hooks and bicycles",
    k: "toe hook bicycle clamp shin arete roof swing",
    b: [
      "A toe hook pulls with the top of your foot. Flex the foot hard toward your shin and keep it flexed.",
      "Use it to stop a swing in a roof, or to stop your body opening like a door on an arete.",
      "A bicycle is one foot pushing a hold while the other toe pulls on it. It clamps you to the wall.",
      "Plan the release before you hook, so that letting go does not surprise you.",
      "Shoes with rubber over the toes make this much easier.",
    ],
    s: [
      ["How to toe hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-technique-foot-toe-hooks-tips/"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
    ],
    v: [
      ["The only video you need to master toe hooks, Catalyst Climbing", "https://www.youtube.com/watch?v=P38-weMWhP0"],
      ["Toe Hook Secrets: The Most Misunderstood Climbing Technique, Power Company Climbing", "https://www.youtube.com/watch?v=gtlT3rzs0AM"],
    ],
  },
  {
    id: "high-steps", cat: "Footwork", level: "mid",
    t: "High steps and rock-overs",
    k: "high step rockover rock over hips flexibility reach leg push knee",
    b: [
      "A rock-over moves your whole weight onto one high foot, so the leg does the lifting.",
      "Place the foot, bring your hips over it, and only then stand up.",
      "Keep your chest over the foot as you rise. That keeps you in balance.",
      "Common mistake: pulling with the arms while the hips stay behind the foot.",
      "High steps were behind about one in five of the acute knee injuries in one clinic series. Warm up your hips and legs, and back off if the knee hurts.",
    ],
    s: [
      ["7 more moves every climber should know, Movement", "https://blog.movementgyms.com/7-more-moves-every-climber-should-know"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
      ["Mechanisms of acute knee injuries in climbers, Am J Sports Med 2020", "https://pubmed.ncbi.nlm.nih.gov/32004071/"],
    ],
    v: [
      ["Everything you need to know about the rockover technique, ROAP Coaching", "https://www.youtube.com/watch?v=YARpWFu9DeM"],
      ["Rock Over, The Boardroom Climbing Ltd", "https://www.youtube.com/watch?v=VwlAFLNcHXs"],
    ],
  },
  {
    id: "straight-arms", cat: "Movement", level: "all",
    t: "Straight arms and hip position",
    k: "straight arms hang hips close center of mass efficiency relax",
    b: [
      "Rest and set up with nearly straight arms. Bent arms bring in extra elbow and shoulder muscles that you do not need just to hold on.",
      "Keep your hips low and close to the wall. This takes load off your fingers and puts more on your feet.",
      "Start each move from the legs. They produce far more work than the arms.",
      "Straight does not mean limp. A physical therapist lists hanging on your arms at rests among the positions that can irritate a shoulder, so keep weight on your feet.",
      "Drill: climb an easy overhang and straighten your arms after every move.",
    ],
    s: [
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
      ["Shoulder exercises from The Climbing Doctor, TrainingBeta", "https://www.trainingbeta.com/the-climbing-doctor-shoulder-exercises/"],
    ],
    v: [
      ["Climbing Basics Series: Straight Arms with Conor, Movement Gyms", "https://www.youtube.com/watch?v=ozCWkV5cKl0"],
      ["Climbing Movement Skills 4: Straight arms and Twists, Glenmore Lodge", "https://www.youtube.com/watch?v=jxQ5Jz3ie00"],
    ],
  },
  {
    id: "balance", cat: "Movement", level: "all",
    t: "Weight shift and balance",
    k: "balance weight shift center of gravity barn door stable three points",
    b: [
      "Every move has three parts: shift your weight, place the hand or foot, then settle.",
      "Move your hips over the foot that stays on before you lift the other one.",
      "A pull from one hand and a push from the opposite foot is usually the most stable pairing.",
      "If you swing open like a barn door, your weight is outside your points of contact. Move your hips or add a flag.",
      "Drill: before each reach, pause and check that the hand is already light. If it is not, move your hips first.",
    ],
    s: [
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
    ],
    v: [
      ["The Secret to Balance, Movement for Climbers", "https://www.youtube.com/watch?v=qo8QU-9jdB4"],
      ["Rock Climbing Technique for Beginners: Body Positioning and Center of Gravity, Mani the Monkey", "https://www.youtube.com/watch?v=s2FQiK2PbWo"],
    ],
  },
  {
    id: "flagging", cat: "Movement", level: "all",
    t: "Flagging: outside, inside and back",
    k: "flag inside flag back flag outside balance barn door leg counterweight",
    b: [
      "A flag is a free leg used as a counterweight, so you can reach without swapping feet.",
      "Outside flag: the free leg swings out behind you. It suits high footholds, but still needs a strong pull.",
      "Inside flag: the free leg passes in front, between you and the wall. It suits low footholds and saves more arm strength.",
      "Back flag: cross the free leg behind the standing leg so your weight sits over the foothold. It works well on overhangs.",
      "Common mistake: not swinging the leg far enough.",
      "Drill: climb an easy wall and flag instead of ever swapping feet.",
    ],
    s: [
      ["How to flag, Climbing", "https://www.climbing.com/skills/flagging/"],
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
      ["5 climbing techniques and how to use them, Movement", "https://blog.movementgyms.com/5-climbing-techniques-and-how-to-use-them"],
    ],
    v: [
      ["How to Flag - A Climbing Technique for Achieving Balance, Movement for Climbers", "https://www.youtube.com/watch?v=jLsii8s6acM"],
      ["Inside flag, the move you never do but maybe should, Movement for Climbers", "https://www.youtube.com/watch?v=LOkhYCi-IrE"],
    ],
  },
  {
    id: "backstep", cat: "Movement", level: "mid",
    t: "Backstep and twist-lock",
    k: "backstep twist lock twistlock hip in outside edge steep reach",
    b: [
      "A backstep means standing on the outside edge of your shoe with that hip turned into the wall.",
      "On steep ground, turning your hip in brings your weight closer to the wall and makes the reach longer.",
      "A twist-lock uses the same turn. Keep the holding arm close to straight, twist the hip in and reach with the other hand.",
      "Pivot on the foot as you turn. A foot placed flat on the hold cannot rotate.",
      "Common mistake: climbing steep walls square on, as you would a ladder.",
    ],
    s: [
      ["Technique tips for indoor climbing, Neil Gresham, Climber", "https://www.climber.co.uk/indoor/indoor-climbing/top-1-technique-tips-for-indoor-climbing/"],
      ["Outside edge, flag and drop knee, American Alpine Institute", "https://www.alpineinstitute.com/climbing-technique-outside-edge-flag-and-drop-knee/"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
    ],
    v: [
      ["Neil Gresham's masterclass: twistlock, Crux Films", "https://www.youtube.com/watch?v=v4TnitXGxkM"],
      ["Backstep, Mesa Rim Climbing Centers", "https://www.youtube.com/watch?v=1dTKWNn27CA"],
    ],
  },
  {
    id: "drop-knee", cat: "Movement", level: "mid",
    t: "Drop knee",
    k: "drop knee egyptian knee twist overhang reach ligament meniscus",
    b: [
      "Press one foot out, then turn that knee inward and down. Push the other foot the opposite way for tension.",
      "It turns your hip into the wall and adds reach while both feet stay on.",
      "Pivot on the toe as the knee drops. A stuck foot sends the twist into the knee.",
      "Move in slowly. This position loads the knee ligaments, and it caused about one in six acute knee injuries in one clinic series.",
      "Stop if you feel pain or a click in the knee. If the knee swells, locks or gives way, see a clinician.",
    ],
    s: [
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["Mechanisms of acute knee injuries in climbers, Am J Sports Med 2020", "https://pubmed.ncbi.nlm.nih.gov/32004071/"],
    ],
    v: [
      ["What the Heck is a Drop Knee?, Movement for Climbers", "https://www.youtube.com/watch?v=U0v9xxqEjfY"],
      ["Neil Gresham's masterclass: drop knee, Crux Films", "https://www.youtube.com/watch?v=2HmQ27XEipg"],
    ],
  },
  {
    id: "deadpoint", cat: "Movement", level: "mid",
    t: "Deadpoint",
    k: "deadpoint dynamic timing momentum accuracy weightless",
    b: [
      "At the top of a push your body is weightless for an instant. A deadpoint uses that moment to take the next hold.",
      "Straighten your arms, sink back, then drive your hips in and up from the legs.",
      "Aim slightly past the hold. In one experiment climbers did better when they grabbed just before the highest point.",
      "Finish with your hips under the target hold, and squeeze your feet onto their holds as you catch it.",
      "One small bounce is enough. Commit after that, since a half speed try usually fails.",
      "Under 18: this app leaves explosive moves out of your plan. Keep these small and controlled, on big holds, with a coach.",
    ],
    s: [
      ["How to train dynamic climbing, Neil Gresham, Climbing", "https://www.climbing.com/skills/why-to-train-dynamic-climbing"],
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
      ["Double dynos and deadpointing, Philadelphia Rock Gyms", "https://philarockgym.com/whats-the-difference-between-double-dynos-and-deadpointing/"],
    ],
    v: [
      ["Technique over strength: the efficiency of the deadpoint, Movement for Climbers", "https://www.youtube.com/watch?v=6Ov8QqA7TNU"],
      ["Neil Gresham's masterclass: deadpointing, Crux Films", "https://www.youtube.com/watch?v=g4E748X07dQ"],
    ],
  },
  {
    id: "dyno", cat: "Movement", level: "mid",
    t: "Dyno",
    k: "dyno jump dynamic double dyno leap commit both hands",
    b: [
      "In a dyno you jump for a hold and miss the safety of one hand staying on. The legs do most of the work.",
      "Set your feet high enough to push from. Start with straight arms and bent knees.",
      "Push fully through your legs and let go as late as you can.",
      "Take the hold at the top of the jump, and be ready to hold the swing.",
      "Learn on big holds a short distance apart.",
      "A missed dyno nearly always means a fall. In a survey of 245 people hurt in bouldering falls, about one in five fell on a dyno. Check the landing, and have a coach teach you to fall first.",
      "Under 18: this app leaves explosive moves out of your plan. Ask a coach before you practice dynos.",
    ],
    s: [
      ["Double dynos and deadpointing, Philadelphia Rock Gyms", "https://philarockgym.com/whats-the-difference-between-double-dynos-and-deadpointing/"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["Injuries from indoor bouldering falls, Frontiers in Sports 2025", "https://www.frontiersin.org/articles/10.3389/fspor.2025.1609133/full"],
    ],
    v: [
      ["Mastering Dynos in Climbing feat. Sean McColl, Olympic Games", "https://www.youtube.com/watch?v=0XhjHPvBj94"],
    ],
  },
  {
    id: "campus-moves", cat: "Movement", level: "adv",
    t: "Cutting loose and campus moves",
    k: "campus board cut loose no feet power youth growth plate double dyno",
    b: [
      "A campus move uses no feet. It is an advanced option for when footholds are too poor to use.",
      "Under 18: do not campus with your feet off, and do not campus dynamically. Growing fingers have open growth plates, and damage there can be permanent.",
      "Adults: use a campus board only if you are an experienced climber. Warm up well, and do it at the start of a session, not when tired.",
      "Skip double dynos on the board unless you have a lot of campus experience.",
      "In a registry of 488 injured climbers, campus training went with more lumbrical tears. That shows a link, not a cause.",
      "Pain in a finger joint is a reason to stop and see a clinician, above all in a teenager.",
    ],
    s: [
      ["Campus boards: guidance on use, British Mountaineering Council", "https://www.thebmc.co.uk/campus-boards-guidance-on-use"],
      ["Training composition and finger injuries in 488 climbers, Frontiers in Sports 2026", "https://doi.org/10.3389/fspor.2026.1994765"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
    ],
    v: [
      ["Campus Tips for Climbers: Campus Training Basics, Power Company Climbing", "https://www.youtube.com/watch?v=T5OWp4ssAnY"],
      ["Improved your Climbing with This Exercise? Campus Training Explained, Lattice Training", "https://www.youtube.com/watch?v=bLz0xp1PEm4"],
    ],
  },
  {
    id: "lock-off", cat: "Movement", level: "mid",
    t: "Lock-offs",
    k: "lock off lockoff bent arm static reach hold position pull",
    b: [
      "A lock-off holds one arm bent and still while the other hand reaches.",
      "Use it when you must place a hand or foot slowly, such as on poor holds in a roof.",
      "It is expensive. Holding a bent arm tires your forearms fast, so get in and out quickly.",
      "If a move feels like a pure arm test, swap feet or change the flag before you blame your strength.",
      "Turning a hip into the wall often makes the same reach easier.",
    ],
    s: [
      ["How to climb a roof, La Fabrique Verticale", "https://lafabriqueverticale.com/en/climbing-technique-limb-roof"],
      ["How to flag, Climbing", "https://www.climbing.com/skills/flagging/"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
    ],
    v: [
      ["Mastering Lock Offs When Climbing, EpicTV Climbing Daily", "https://www.youtube.com/watch?v=89MrBtqaeZ8"],
    ],
  },
  {
    id: "mantel", cat: "Movement", level: "mid",
    t: "Mantel and top-outs",
    k: "mantel mantle top out ledge press lip",
    b: [
      "A mantel turns a pull into a push, as when you climb out of a pool.",
      "Get your feet as high as you can first. Your hips follow your feet.",
      "On a steep lip, set a heel on top. Place it well, because you cannot adjust it later.",
      "Pull up, turn one palm down, lean forward and press. Then bring a foot up.",
      "Use a foot on top and avoid landing on your knee.",
      "Commit once you start. Practice on a low ledge with a clear landing.",
    ],
    s: [
      ["How to mantel, La Fabrique Verticale", "https://lafabriqueverticale.com/en/climbing-techniques-how-to-mantel/"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
    ],
    v: [],
  },
  {
    id: "layback", cat: "Movement", level: "mid",
    t: "Layback",
    k: "layback lieback crack corner flake opposition lean",
    b: [
      "Pull on an edge with your hands and push your feet the opposite way. The two forces hold you on.",
      "Feet close to your hands feel more secure but cost more strength. Feet lower save effort but slip more easily.",
      "Keep your arms straight and move quickly, because this is tiring.",
      "Move in small steps: a hand, then a foot.",
      "On lead, treat laybacks with care. The British Mountaineering Council warns that falls from them can be awkward. Learn on a top rope with someone qualified.",
    ],
    s: [
      ["Crack climbing: a right crack, British Mountaineering Council", "https://services.thebmc.co.uk/a-right-crack"],
      ["7 more moves every climber should know, Movement", "https://blog.movementgyms.com/7-more-moves-every-climber-should-know"],
      ["Climb skills: falling down, British Mountaineering Council", "https://services.thebmc.co.uk/climb-skills-falling-down"],
    ],
    v: [
      ["Laybacking, VIDEORACLES", "https://www.youtube.com/watch?v=vUU7Qd1jQSo"],
    ],
  },
  {
    id: "stemming", cat: "Movement", level: "all",
    t: "Stemming (bridging)",
    k: "stem stemming bridge bridging corner dihedral rest opposition",
    b: [
      "Press one foot on each side of a corner. The opposing push holds you in balance.",
      "Smear if there are no footholds.",
      "Use your palms to push as well. That lets you move a foot without pulling.",
      "A good stem takes weight off your arms, so look for one whenever you need a rest.",
      "Drill: climb an easy corner using as little pull from your hands as you can.",
    ],
    s: [
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["7 more moves every climber should know, Movement", "https://blog.movementgyms.com/7-more-moves-every-climber-should-know"],
    ],
    v: [
      ["Climbing Movement Skills 5: Bridging, Glenmore Lodge", "https://www.youtube.com/watch?v=M7JTe17rabY"],
      ["Bridging, The Boardroom Climbing Ltd", "https://www.youtube.com/watch?v=FHN6lBSyt94"],
    ],
  },
  {
    id: "compression", cat: "Movement", level: "adv",
    t: "Compression",
    k: "compression squeeze hug prow arete slopers bear hug",
    b: [
      "Compression means squeezing two sides of a feature together to stay on.",
      "Study it first. Work out the reach between holds, where to smear and where a heel or toe will fit.",
      "Heel hooks do much of the work on prows. They pull against your hands and stop you swinging open.",
      "Draw your hips toward the heel to keep the squeeze.",
      "Use a spotter when a heel or toe is locked in place.",
    ],
    s: [
      ["Compression climbing with Chris Schulte, TrainingBeta", "https://www.trainingbeta.com/compression-climbing-with-chris-schulte/"],
      ["How to heel hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-how-to-heel-hook/"],
    ],
    v: [
      ["Climbing Movement: 16. Opposition vs. Compression, Climbing Tech Tips", "https://www.youtube.com/watch?v=ar06kKAHmuA"],
    ],
  },
  {
    id: "bat-hang", cat: "Movement", level: "adv",
    t: "Bat hang",
    k: "bat hang double toe hook roof upside down",
    b: [
      "A bat hang is a double toe hook, with both feet hooked on a big hold or a lip and little or no help from your hands.",
      "It is rarely needed. Its main use is to keep you from cutting loose while you turn around in a roof.",
      "Keep both feet flexed hard, as in a single toe hook.",
      "Plan how you will come out of it before you go in.",
      "If your feet slip you can fall head first. Try it only low down over good pads, with a coach or an experienced spotter.",
    ],
    s: [
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
      ["How to toe hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-technique-foot-toe-hooks-tips/"],
    ],
    v: [],
  },
  {
    id: "crimps", cat: "Holds and grips", level: "all",
    t: "Crimps: open hand, half crimp, full crimp",
    k: "crimp half crimp full crimp open hand drag edge pulley grip",
    b: [
      "Open hand: fingers nearly straight, no thumb. It gives more friction and puts less load on the finger pulleys.",
      "Half crimp: the middle finger joints bend to about 90 degrees. It is the usual choice when an edge is small.",
      "Full crimp: the thumb locks over the fingers. Save it for moves that need it, and do not train it to failure.",
      "A 2006 model put the load on the A2 pulley, at the base of the finger, 36 times higher in a crimp than in a slope grip. It is a model, so treat the number as a direction and not a rule.",
      "A 2023 review linked the crimp grip to more overuse injuries. It also linked low finger strength, bouldering, higher intensity and a past injury to them.",
      "Switch grips when you can. It spreads the load and saves energy.",
      "A pop, swelling or pain at the base of a finger means stop and see a clinician.",
      "Under 18: avoid small-edge crimping. This app leaves it out of your plan because growing finger bones can be injured. Use bigger holds and an open hand.",
    ],
    s: [
      ["Four grip techniques, Neil Gresham, Climbing", "https://www.climbing.com/skills/master-these-4-grip-techniques-for-safe-efficient-and-successful-sending/"],
      ["Tendon and pulley forces in slope and crimp grips, J Biomech 2006", "https://pubmed.ncbi.nlm.nih.gov/16225880/"],
      ["Overuse injuries in climbers: systematic review, Frontiers in Sports 2023", "https://doi.org/10.3389/fspor.2023.1269870"],
      ["Climbing injuries in adolescents, BMJ Open Sport Exerc Med 2025", "https://doi.org/10.1136/bmjsem-2024-002212"],
    ],
    v: [
      ["How to Crimp Without Getting Injured, Hooper's Beta", "https://www.youtube.com/watch?v=8dvfuGfsQ9I"],
      ["Is Full Crimping Really More Dangerous for Climbers?, Hooper's Beta", "https://www.youtube.com/watch?v=-vfIAJbgwgQ"],
    ],
  },
  {
    id: "slopers", cat: "Holds and grips", level: "all",
    t: "Slopers",
    k: "sloper round hold friction open hand body position low",
    b: [
      "Slopers hold you by friction. Use an open hand and cover as much of the hold as you can.",
      "Feel for the best patch before you load it, and bring your thumb in if it finds something to press.",
      "Hang low and keep your hips in, on the opposite side of the hold from your hand.",
      "Keep your wrist close to neutral. A bent wrist on slopers is one of the habits linked with inside elbow pain by a climbing physical therapist.",
      "Common mistake: standing up too early, so the pull goes outward and the hand slides.",
    ],
    s: [
      ["Grab slopers with confidence, Movement", "https://blog.movementgyms.com/grab-slopers-with-confidence"],
      ["How to climb slopers, Climbing on Yahoo Sports", "https://sports.yahoo.com/climb-slopers-080053470.html"],
      ["Preventing inside elbow pain, Climbing", "https://www.climbing.com/skills/injury-prevention-quick-tip-preventing-and-strengthening-against-inside-elbow-pain/"],
    ],
    v: [
      ["Slopers: Technique, Training, and Cheat Codes, Lattice Training", "https://www.youtube.com/watch?v=KjE7R-tmYGE"],
      ["Climbing Technique Tips: How do I stay on slopers?, Movement Gyms", "https://www.youtube.com/watch?v=zlsa6pZ3SjY"],
    ],
  },
  {
    id: "pinches", cat: "Holds and grips", level: "all",
    t: "Pinches",
    k: "pinch thumb squeeze grip hold tufa",
    b: [
      "A pinch is any hold you can squeeze between your thumb and your fingers.",
      "Press hard with the thumb. It is the part most people forget.",
      "Try two hand shapes: fingers in a half crimp against the thumb, or a wide C shaped clamp.",
      "Look for hidden pinches. Many slopers and edges hold better once the thumb joins in.",
      "Drill: on an easy climb, find a place for your thumb on every hold.",
    ],
    s: [
      ["Four essential gym holds, Gripped", "https://gripped.com/indoor-climbing/the-four-essential-gym-holds-and-how-to-use-them/"],
      ["How to use common climbing holds, Movement", "https://blog.movementgyms.com/how-to-use-common-climbing-holds"],
    ],
    v: [
      ["Climbing-How to Hold Pinches, Cheng is Always Climbing", "https://www.youtube.com/watch?v=tJXYAEPkEMU"],
    ],
  },
  {
    id: "pockets", cat: "Holds and grips", level: "mid",
    t: "Pockets",
    k: "pocket two finger mono lumbrical ring finger hole",
    b: [
      "Use as many fingers as fit. Fewer fingers means more load on each one.",
      "With room for two, the middle and ring fingers usually share the load best. With room for one, use the middle finger.",
      "Feel for sharp edges before you pull.",
      "Keep your feet solid so that a slip does not shock the fingers.",
      "Lumbrical injuries, in the small muscles of the palm, made up 8 percent of finger injuries in one clinic registry. Palm pain on pocket moves needs a clinician.",
      "Leave one finger pockets alone if you are new to climbing or still growing.",
    ],
    s: [
      ["How to use common climbing holds, Movement", "https://blog.movementgyms.com/how-to-use-common-climbing-holds"],
      ["Handholds, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-handholds/"],
      ["Training composition and finger injuries in 488 climbers, Frontiers in Sports 2026", "https://doi.org/10.3389/fspor.2026.1994765"],
    ],
    v: [
      ["What No One Tells You About Climbing On Pockets (Pocket Injury), Hooper's Beta", "https://www.youtube.com/watch?v=3dd_STU3ps8"],
    ],
  },
  {
    id: "grip-economy", cat: "Holds and grips", level: "all",
    t: "Jugs and holding on lightly",
    k: "jug big hold overgrip relax grip pump lightly economy",
    b: [
      "Hold on only as hard as you need to. In one study, experienced climbers used less force on holds than less experienced climbers.",
      "On jugs, let your hand hang like a hook and swing from the hips.",
      "Drill: low on an easy wall with good footholds, hold each grip as lightly as you comfortably can. Stay close to the ground, since your hands may slip.",
      "Pick a comfortable part of the hold. You do not have to use the deepest edge.",
      "Common mistake: squeezing harder because you are nervous. Breathe out and check your feet.",
    ],
    s: [
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
      ["Handholds, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-handholds/"],
      ["Four essential gym holds, Gripped", "https://gripped.com/indoor-climbing/the-four-essential-gym-holds-and-how-to-use-them/"],
    ],
    v: [
      ["5 ways to maximise your grip without a hangboard, Lattice Training", "https://www.youtube.com/watch?v=-cSUBVA9TK8"],
    ],
  },
  {
    id: "sidepulls", cat: "Holds and grips", level: "all",
    t: "Side pulls and underclings",
    k: "sidepull side pull undercling undercut lean feet opposite direction",
    b: [
      "A side pull faces sideways. Lean away from it and push your feet the other way.",
      "Turn a hip into the wall on side pulls. Square hips make them harder.",
      "An undercling faces down. Pull out on it while your feet press in.",
      "Underclings get better as your feet get higher, so step up before you judge the hold.",
      "Keep your arms straight where the move allows it.",
    ],
    s: [
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["Get to grips with route reading, British Mountaineering Council", "https://www.thebmc.co.uk/en/get-to-grips-with-route-reading"],
    ],
    v: [
      ["Handhold Basics - Body Positioning for Sidepulls & Underclings, Movement for Climbers", "https://www.youtube.com/watch?v=Efaca9KZj8A"],
    ],
  },
  {
    id: "gaston", cat: "Holds and grips", level: "mid",
    t: "Gaston",
    k: "gaston shoulder press elbow out push hold",
    b: [
      "A gaston is a hold you press outward, thumb down, as if you were opening elevator doors.",
      "Lean toward the holding hand and use your feet to push you into it.",
      "Your elbow points away from your body here, which can feel awkward on the shoulder. Load it slowly, and back off if it hurts.",
      "Move through it. Do not hang there while you look for the next hold.",
      "If your shoulder hurts, find another way through the move, and see a clinician if the pain stays.",
    ],
    s: [
      ["Biomechanical principles and techniques for sport climbing, J Funct Morphol Kinesiol 2026", "https://www.mdpi.com/2411-5142/11/1/103"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
    ],
    v: [
      ["How To Use Gastons: Climbing 101, Send Edition", "https://www.youtube.com/watch?v=GH7au8UIdSA"],
      ["Essentials Of Climbing: Gastons & Sidepulls, Eastern Mountain Sports", "https://www.youtube.com/watch?v=1arexB-nmxI"],
    ],
  },
  {
    id: "slab", cat: "Walls and styles", level: "all",
    t: "Slab climbing",
    k: "slab friction low angle balance smear trust feet calf",
    b: [
      "Keep your weight over your feet. Lean in too far and your feet lose pressure and slide.",
      "Take small steps. High steps upset your balance on pure friction.",
      "Look at the foot until it is set, then stand up smoothly from the lower leg.",
      "Use your hands for balance more than for pulling.",
      "Calves burning? Stand on your heel on a good hold for a moment.",
      "Slab falls tend to slide down the wall. Keep your hands off the edges of holds, and stay low while you learn.",
    ],
    s: [
      ["How to climb slab, Climbing", "https://www.climbing.com/skills/face-climbing-techniques-slab-climbing"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
    ],
    v: [
      ["Slab Climbing 101: Techniques and Exercises for Beginners, Lattice Training", "https://www.youtube.com/watch?v=uDm_sm7uz0s"],
    ],
  },
  {
    id: "vertical", cat: "Walls and styles", level: "all",
    t: "Vertical walls",
    k: "vertical face climbing hips close small moves technique",
    b: [
      "Keep your hips close to the wall and stand on your feet.",
      "Use a backstep or a flag to reach instead of pulling harder.",
      "Make several small moves in place of one long stretch.",
      "Move your feet up when a hold feels out of reach.",
      "Drill: climb the same easy route three times, and use fewer hard pulls each time.",
    ],
    s: [
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
      ["How to lengthen your reach, Climb Fit", "https://www.climbfit.com.au/how-to-maximise-and-lengthen-your-climbing-reach/"],
    ],
    v: [
      ["Vertical vs Overhang - How to Climb on Different Terrain, Movement for Climbers", "https://www.youtube.com/watch?v=mabvTT6Bm0s"],
    ],
  },
  {
    id: "overhang", cat: "Walls and styles", level: "mid",
    t: "Overhangs",
    k: "overhang steep power tension body core twist straight arms",
    b: [
      "Climb steep walls sideways. Turn one hip in, then the other, and keep the holding arm straight.",
      "Keep your feet working. Pull with your toes so that your hips stay close to the wall.",
      "Start each move from the hips and legs, then finish with the arm.",
      "Move with a little momentum. Slow lock-offs cost more on steep ground.",
      "Useful extras here are heel hooks, toe hooks, drop knees and knee bars.",
      "Know when to rest. Hang on a straight arm from a good hold and shake the other hand.",
    ],
    s: [
      ["Technique tips for indoor climbing, Neil Gresham, Climber", "https://www.climber.co.uk/indoor/indoor-climbing/top-1-technique-tips-for-indoor-climbing/"],
      ["How to climb overhangs, Climb Fit", "https://www.climbfit.com.au/how-to-climb-overhangs/"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
    ],
    v: [
      ["How to improve your steep climbing technique, Hannah Morris Bouldering", "https://www.youtube.com/watch?v=ZqQIYnHmzC8"],
    ],
  },
  {
    id: "roof", cat: "Walls and styles", level: "adv",
    t: "Roofs",
    k: "roof horizontal upside down knee bar core tension lip",
    b: [
      "Read the roof from the ground and arrive at it rested.",
      "Get weight off your arms with heel hooks, toe hooks and knee bars.",
      "Press hard through each foothold and keep your middle tight, so your feet stay on.",
      "Roll your hips from side to side to move your feet.",
      "A knee bar wedges your knee behind a hold with the foot set in front. A good one can rest both arms.",
      "On a rope, talk it through with your belayer first and get instruction in catching roof falls. Low bouldering roofs can drop you on your back, so clear the pads.",
    ],
    s: [
      ["How to climb a roof, La Fabrique Verticale", "https://lafabriqueverticale.com/en/climbing-technique-limb-roof"],
      ["10 techniques for climbing overhangs, Gripped", "https://gripped.com/indoor-climbing/10-techniques-for-climbing-overhangs/"],
    ],
    v: [
      ["Neil Gresham's masterclass: roofs, Crux Films", "https://www.youtube.com/watch?v=LNdQDLokHRY"],
      ["Roof climbing tips and tricks, Miguel Climbs", "https://www.youtube.com/watch?v=ANLukUnMSlM"],
    ],
  },
  {
    id: "arete", cat: "Walls and styles", level: "mid",
    t: "Aretes",
    k: "arete edge corner outside barn door prow heel toe hook",
    b: [
      "An arete is the outside edge where two walls meet, like the corner of a building.",
      "The main problem is swinging open like a door. A heel or toe hook around the edge stops it.",
      "Try the climb from both sides of the edge. One side is often far easier.",
      "Squeeze across the edge with your hands and a heel on steep aretes.",
      "A flag is the other way to stop the swing when no hook fits.",
    ],
    s: [
      ["Rock climbing terms and definitions, Climbing", "https://www.climbing.com/news/rock-climbing-terms-definitions/"],
      ["How to heel hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-how-to-heel-hook/"],
      ["How to toe hook, Neil Gresham, Climbing", "https://www.climbing.com/skills/rock-climbing-technique-foot-toe-hooks-tips/"],
    ],
    v: [
      ["Neil Gresham's masterclass: aretes, Crux Films", "https://www.youtube.com/watch?v=juMNJz7Wn6g"],
      ["Stick To Aretes Better With These Climbing Tips, The Hangout Climbing Centre", "https://www.youtube.com/watch?v=QrFG5JW7Ffc"],
    ],
  },
  {
    id: "dihedral", cat: "Walls and styles", level: "mid",
    t: "Corners (dihedrals)",
    k: "dihedral corner open book inside corner stem layback bridge",
    b: [
      "A dihedral is an inside corner, shaped like an open book.",
      "Stem first. One foot on each wall takes the weight off your arms.",
      "Press your palms on the walls when there is nothing to hold.",
      "If the corner has a crack, you can layback or jam it. Laybacking is quick but tiring, so look for the next stem.",
      "Outdoors, learn corners on a top rope with someone qualified before you lead one.",
    ],
    s: [
      ["Rock climbing terms and definitions, Climbing", "https://www.climbing.com/news/rock-climbing-terms-definitions/"],
      ["Movement, VDiff Climbing", "https://www.vdiffclimbing.com/sport-technique-movement/"],
      ["Crack climbing: a right crack, British Mountaineering Council", "https://services.thebmc.co.uk/a-right-crack"],
    ],
    v: [
      ["Stemming, VIDEORACLES", "https://www.youtube.com/watch?v=USRN6FUCYgU"],
    ],
  },
  {
    id: "hand-cracks", cat: "Walls and styles", level: "mid",
    t: "Cracks: hand and foot jams",
    k: "crack hand jam foot jam jamming tape trad splitter",
    b: [
      "Slide a flat hand into the crack, usually thumb up. Then tuck the thumb across the palm so the hand swells and locks.",
      "Hang on a straight arm once the jam holds.",
      "For feet, turn the sole sideways, slide the toe in, then level the foot so it wedges.",
      "Do not push the foot in too deep. It only needs to be secure.",
      "A good jam should not hurt much. If it really hurts, take your weight off and set it again. If the pain stays, stop climbing.",
      "Tape protects your skin, and shoes that let your toes lie flat hurt less.",
      "Learn in a gym or on a top rope. Leading cracks outdoors needs gear skills taught by a qualified guide.",
    ],
    s: [
      ["Crack climbing: a right crack, British Mountaineering Council", "https://services.thebmc.co.uk/a-right-crack"],
      ["Hand jamming basics, American Alpine Institute", "https://www.alpineinstitute.com/crack-climbing-basics-hand-jamming/"],
    ],
    v: [
      ["Wild Country Crack School - Episode 2 - Hand Cracks - with the Wide Boyz, WildCountryClimbing", "https://www.youtube.com/watch?v=y4CzwDebyI8"],
      ["Crack Climbing: Jamming Feet, VIDEORACLES", "https://www.youtube.com/watch?v=HgpCOnPIR7o"],
    ],
  },
  {
    id: "finger-cracks", cat: "Walls and styles", level: "adv",
    t: "Cracks: finger jams",
    k: "finger crack finger lock jam thin crack thumbs down splitter",
    b: [
      "Put your fingers in with the thumb pointing down. Your fingers stack and lock as the arm takes weight.",
      "Look for a narrowing and set your fingers just above it.",
      "Feet do the lifting. Use holds on the face first, however small.",
      "With no holds, turn your shoe sideways, press it into the crack and twist.",
      "Hand size changes everything. A perfect crack for a friend may be a poor one for you.",
      "Locked fingers can be hurt if a foot slips. Start on easy cracks with a top rope, and learn from a qualified person.",
    ],
    s: [
      ["Crack climbing: a right crack, British Mountaineering Council", "https://services.thebmc.co.uk/a-right-crack"],
    ],
    v: [
      ["Wild Country Crack School - Episode 1 - Finger Cracks - with the Wide Boyz, WildCountryClimbing", "https://www.youtube.com/watch?v=9W99gN54wLQ"],
      ["Crack Climbing Tips: Finger Jams With Tom Randall, EpicTV Climbing Daily", "https://www.youtube.com/watch?v=ESZjWZPx2Kk"],
    ],
  },
  {
    id: "plateau", cat: "Training", level: "mid",
    t: "Stuck on a plateau",
    k: "plateau stuck same grade not improving progress stall",
    b: [
      "A plateau is not proof that you did something wrong. Your body has adapted to what you ask of it.",
      "Review and adjust your training. Do not throw the whole plan out.",
      "Common causes at V3 to V6: chasing strength alone, avoiding hard climbs, and not learning from mistakes.",
      "Repeat climbs you have already done until they feel good, and try them a second way.",
      "If you feel worn out as well as stuck, take an easier week first.",
    ],
    s: [
      ["How to overcome a plateau, Lattice Training", "https://latticetraining.com/blog/how-to-overcome-a-plateau-in-climbing"],
      ["Why am I stuck, Climb Strong on TrainingBeta", "https://www.trainingbeta.com/climb-strong-why-am-i-stuck/"],
      ["Why you need a deload week, Gripped", "https://gripped.com/indoor-climbing/training-hard-heres-why-you-need-a-deload-week/"],
    ],
    v: [
      ["Avoid Your First Major Plateau in Climbing, Lattice Training", "https://www.youtube.com/watch?v=sacSVwycPrM"],
    ],
  },
  {
    id: "fingers", cat: "Training", level: "mid",
    t: "Stronger fingers, safely",
    k: "finger strength hangboard fingerboard hang abrahang max crimp",
    b: [
      "A 2024 review calls hanging from small edges twice a week, with high effort and low volume, a workable approach. This app suggests it only for adults with experience. The review also says beginners and intermediate climbers should limit hard hangboard and campus work.",
      "App data from 2024 suggests that frequent light hangs and heavy hangs both build finger strength, and that doing both adds up. The logs were self reported and not randomized.",
      "Train in an open hand or half crimp. Keep the full crimp for climbing and never train it to failure.",
      "Hang when you are warm and fresh, not at the end of a hard session.",
      "Under 18: skip hangboard work. This app leaves it out until 18 because finger bones are still growing. A 2007 review also advises against intensive finger strength training under 16.",
      "Stop if a finger or joint hurts. Training through finger pain is not worth it.",
    ],
    s: [
      ["Resistance training and climbing, Sports Med Open 2024", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/"],
      ["Loading programs and finger strength, Sports Med Open 2024", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/"],
      ["Physiological responses to climbing in young climbers, Br J Sports Med 2007", "https://pubmed.ncbi.nlm.nih.gov/18037632/"],
    ],
    v: [
      ["Fingerboarding & Hangboarding: A Beginner's Guide, Lattice Training", "https://www.youtube.com/watch?v=hJ_LhlF9YRs"],
    ],
  },
  {
    id: "board", cat: "Training", level: "mid",
    t: "Board climbing",
    k: "board moonboard kilter tension board spray wall system steep training",
    b: [
      "Boards are steep walls with fixed holds and app problems that you can repeat anywhere.",
      "Board types differ. A Kilter Board has comfortable holds and often an adjustable angle, so it suits most climbers. A MoonBoard is harder on the fingers and suits advanced climbers.",
      "If a problem is too hard, lower the angle five or ten degrees.",
      "Warm up fully before you start. Board problems are steep and hard on the fingers from the first move.",
      "Under 18: stay off boards with small edges, and skip explosive problems. This app leaves both out of your plan. A study of injured teenagers points to less crimping, tracking load and enough recovery.",
    ],
    s: [
      ["How to use a Kilter Board, Gripped", "https://gripped.com/indoor-climbing/how-to-use-a-kilter-board/"],
      ["Climbing injuries in adolescents, BMJ Open Sport Exerc Med 2025", "https://doi.org/10.1136/bmjsem-2024-002212"],
    ],
    v: [
      ["Introduction to Board Climbing & Training, Lattice Training", "https://www.youtube.com/watch?v=EtQOMnrTMKA"],
      ["How To Get Started Board Climbing, Shauna Coxsey", "https://www.youtube.com/watch?v=kE9hDx5lFn8"],
    ],
  },
  {
    id: "little-time", cat: "Training", level: "all",
    t: "Training with little time",
    k: "busy short session time minimal twice a week efficient home",
    b: [
      "A little counts. In people who were not already lifting, one strength session a week built strength. So did one set per exercise, done several times a week. If you already train, expect less.",
      "One coach suggests a short climb every three or four days to hold your level through a busy spell.",
      "Climb first while you are fresh. Do extra exercises after.",
      "Do not skip the warm-up to save time. Cut the number of climbs instead.",
      "Pick one focus for each short session, such as quiet feet or steep climbing.",
    ],
    s: [
      ["Minimal dose strength training: an overview, Sports Med 2024", "https://pubmed.ncbi.nlm.nih.gov/38509414/"],
      ["Detraining, Climb Strong", "https://www.climbstrong.com/resource-posts/detraining"],
    ],
    v: [
      ["Beginner's Guide to Climbing Training Plans - Do's and Don'ts, Lattice Training", "https://www.youtube.com/watch?v=kg7OqOuJmeI"],
    ],
  },
  {
    id: "deload", cat: "Training", level: "mid",
    t: "How to use a deload week",
    k: "deload rest week recovery easy week fatigue reduce volume",
    b: [
      "A deload is a planned easier week. You still climb, but you do less.",
      "Lattice coaches plan one after every three or four week block, and cut the load by about 40 to 60 percent.",
      "Cut the amount, the difficulty or both. Gripped suggests halving the amount and keeping a few short hard efforts.",
      "You may not need one if you are new to training or your load is already low.",
      "This is coaching practice. We did not find trials that test deload weeks in climbers.",
    ],
    s: [
      ["Do climbers need deload weeks, Lattice Training", "https://latticetraining.com/blog/do_climbers_need_deload_weeks"],
      ["Why you need a deload week, Gripped", "https://gripped.com/indoor-climbing/training-hard-heres-why-you-need-a-deload-week/"],
    ],
    v: [
      ["Do Climbers Really Need Deload Weeks?, Hooper's Beta", "https://www.youtube.com/watch?v=Vv3MBxpuNfQ"],
    ],
  },
  {
    id: "time-off", cat: "Training", level: "all",
    t: "Training while traveling or ill",
    k: "travelling travel trip vacation sick ill cold week off missed session shift break",
    b: [
      "A week off costs very little. One coach puts strength and power as mostly steady for about four weeks. Endurance fades sooner, within a couple of weeks, and older adults lose strength faster.",
      "Some training beats none. Short sessions with some climbing and simple strength work will hold a lot. Adults who already hangboard can add a little hanging.",
      "Do not cram missed sessions together. Mark them as missed or use Shift, and the plan will move.",
      "After an ordinary break, start easier than you left off and build up. After two weeks or more of bed rest, one coach says to walk and do light work first. Once 30 to 60 minutes of movement feels fine, he restarts at 50 to 60 percent of the old effort and builds over three to four weeks. After an injury or illness, ask your clinician.",
      "If you are ill, rest. With a fever, chest pain or trouble breathing, get medical advice before you train again.",
    ],
    s: [
      ["Detraining, Climb Strong", "https://www.climbstrong.com/resource-posts/detraining"],
    ],
    v: [],
  },
  {
    id: "new-grade", cat: "Tactics", level: "mid",
    t: "Breaking into a new grade",
    k: "plateau project v10 goal send new grade projecting limit",
    b: [
      "Choose a climb that suits your strengths. For routes, coach Eric Horst suggests staying within one letter grade above your best of the past six months.",
      "Break it into three to five parts, split at the rests. Solve each part, then join them.",
      "Learn the end well, since you will reach it tired.",
      "On boulders, practice single moves or short sections at your limit. The goal is full effort, not a send.",
      "Film your tries and write down the sequence. Do not take a friend's beta as the only way.",
      "Do not spend most of your days on climbs far too hard for you. Finishing climbs near your best builds skill as well.",
    ],
    s: [
      ["How to achieve redpoint success, Eric Horst, Climbing", "https://www.climbing.com/skills/how-to-succeed-redpoint-sport-climbing-tips/"],
      ["Limit bouldering, Eric Horst, Training for Climbing", "https://trainingforclimbing.com/limit-bouldering-for-building-max-climbing-strength-and-power/"],
      ["Five redpointing tips, Gripped", "https://gripped.com/profiles/send-your-projects-faster-with-these-five-redpointing-tips/"],
    ],
    v: [
      ["Projecting Boulders: From Beginner to Expert, Lattice Training", "https://www.youtube.com/watch?v=dyAvbUvY_PU"],
      ["How to project climbs at your limit, Catalyst Climbing", "https://www.youtube.com/watch?v=BgheYcxhrsw"],
    ],
  },
  {
    id: "route-reading", cat: "Tactics", level: "all",
    t: "Reading routes and boulders",
    k: "read route reading beta sequence plan preview visualize onsight flash",
    b: [
      "Before you start, find the holds, guess which hand takes each one, and mark the hard part and the rests.",
      "Look at which way each hold faces. That tells you how your body needs to lean.",
      "Break a long route into sections so that you have less to remember.",
      "In a small study, climbers who previewed a route made fewer and shorter stops. They were not more likely to finish it.",
      "In another, advanced climbers topped more boulders after they watched someone climb them. Watching others is fair practice.",
      "Afterward, compare your plan with what you did. That is how the skill grows.",
    ],
    s: [
      ["Get to grips with route reading, British Mountaineering Council", "https://www.thebmc.co.uk/en/get-to-grips-with-route-reading"],
      ["Visual inspection of a route before climbing, Scand J Med Sci Sports 2012", "https://pubmed.ncbi.nlm.nih.gov/20561271/"],
      ["Route preview in advanced climbers, IJERPH 2021", "https://doi.org/10.3390/ijerph182312594"],
    ],
    v: [
      ["Route Reading 101, Catalyst Climbing", "https://www.youtube.com/watch?v=XnScNp24xEU"],
    ],
  },
  {
    id: "resting-on-route", cat: "Tactics", level: "mid",
    t: "Resting on a route",
    k: "rest shake out recover jug on route pump breathing knee bar",
    b: [
      "Spot your rests from the ground and decide how long you will stay at each.",
      "At a rest, hang from a straight arm with your hips under it. Put as much weight on your feet as you can.",
      "Shake gently, change arms and slow your breathing.",
      "Stay until your breathing and forearms settle at a good rest. On a poor one, move on before it costs you more than it gives.",
      "Raising your arm to shake is popular, but the research on it is mixed. Use what feels better to you.",
    ],
    s: [
      ["Effective resting on routes, Climbing", "https://www.climbing.com/skills/effective-resting-for-rock-climbing/"],
      ["Resting on routes, Climb Strong", "https://www.climbstrong.com/resource-posts/resting-on-routes"],
      ["Why you should try route reading, Movement", "https://blog.movementgyms.com/why-you-should-try-route-reading-if-you-dont-already"],
    ],
    v: [
      ["Lead Climbing 101 - How to Find Rests, Movement for Climbers", "https://www.youtube.com/watch?v=ONiI7bCNutg"],
      ["Sport Climbing: 11. Effective Resting on Routes, Climbing Tech Tips", "https://www.youtube.com/watch?v=8Ptbu5H9520"],
    ],
  },
  {
    id: "clipping", cat: "Tactics", level: "mid",
    t: "Clipping on lead",
    k: "clip quickdraw lead back clip z clip rope sport climbing",
    b: [
      "This is a reminder, not a lesson. Learn to lead and clip from a qualified instructor, and practice at ground level first.",
      "Clip from a steady stance. A higher, better hold is safer than a long reach with lots of slack.",
      "Back-clipping: the rope runs the wrong way through the draw and can unclip itself in a fall. Fix it before you move on.",
      "Z-clipping: you clip rope from below your last draw, so the new clip does not protect you. Unclip the lower draw, then clip it again.",
      "Keep your fingers out of the gate, and never hold the rope in your teeth.",
      "Do not skip a draw. It makes the next fall longer.",
    ],
    s: [
      ["Clipping techniques and hazards, Cornell Lindseth Climbing Center", "https://scl.cornell.edu/sub/sub/coe/lindseth-climbing-center/rock-climbing-resources/sport-lead-overview/clipping"],
    ],
    v: [
      ["How to Clip Quickdraws, Outdoor Research", "https://www.youtube.com/watch?v=6x5euhMf-ag"],
      ["Gym Lead Climbing: 4. Avoid Back-Clipping, Climbing Tech Tips", "https://www.youtube.com/watch?v=7oQVqZHAjpI"],
    ],
  },
  {
    id: "rest-between", cat: "Tactics", level: "all",
    t: "Resting between attempts",
    k: "rest timer minutes attempts recover burns",
    b: [
      "Rest longer than you feel you need. Fingers can feel fine while your power is still down.",
      "One coach's guide for boulders at your limit is about 20 seconds of rest for each second on the wall. For routes it is about four times your climbing time.",
      "Other strong climbers simply wait 5 to 10 minutes on boulders. For a route near your best, half an hour to an hour is common. These are habits, not research.",
      "Stay warm, drink and eat a little between tries.",
      "In one small trial, easy climbing between hard efforts helped more than walking.",
      "The Timer tab has a rest countdown.",
    ],
    s: [
      ["How long to rest between send goes, Climbing", "https://www.climbing.com/skills/rest-between-send-goes/"],
      ["How to rest between redpoint burns, TrainingBeta", "https://www.trainingbeta.com/how-to-rest-redpoint-burns/"],
      ["Two types of active recovery in climbing, J Sports Sci Med 2015", "https://pubmed.ncbi.nlm.nih.gov/26664273/"],
    ],
    v: [],
  },
  {
    id: "send-day", cat: "Tactics", level: "mid",
    t: "Send day",
    k: "redpoint send day project tactics flash best attempt",
    b: [
      "Come rested, and warm up fully before your first real try.",
      "On a route, climb it once from bolt to bolt to clean holds and refresh the moves.",
      "Brush the holds, then rehearse the sequence in your head before you leave the ground.",
      "Rest properly between tries. Save effort by not repeating moves you already know.",
      "Accept that you may fall. After each try, write down what stopped you and fix that one thing.",
    ],
    s: [
      ["How to achieve redpoint success, Eric Horst, Climbing", "https://www.climbing.com/skills/how-to-succeed-redpoint-sport-climbing-tips/"],
      ["Five redpointing tips, Gripped", "https://gripped.com/profiles/send-your-projects-faster-with-these-five-redpointing-tips/"],
      ["Late season projecting, Gripped", "https://gripped.com/profiles/maximizing-your-late-season-projecting/"],
    ],
    v: [
      ["How To Redpoint With Jonathan Siegrist, EpicTV Climbing Daily", "https://www.youtube.com/watch?v=9flSz_etzrY"],
    ],
  },
  {
    id: "outdoors", cat: "Tactics", level: "mid",
    t: "From the gym to real rock",
    k: "outdoor outside crag rock transition guidebook access ethics",
    b: [
      "Go with a qualified instructor or guide first. Outdoor climbing needs anchor, lowering and safety skills that the gym does not teach.",
      "Drop your grade a lot at the start. Holds are harder to see outside.",
      "Bouldering is the simplest first step. Bring enough pads, check the landing, and know the way down before you go up.",
      "On sport routes, bolts and anchors may be in place, but checking them is up to you. Wear a helmet.",
      "Tie a knot in the end of the rope before lowering or belaying.",
      "Check the guidebook and access rules, and leave the place as you found it.",
    ],
    s: [
      ["How to move outdoors, British Mountaineering Council", "https://services.thebmc.co.uk/climb-skills-how-to-move-outdoors"],
      ["Guidance for new outdoor climbers, British Mountaineering Council", "https://thebmc.co.uk/guidance-for-new-outdoor-climbers"],
      ["From indoor boulderer to outdoor climber, Movement", "https://blog.movementgyms.com/transition-from-indoor-boulderer-to-outdoor-pebble-wrestler"],
    ],
    v: [
      ["Gym to Crag - How to Transition to Climbing Outdoors, Movement for Climbers", "https://www.youtube.com/watch?v=IV1B83vBLAY"],
    ],
  },
  {
    id: "fear", cat: "Head game", level: "all",
    t: "Fear of falling",
    k: "fear scared falling lead head mental anxiety panic nerves",
    b: [
      "Start well inside your comfort zone and build up in small steps. Short, frequent practice works better than one big scare.",
      "On a rope, begin on a top rope. For lead falls, be above the middle of the wall so you cannot reach the ground. Start with the bolt above you, then level with you, then just below you.",
      "Choose a slightly overhanging wall with nothing to hit, and tell your belayer before you start.",
      "Breathe out as you let go and stay loose.",
      "Do not force it. Stop while it is still going well.",
      "Do falling practice only with an experienced belayer, after hands-on teaching from a qualified instructor.",
    ],
    s: [
      ["Fear of falling, Lattice Training", "https://latticetraining.com/blog/fear-of-falling"],
      ["4 tricks to overcome your fear of falling, Movement", "https://movementgyms.com/blog/4-tricks-to-overcome-your-fear-of-falling/"],
    ],
    v: [
      ["How Climbers Can Control Fear, Lattice Training", "https://www.youtube.com/watch?v=33ODIivxhF8"],
      ["What should be in your fear of falling hierarchy?, Smart Climbing Dr Rebecca Williams", "https://www.youtube.com/watch?v=_xtu7Kmjkpg"],
    ],
  },
  {
    id: "falling-bouldering", cat: "Head game", level: "all",
    t: "Falling when bouldering",
    k: "fall bouldering landing pad ankle spot roll safe mat",
    b: [
      "Check the landing first. Clear people, bottles and brushes, and look for the pad edges.",
      "Land on both feet with soft knees, then fold and roll onto your back.",
      "Do not reach back with your hands to catch yourself. Keep your arms in.",
      "In a survey of 245 people hurt in bouldering falls, two in three injuries were to the lower limb. Ankle sprains led the list.",
      "Most of those falls were not planned, and nearly half came from the top of the wall. Climb down when you can.",
      "Practice from low down before you need it, and ask gym staff or a coach to show you.",
    ],
    s: [
      ["Bouldering safety with Nina Williams, Climbing", "https://www.climbing.com/skills/bouldering-safety-nina-williams/"],
      ["The art of falling: bouldering injuries, Frontiers in Sports 2025", "https://www.frontiersin.org/articles/10.3389/fspor.2025.1609133/full"],
      ["Bouldering basics, VDiff Climbing", "https://www.vdiffclimbing.com/boulder-basics/"],
    ],
    v: [
      ["Bouldering skills: how to land safely when bouldering, BMC TV", "https://www.youtube.com/watch?v=2QFNgImOPs0"],
      ["How to fall when indoor bouldering, Amir Nickname", "https://www.youtube.com/watch?v=vD4jf_iw5Dk"],
    ],
  },
  {
    id: "falling-lead", cat: "Head game", level: "mid",
    t: "Falling on lead",
    k: "lead fall rope whip belayer catch swing leg behind rope",
    b: [
      "Learn this in person. A qualified instructor should teach both you and your belayer.",
      "Keep the rope off the back of your legs. If it is behind you in a fall, it can flip you upside down.",
      "Stay loose, breathe out, and meet the wall with your feet and bent legs.",
      "Do not push off hard from the wall. It makes you swing back harder.",
      "Some falls must not happen: near the ground, above a ledge, or into a corner. Learn to spot them and climb down.",
      "Check knots, belay device and buckles with your partner before every climb.",
    ],
    s: [
      ["Climbing hazards and taking falls, Cornell Lindseth Climbing Center", "https://scl.cornell.edu/sub/coe/lindseth-climbing-center/rock-climbing-resources/sport-lead-overview/climbing"],
      ["Climb skills: falling down, British Mountaineering Council", "https://services.thebmc.co.uk/climb-skills-falling-down"],
    ],
    v: [
      ["How to catch a fall with Chris Sharma, Petzl Sport (for belayers, not a substitute for instruction)", "https://www.youtube.com/watch?v=kYnuCy698Ws"],
    ],
  },
  {
    id: "warm-up", cat: "Body and recovery", level: "all",
    t: "Warming up",
    k: "warm up warmup before climbing cold fingers prepare",
    b: [
      "Raise your pulse for five to ten minutes first. Then move your wrists, fingers and shoulders through their full range.",
      "Climb easy for at least 15 minutes. Make each climb slightly harder, and stay two grades or more below your best.",
      "Load your fingers gently at first, on big holds, before you use small ones.",
      "Warm up your legs too if you plan to heel hook or drop knee.",
      "Honest note: a 2023 review of adult climbers did not link warm-ups to fewer overuse injuries. A 2026 clinic registry linked them to fewer finger growth plate fractures, but from only 17 cases. Warm up every time, above all if you are still growing. It is not a guarantee.",
      "Try the warm-up section in this app, or build your own.",
    ],
    s: [
      ["How to warm up for bouldering, TrainingBeta", "https://www.trainingbeta.com/how-to-warm-up-for-a-bouldering-session/"],
      ["Warm up your wrists and fingers, Climbing", "https://www.climbing.com/skills/warm-up-wrists-and-fingers/"],
      ["Overuse injuries in climbers: systematic review, Frontiers in Sports 2023", "https://doi.org/10.3389/fspor.2023.1269870"],
      ["Training composition and finger injuries in 488 climbers, Frontiers in Sports 2026", "https://doi.org/10.3389/fspor.2026.1994765"],
    ],
    v: [
      ["Climbing Warm Up (Super Quick), Lattice Training", "https://www.youtube.com/watch?v=Lfiyx_DNl2w"],
      ["How To Warm Up Your Fingers And Wrists For Climbing, EpicTV", "https://www.youtube.com/watch?v=CGu1uHI1XOg"],
    ],
  },
  {
    id: "finger-pain", cat: "Body and recovery", level: "all",
    t: "Finger pain",
    k: "finger injury pulley pop swelling hurt tweak ring finger",
    b: [
      "A pop, swelling or sharp pain means stop climbing now. Trying to climb it off can make it worse.",
      "See a doctor, or a physical therapist or hand specialist who knows climbers. Ultrasound is a common way to check a pulley.",
      "Pulley injuries make up as many as one in five climbing injuries. They happen most when crimping.",
      "Not every sore finger is a pulley. A registry of 488 climbers also found joint, tendon sheath, palm muscle and growth plate injuries.",
      "Teenagers with pain near a finger joint should stop and be checked soon. It may be a growth plate injury.",
      "This app cannot diagnose you or tell you when to return. Mark the injury in your plan settings, and the plan removes sessions that load it.",
    ],
    s: [
      ["Climbing pulley injuries: evaluation, treatment and prevention, Curr Sports Med Rep 2026", "https://pubmed.ncbi.nlm.nih.gov/42241601/"],
      ["Training composition and finger injuries in 488 climbers, Frontiers in Sports 2026", "https://doi.org/10.3389/fspor.2026.1994765"],
      ["Climbing injuries in adolescents, BMJ Open Sport Exerc Med 2025", "https://doi.org/10.1136/bmjsem-2024-002212"],
    ],
    v: [],
  },
  {
    id: "elbows-shoulders", cat: "Body and recovery", level: "all",
    t: "Elbows and shoulders",
    k: "elbow shoulder tendon golfers tennis antagonist push pain",
    b: [
      "In one trial, climbers who did a strength program three to four times a week for a year had fewer shoulder and elbow injuries. A 2023 review scored it 18 out of 32 for quality, and it seems to be the only such trial in climbers.",
      "To spare your elbows, keep your wrists neutral, grip lightly, and keep your hips in. Ease off if you have been climbing a lot of slopers.",
      "To spare your shoulders, keep weight on your feet at rests instead of hanging on your arms, and avoid a hunched position.",
      "Raise difficulty in small steps. Harder and more intense climbing goes with more overuse injuries. The evidence on how much you climb is mixed.",
      "See a clinician for pain at night, pain that lasts, numbness, or an arm you cannot lift.",
    ],
    s: [
      ["Overuse injuries in climbers: systematic review, Frontiers in Sports 2023", "https://doi.org/10.3389/fspor.2023.1269870"],
      ["Preventing inside elbow pain, Climbing", "https://www.climbing.com/skills/injury-prevention-quick-tip-preventing-and-strengthening-against-inside-elbow-pain/"],
      ["Shoulder exercises from The Climbing Doctor, TrainingBeta", "https://www.trainingbeta.com/the-climbing-doctor-shoulder-exercises/"],
    ],
    v: [],
  },
  {
    id: "knees", cat: "Body and recovery", level: "all",
    t: "Looking after your knees",
    k: "knee injury meniscus ligament heel hook drop knee high step landing",
    b: [
      "One clinic study of 77 acute knee injuries found four causes: heel hooks, falls, high steps and drop knees.",
      "The most common damage was a tear in the inner meniscus, the cushion inside the knee, in more than one in four. Nearly half of these injuries came from indoor bouldering.",
      "Warm up your legs before moves that twist or pull on the knee.",
      "Climb down when you can, and land with soft knees.",
      "A pop, swelling, locking or a knee that gives way needs a clinician before you climb again.",
    ],
    s: [
      ["Mechanisms of acute knee injuries in climbers, Am J Sports Med 2020", "https://pubmed.ncbi.nlm.nih.gov/32004071/"],
      ["How to warm up for bouldering, TrainingBeta", "https://www.trainingbeta.com/how-to-warm-up-for-a-bouldering-session/"],
      ["Bouldering basics, VDiff Climbing", "https://www.vdiffclimbing.com/boulder-basics/"],
    ],
    v: [],
  },
  {
    id: "pump", cat: "Body and recovery", level: "mid",
    t: "Getting less pumped",
    k: "pump endurance forearm pumped arc route stamina sport",
    b: [
      "Grip as lightly as the hold allows.",
      "Move quickly through hard sections, and stop at real rests to let your breathing settle.",
      "Easy, non-stop climbing with no real pump is a classic base session. Coaches use anything from 5 to 60 minutes, and you should finish feeling that you could go on.",
      "Lattice notes that most direct evidence for this comes from cyclists and runners, not climbers.",
      "Getting stronger helps as well, because each hold then takes a smaller share of your strength.",
    ],
    s: [
      ["Effective resting on routes, Climbing", "https://www.climbing.com/skills/effective-resting-for-rock-climbing/"],
      ["ARCing and CARCing, Lattice Training", "https://latticetraining.com/blog/arcing-and-carcing-can-something-so-simple-actually-help-you-improve-at-climbing/"],
      ["Resistance training and climbing, Sports Med Open 2024", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/"],
    ],
    v: [
      ["Sport Climbing: 11. Effective Resting on Routes, Climbing Tech Tips", "https://www.youtube.com/watch?v=8Ptbu5H9520"],
    ],
  },
  {
    id: "skin", cat: "Body and recovery", level: "all",
    t: "Skin care",
    k: "skin split flapper callus tips moisturize tape sand hands",
    b: [
      "Wash your hands before and after climbing.",
      "File down ridges and rough edges so they do not catch and tear. Do not sand the skin thin.",
      "Moisturize at night, after you have finished climbing.",
      "Stop when your tips turn pink or start to weep.",
      "Tape a split before it gets worse. Tape is for skin here. In a lab test, tape at the base of the finger did not make the pulley stronger.",
    ],
    s: [
      ["Skin care for rock climbing, Climbing", "https://www.climbing.com/skills/skin-care-for-rock-climbing/"],
      ["Finger taping and pulley strength, Am J Sports Med 2000", "https://pubmed.ncbi.nlm.nih.gov/11032223/"],
    ],
    v: [
      ["Ultimate Guide to Climbing Skin Care, Lattice Training", "https://www.youtube.com/watch?v=vHtQrfeE4cE"],
    ],
  },
  {
    id: "food", cat: "Body and recovery", level: "all",
    t: "Eating enough to climb",
    k: "food nutrition diet weight energy carbs protein red-s underfuel iron",
    b: [
      "Eat enough. In a study of 40 climbers, more than three in four ate too little to support moderate activity.",
      "Do not cut weight to climb harder. A 2023 review found that most studies show no link between body weight and climbing injury.",
      "Young climbers must never diet for climbing. Training that prizes leanness can harm growth and puberty and can trigger eating disorders.",
      "Always tired, often ill or hurt, missing periods, or worried about food? Talk to a doctor or a sports dietitian.",
    ],
    s: [
      ["Diet, body composition and iron in climbers, Frontiers in Nutrition 2020", "https://www.frontiersin.org/journals/nutrition/articles/10.3389/fnut.2020.00122/full"],
      ["Overuse injuries in climbers: systematic review, Frontiers in Sports 2023", "https://doi.org/10.3389/fspor.2023.1269870"],
      ["Physiological responses to climbing in young climbers, Br J Sports Med 2007", "https://pubmed.ncbi.nlm.nih.gov/18037632/"],
    ],
    v: [
      ["Dieting and Weight Management: RED-S In Climbing, Lattice Training", "https://www.youtube.com/watch?v=XpkWNOSrLyo"],
    ],
  },
  {
    id: "sleep", cat: "Body and recovery", level: "all",
    t: "Sleep",
    k: "sleep rest recovery tired night hours",
    b: [
      "A night without sleep lowers performance. The effect of a few short nights is less clear.",
      "In the general population, regularly sleeping under seven hours goes with more colds and other airway infections.",
      "There is no single right number. Expert advice is to go by how much sleep you feel you need.",
      "After a bad night, make the session easier or shorter.",
      "If poor sleep goes on for weeks, talk to a doctor.",
    ],
    s: [
      ["Sleep and the athlete: expert consensus, Br J Sports Med 2021", "https://pubmed.ncbi.nlm.nih.gov/33144349/"],
    ],
    v: [],
  },
  {
    id: "young-climbers", cat: "Body and recovery", level: "all",
    t: "Climbers under 18",
    k: "teen teenager kid child youth junior growth plate age parent coach",
    b: [
      "Growing fingers have growth plates that can be damaged by hard, repeated crimping. Nearly half of the injuries in one study of injured teenagers were of this type.",
      "The same study points to less crimping, tracking load, enough recovery and good teaching.",
      "No campusing with feet off, and no dynamic campusing, under 18.",
      "No hangboard work, small-edge crimping or explosive moves in this app’s plans until 18. A 2007 review also advises against intensive finger strength training under 16.",
      "Put the time into movement, coordination and flexibility. That pays off more at this age.",
      "Finger joint pain in a growing climber needs a doctor, not a few days of waiting. Tell a parent or coach.",
    ],
    s: [
      ["Climbing injuries in adolescents, BMJ Open Sport Exerc Med 2025", "https://doi.org/10.1136/bmjsem-2024-002212"],
      ["Campus boards: guidance on use, British Mountaineering Council", "https://www.thebmc.co.uk/campus-boards-guidance-on-use"],
      ["Physiological responses to climbing in young climbers, Br J Sports Med 2007", "https://pubmed.ncbi.nlm.nih.gov/18037632/"],
    ],
    v: [],
  },
];

/* ---------- Which topics go with a planned session ---------- */
const DRILL_TOPIC = { 'Silent feet': 'silent-feet', 'Straight arms': 'straight-arms', 'Hover hands': 'balance', 'Flag everything': 'flagging', 'Hips in, hips out': 'backstep', 'One-look climbing': 'route-reading', 'Slow then fast': 'balance', 'Perfect repeats': 'silent-feet' };
const KIND_TOPICS = {
  limit: ['rest-between', 'new-grade', 'board'], power: ['deadpoint', 'dyno', 'rest-between'], fingers: ['fingers', 'crimps', 'finger-pain'], easyfingers: ['grip-economy', 'finger-pain'],
  project: ['send-day', 'rest-between'], pe: ['pump', 'resting-on-route'], test: ['warm-up', 'plateau'], volume: ['grip-economy', 'route-reading'], endurance: ['pump', 'grip-economy'],
  technique: ['foot-swaps', 'straight-arms'], strength: ['elbows-shoulders'], recovery: ['sleep', 'skin', 'food'],
};
// Topics that teach a load. They are left out when the plan leaves that load out.
const TOPIC_LOADS = { dyno: ['dynamic'], deadpoint: ['dynamic'], board: ['crimp', 'dynamic', 'maxgrip'], fingers: ['hang', 'crimp'], crimps: ['crimp'], backstep: ['knee'], 'new-grade': ['maxgrip'] };
export function topicsFor(item, { omit = [], sport = false, drill = '' } = {}) {
  const ids = [DRILL_TOPIC[drill], item.ease && 'time-off', item.deload && 'deload', ...(item.kind === 'project' ? [sport ? 'falling-lead' : 'falling-bouldering'] : []), ...KIND_TOPICS[item.kind] || []];
  return [...new Set(ids)].map(id => TOPICS.find(t => t.id === id)).filter(t => t && !(TOPIC_LOADS[t.id] || []).some(x => omit.includes(x))).slice(0, 3);
}
