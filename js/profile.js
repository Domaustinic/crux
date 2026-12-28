// What a climber's age, build and experience may change in a plan.
// Every rule and its limits are recorded in docs/evidence/profile.md.
import { isDate } from './dates.js';

const pm = id => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
const S = {
  bmcCampus: ['BMC and UIAA: campus board guidance', 'https://services.thebmc.co.uk/modules/article.aspx?id=4210'],
  bmcGrowth: ['BMC: growth plate injuries guide', 'https://www.thebmc.co.uk/media/files/240221_Growth%20Plate%20Injuries%20Info%20sheet_v1_0.pdf'],
  uiaa: ['UIAA Medical Commission: sport climbing', 'https://theuiaa.org/documents/safety/UIAA_Medical_SportClimbing.pdf'],
  registry: ['Finger injuries in 488 climbers, 2026', pm(43080250)],
  youthInjury: ['Injuries in adolescent climbers, 2025', pm(39995613)],
  scoping: ['Growth plate injuries in climbers: review, 2026', pm(41424400)],
  nsca: ['NSCA: youth resistance training', 'https://www.nsca.com/globalassets/about/position-statements/position_stand_youth_resistance_training---2009.pdf'],
  aap: ['American Academy of Pediatrics: strength training', 'https://www.healthychildren.org/English/healthy-living/sports/Pages/strength-training.aspx'],
  nata: ['NATA: youth sport specialization', 'https://www.nata.org/sites/default/files/youth_sports_specialization_recommendations.pdf'],
  older: ['Injuries in climbers aged 35 and over, 2019', pm(31668938)],
  damage: ['Age and muscle damage: meta-analysis, 2025', pm(40174882)],
  masters: ['Recovery in young and master athletes, 2021', pm(34566669)],
  mastersEndurance: ['Masters endurance athletes: review, 2016', pm(26402439)],
  over65: ['Recovery in adults over 65: scoping review, 2023', pm(37395837)],
  tendon: ['Aging, loading and leg tendons: review, 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5835978/'],
  overuse: ['Overuse injury risk in climbers: review, 2023', pm(38162697)],
  board: ['Fingerboard training and finger injury, 2023', pm(37550103)],
  determinants: ['What decides climbing performance: review, 2024', pm(39216626)],
  ability: ['Strength, build and climbing ability, 2016', pm(26453999)],
  build: ['Diet, build and climbing performance, 2027', pm(43019555)],
  reds: ['IOC consensus on energy deficiency (REDs), 2023', pm(37752011)],
  periods: ['Missed periods in elite climbers, 2022', pm(36032265)],
  sexStrength: ['Sex and strength training: meta-analysis, 2020', pm(32218059)],
  cycle: ['Menstrual cycle and strength training: review of reviews, 2023', pm(37033884)],
  sexClimb: ['Sex differences in high-level climbing: review, 2025', pm(41586007)],
  pregnancy: ['Exercise in pregnancy, NHS', 'https://www.nhs.uk/pregnancy/keeping-well/exercise/'],
  climbReds: ['REDs in rock climbers: review, 2025', pm(40875976)],
};

const TEEN = 12, ADULT = 18, OLDER = 35;
const num = v => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);

export function ageFrom(birth, now) {
  if (!isDate(birth) || !isDate(now) || birth > now) return null;
  const age = +now.slice(0, 4) - +birth.slice(0, 4) - (now.slice(5) < birth.slice(5) ? 1 : 0);
  return age > 120 ? null : age; // a typo in the year, not a real age
}

