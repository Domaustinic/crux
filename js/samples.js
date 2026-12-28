// Made-up climbers to look around with. Each has its own log and plan, so you can see how a plan changes with the person.
import { gradesFor } from './grades.js';
import { addDays, addMonths } from './dates.js';
import { generatePlan, logTypeOf } from './plan.js';
import { uid } from './store.js';

// top: the hardest grade in each log. mix: the kinds of session, taking turns.
export const SAMPLES = [
  { id: 'boulder', icon: 'peak', name: 'V6 boulderer', sub: 'V7 in 3 months, 4 days a week', top: { boulder: 'V6', sport: '5.11a' }, mix: ['boulder', 'boulder', 'boulder', 'sport', 'boulder'],
    input: { type: 'boulder', current: 'V6', goal: 'V7', days: [1, 3, 5, 6], years: 4, hangboard: true, weights: true }, months: 3 },
  { id: 'new', icon: 'shoe', name: 'New climber', sub: 'V3 in 4 months, 2 days a week', top: { boulder: 'V1' }, mix: ['boulder'], count: 9, seed: 11,
    input: { type: 'boulder', current: 'V1', goal: 'V3', days: [2, 6], minutes: 60, years: 0, weakness: 'technique' }, months: 4 },
  { id: 'sport', icon: 'rope', name: 'Sport climber', sub: '5.12a in 5 months, works on endurance', top: { sport: '5.11c', boulder: 'V4' }, mix: ['sport', 'sport', 'boulder'], seed: 23,
    input: { type: 'sport', current: '5.11c', goal: '5.12a', days: [2, 4, 6], years: 5, weakness: 'endurance', hangboard: true }, months: 5 },
  { id: 'hybrid', icon: 'compare', name: 'Boulders and ropes', sub: 'V10 first, then 5.13a, 5 days a week', top: { boulder: 'V8', sport: '5.12c' }, mix: ['boulder', 'sport'], count: 40, every: 4, seed: 31,
    input: { type: 'hybrid', current: 'V8', goal: 'V10', current2: '5.12c', goal2: '5.13a', rope: 'sport', days: [1, 2, 4, 5, 6], minutes: 120, years: 8, weakness: 'fingers', hangboard: true, weights: true }, months: 7, first: 4 },
  { id: 'trad', icon: 'cam', name: 'Trad climber', sub: '5.10b in 6 months, 3 days a week', top: { trad: '5.9', sport: '5.10a' }, mix: ['trad', 'sport', 'trad'], seed: 47,
    input: { type: 'trad', current: '5.9', goal: '5.10b', days: [3, 6, 0], years: 3, weakness: 'head' }, months: 6 },
  { id: 'halfway', icon: 'bars', name: 'Halfway through', sub: 'V6 plan, 8 weeks done, some missed', top: { boulder: 'V5' }, mix: ['boulder'], count: 14, seed: 59, ago: 56,
    input: { type: 'boulder', current: 'V5', goal: 'V6', days: [1, 3, 6], years: 3, weakness: 'power', hangboard: true, weights: true }, months: 2 },
  { id: 'elbow', icon: 'user', name: 'Sore elbow', sub: 'V5 plan that leaves things out', top: { boulder: 'V4' }, mix: ['boulder'], seed: 61,
    input: { type: 'boulder', current: 'V4', goal: 'V5', days: [2, 4, 6], years: 3, hangboard: true, weights: true, injuries: ['medial-elbow'] }, months: 4 },
  { id: 'hold', icon: 'pause', name: 'Finger injury', sub: 'Plan on hold until a clinician says go', top: { boulder: 'V6' }, mix: ['boulder'], seed: 73,
    input: { type: 'boulder', current: 'V6', goal: 'V7', days: [1, 3, 5], years: 6, hangboard: true, injuries: ['finger-pulley'] }, months: 5 },
];
const NAMES = { boulder: ['Slab with the volume', 'Blue compression', 'Cave roof', 'Crimp ladder', 'Corner dyno', 'Arete'], rope: ['Long arete', 'Red overhang', 'Left corner', 'The headwall', 'Grey slab', 'Second roof'] };

const random = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function session(x, type, date, age, rnd) {
  const grades = gradesFor(type), top = Math.max(1, grades.indexOf(x.top[type]) - Math.floor(age / 9)), names = NAMES[type === 'boulder' ? 'boulder' : 'rope'], rope = type !== 'boulder', climbs = [];
  for (let k = 0, n = 5 + Math.floor(rnd() * 4); k < n; k++) {
    const drop = k === n - 1 ? 0 : Math.min(top, Math.floor(rnd() * 4) + 1);
    const status = drop >= 3 ? (rnd() < .75 ? 'flash' : 'redpoint') : drop === 0 ? (rnd() < .5 ? 'redpoint' : 'project') : rnd() < .3 ? 'flash' : 'redpoint';
    climbs.push({ id: uid(), grade: grades[top - drop], status, attempts: status === 'flash' ? 1 : 2 + Math.floor(rnd() * 5), ...(rope && { pitches: 1 }), name: drop === 0 || rnd() < .3 ? names[Math.floor(rnd() * names.length)] : '', notes: '', photos: [], videos: [], at: null });
  }
  return { id: uid(), date, type, location: rnd() < .75 ? 'Main gym' : 'Board room', notes: '', startedAt: null, endedAt: 1, rpe: 5 + Math.floor(rnd() * 4), planItemId: null, demo: true, climbs };
}

// The log and the plan of one sample climber. limits adds what the profile and injuries rule out.
export function sample(id, now, base, limits) {
  const x = SAMPLES.find(s => s.id === id) || SAMPLES[0], rnd = random(x.seed || 7), count = x.count || 26, start = addDays(now, -(x.ago || 0));
  const input = limits({ ...base, ...x.input, start, target: addMonths(now, x.months), ...(x.first && { early: { type: 'boulder', date: addMonths(now, x.first) } }) });
  const plan = { ...generatePlan(input, `demo-${x.id}`), demo: true };
  const sessions = Array.from({ length: count }, (_, i) => session(x, x.mix[i % x.mix.length], addDays(start, -(count - i) * (x.every || 6) + (x.every || 6) - 1), count - 1 - i, rnd));
  // A plan that is under way: most sessions done and logged, and every fifth one missed.
  plan.items.filter(i => i.date < now).forEach((i, k) => {
    if (k % 5 === 3) { i.status = 'missed'; return; }
    const s = { ...session(x, logTypeOf(i, input), i.date, 0, rnd), planItemId: i.id };
    sessions.push(s); Object.assign(i, { status: 'done', sessionId: s.id, rpe: s.rpe });
  });
  return { sessions, plan };
}