export function profileRules(profile, years, now) {
  const p = profile || {}, age = ageFrom(p.birth, now), notes = [];
  // Someone who only confirmed they are 18 or over gets the adult plan. A date of birth always wins.
  const group = age === null ? (p.adult === true ? 'adult' : null) : age < TEEN ? 'child' : age < ADULT ? 'teen' : age < OLDER ? 'adult' : 'older';
  const minor = group === 'child' || group === 'teen';
  const note = (id, use, title, text, ...s) => notes.push({ id, title, text, use, s });
  let climbed = num(years);
  if (climbed !== null && age !== null && climbed > age) climbed = null;

  if (group === null) note('age-missing', 'coach', 'Add your birth date', 'Climbers under 18 get a different plan because their finger bones are still growing. Until you add a valid birth date, this plan leaves out hangboard work, small-edge crimping, explosive moves and added weights.', S.bmcCampus, S.uiaa);

  if (minor) {
    note('growth-plates', 'plan', 'Your fingers are still growing', 'This plan leaves out hangboard work, small-edge crimping and explosive or campus-style moves until you are 18. Growing bone is weakest at the growth plate, and climbing can injure it in the fingers. The BMC and UIAA advise against dynamic or feet-off campusing under 18. Climbing doctors also advise waiting to train with added weight until the growth plates close. The app cannot see your growth plates, so it leaves out all hangs, which is more cautious than the sources. This is caution, not proof: one study of injured young climbers found no clear link with campus boards, added weight or training hours.', S.bmcCampus, S.bmcGrowth, S.registry, S.youthInjury);
    note('youth-week', 'plan', 'Up to three hard days a week', 'Your plan has no more than three hard sessions a week, with at least one full day between them. This borrows from youth strength training guidance, which suggests two or three sessions a week on nonconsecutive days. No study has tested a limit for hard climbing at your age.', S.nsca);
    note('youth-pain', 'coach', 'Finger pain means stop', 'Do not climb through finger pain. Tell a parent or your coach, and see a doctor. Pain, swelling or stiffness at the middle joint of a finger can be a growth plate injury, and it can do lasting damage if it is ignored. An early X-ray can miss it, so ask about an MRI if the pain continues.', S.bmcGrowth, S.scoping);
    note('youth-hours', 'coach', 'Count all your sport', `Athletic trainers suggest no more hours of organized sport a week than your age${age ? `, so ${age} for you` : ''}, and at least two days off each week. Count school teams and other sports too. They also suggest trying several sports for as long as you can. These are general youth sport limits, not climbing research.`, S.nata);
    note('youth-strength', 'coach', 'Strength work needs supervision', group === 'child'
      ? 'General strength training is relatively safe for children when it is well designed and a qualified adult supervises. Learn each movement without weight first, and do not test your maximum. Have a parent or coach with you for these sessions.'
      : 'General strength training is relatively safe for teenagers when it is well designed and a qualified adult supervises. Learn each movement without weight first, and do not test your maximum. Go through this plan with a parent or coach.', S.nsca, S.aap);
    note('growth-spurt', 'coach', 'Ease off when you grow fast', 'Fingers are most at risk during a growth spurt. The UIAA advises lowering training intensity then, and tracking height and weight on a growth chart about every three months. Outgrowing shoes or clothes is another sign. A parent or doctor can help with the chart. Your weight should rise as you grow.', S.uiaa, S.bmcGrowth);
  }

  if (group === 'older') {
    note('age-older', 'coach', 'Your age does not change this plan', 'We looked for evidence that climbers over 35 need more rest days or fewer hard sessions, and did not find a number we could use. A review of 36 studies found older adults had no more muscle damage after exercise than younger adults. A small study of trained lifters found similar recovery at about 52 and 22. Some research on endurance athletes suggests slower recovery, so go by how you feel. Leg tendon studies suggest that older tendons still adapt to training. Finger tendons have not been compared this way.', S.damage, S.masters, S.mastersEndurance, S.tendon);
    note('older-overuse', 'coach', 'Watch for slow-building aches', 'In a clinic study of injured climbers aged 35 and over, about two thirds of injuries came from overuse, and shoulder impingement was the leading wear-related problem. Studies disagree on whether age itself raises overuse risk. In one trial of climbers, strength exercises three or four times a week for a year reduced shoulder and elbow injuries. Your plan may have less than that, or none, so treat it as an option and not a promise.', S.older, S.overuse);
    if (age >= 65) note('age-65', 'coach', 'Research over 65 is thin', 'Studies of recovery from strength training after 65 disagree too much to support clear advice. Let your own recovery decide when you train hard again.', S.over65);
  }

  if (climbed !== null && climbed < 2 && !minor) note('new-climber', 'plan', 'Light finger work for now', 'You have climbed for less than two years, so your plan uses easy finger loading instead of heavy hangs and leaves out power sessions. The UIAA says tendons may take at least two years to adapt to training, far longer than muscle. It gives no study for that figure, so treat it as cautious expert advice.', S.uiaa);
  else if (climbed !== null && climbed < 5 && !minor) note('board-caution', 'coach', 'Build hangboard load slowly', 'In a survey, men who had climbed for less than six years but already climbed hard reported more finger trouble if they used a fingerboard regularly. Longer-term climbers who used one reported less. A survey cannot show cause, but it is a reason to add load slowly.', S.board);

  const woman = p.sex === 'female', man = p.sex === 'male';
  if (num(p.weightKg) || woman || man) {
    const signs = woman ? 'Missed periods are a warning sign at any weight. In a survey of 114 elite female climbers, about one in six had missed periods in the past year, and their average body mass index was still in the normal range. Missed periods, an eating problem or worry about food are reasons to see a doctor or a sports dietitian.'
      : man ? 'This affects men as well as women, and there is no missed period to give it away. An eating problem or worry about food is a reason to see a doctor or a sports dietitian.'
        : 'Missed periods, an eating problem or worry about food are reasons to see a doctor or a sports dietitian.';
    note('fuel', 'coach', 'Eat enough to train', `${num(p.weightKg) ? 'Your weight does not change this plan, and this app will never suggest losing any. ' : ''}Eating too little for your training can harm your health and your climbing, and it does not always show in your weight. ${signs}${minor ? ' Tell a parent or another adult you trust as well.' : ''}`, S.reds, S.climbReds, ...(man ? [] : [S.periods]));
  }
  if (woman) {
    note('cycle', 'coach', 'Your cycle does not change this plan', 'A 2023 review of reviews found the evidence too mixed to say that cycle phase changes strength or training results. If you feel worse on some days, make that session lighter or move it.', S.cycle);
    if (!minor) note('pregnancy', 'coach', 'If you are pregnant or gave birth recently', 'This plan is not made for you. Talk to your doctor or midwife before you climb or train. The NHS advises against activities with a risk of falling during pregnancy.', S.pregnancy);
  }

  return {
    age, group,
    omit: minor ? ['hang', 'crimp', 'dynamic'] : [],
    hardPerWeek: minor ? 3 : null,
    hardGapDays: minor ? 1 : null,
    notes,
  };
}

export const PROFILE_FACTS = [
  { field: 'Age', used: true, text: 'Under 18, the plan leaves out hangs, small-edge crimping and explosive moves, and limits hard days, because finger bones are still growing. From 18 up, age changes nothing. We found no sound evidence for a set number of extra rest days in older climbers.', s: [S.bmcCampus, S.uiaa, S.nsca, S.damage, S.masters] },
  { field: 'Years climbing', used: true, text: 'With less than two years of climbing, the plan uses lighter finger work and no power sessions, because tendons adapt more slowly than muscle. That cutoff is expert opinion. A survey also links regular fingerboarding to more finger trouble in men who reached hard grades in under six years.', s: [S.uiaa, S.board] },
  { field: 'Sex', used: false, text: 'Sex never changes your sessions. It only adds health advice. A meta-analysis found that men and women gained similar muscle and leg strength from the same training, and women gained relatively more upper-body strength. A 2025 review found that performance depends on somewhat different factors in men and women who climb at a high level, but that training research is too limited to recommend separate programs. Most climbing studies are of men.', s: [S.sexStrength, S.sexClimb, S.cycle] },
  { field: 'Height', used: false, text: 'Studies conflict on whether body size matters for climbing, and it appears to count less than strength and endurance. We found nothing that shows taller or shorter climbers should train differently. For anyone still growing, fast height gain is a sign to ease off.', s: [S.determinants, S.ability, S.uiaa] },
  { field: 'Weight', used: false, text: 'Weight never changes the plan, and the app never judges it or suggests losing any. A review found no link between body weight and overuse injury in climbers. Eating too little is a health risk in this sport, although one recent study found its climbers ate enough. The coach talks about eating enough instead.', s: [S.overuse, S.build, S.reds, S.climbReds] },
  { field: 'Ape index', used: false, text: 'Evidence is mixed. A study published online in November 2026 found a similar ape index in intermediate and elite climbers, and a 2016 study found that build explained under 4 percent of climbing ability while trainable qualities explained 46 percent. You cannot train arm span, and no study we found shows it should change your sessions.', s: [S.build, S.ability, S.determinants] },
];
