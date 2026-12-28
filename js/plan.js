import { gradeIndex, gradeAt, gradesFor, boulderLevel, BOULDER } from './grades.js';
import { addDays, diffDays, weekday } from './dates.js';
import { buildWarmup, COOLDOWN } from './warmup.js';

export const PHASES = {
  base: { name: 'Base', why: 'Easier climbing and movement practice before harder work begins.' },
  strength: { name: 'Strength', why: 'Raise your maximum: hard moves, hard holds, long rests.' },
  power: { name: 'Power', why: 'Explosive moves, few tries, full rest.' },
  pe: { name: 'Power endurance', why: 'Extend how long you can climb close to your limit.' },
  perform: { name: 'Performance', why: 'Less training, more time on your project.' },
  taper: { name: 'Send week', why: 'Less climbing, same intensity, so you arrive fresh. In other sports, cutting volume by about half before an event helps. It has not been tested in climbers.' },
};
export const HARD = new Set(['limit', 'fingers', 'power', 'project', 'pe', 'test']);
export const KINDS = {
  limit: 'Limit bouldering', fingers: 'Finger strength', power: 'Power', project: 'Projecting', pe: 'Power endurance',
  test: 'Benchmark test', volume: 'Volume', endurance: 'Endurance', technique: 'Technique', strength: 'Strength and core',
  easyfingers: 'Easy finger loading', recovery: 'Recovery and mobility', hold: 'On hold',
};

const TEMPLATE = {
  boulder: {
    base: ['volume', 'fingers', 'technique', 'strength', 'endurance', 'recovery'],
    strength: ['limit', 'fingers', 'volume', 'strength', 'technique', 'recovery'],
    power: ['power', 'limit', 'volume', 'technique', 'strength', 'recovery'],
    perform: ['project', 'limit', 'technique', 'strength', 'volume', 'recovery'],
  },
  sport: {
    base: ['endurance', 'volume', 'fingers', 'technique', 'strength', 'recovery'],
    strength: ['limit', 'fingers', 'volume', 'endurance', 'strength', 'recovery'],
    power: ['power', 'volume', 'limit', 'endurance', 'strength', 'recovery'],
    pe: ['pe', 'volume', 'limit', 'endurance', 'strength', 'recovery'],
    perform: ['project', 'pe', 'technique', 'volume', 'strength', 'recovery'],
  },
  // Two goals share one week, so the total number of hard days stays the same as for one.
  hybrid: {
    base: ['volume', 'endurance', 'fingers', 'technique', 'strength', 'recovery'],
    strength: ['limit', 'endurance', 'fingers', 'volume', 'strength', 'recovery'],
    power: ['power', 'endurance', 'limit', 'volume', 'strength', 'recovery'],
    pe: ['pe', 'limit', 'volume', 'endurance', 'strength', 'recovery'],
    perform: ['project', 'project', 'technique', 'volume', 'strength', 'recovery'],
  },
};

// A trad plan is a sport plan: everything that picks sessions or text sees 'sport'.
// `input.type` itself stays 'trad'.
const asSport = type => (type === 'trad' ? 'sport' : type);

/* ---------- Hybrid plans: a bouldering goal and a rope goal ---------- */
// `goal` and `current` are the boulder grades, `goal2` and `current2` the rope grades.
// `rope` ('sport', 'trad' or 'both') only changes words; inside the plan the rope goal is 'sport'.
// `target` is where the plan ends. If one goal comes first, `early` holds its type and date.
const dateOf = (inp, type) => (inp.early?.type === type ? inp.early.date : inp.target);
export const goalsOf = inp => (inp.type === 'hybrid' ? [{ ...inp, type: 'boulder', target: dateOf(inp, 'boulder') }, { ...inp, type: 'sport', goal: inp.goal2, current: inp.current2, target: dateOf(inp, 'sport'), ofHybrid: true }] : [inp]);
// The form has one date per goal: `target` for bouldering and `target2` for sport.
export function joinDates({ target2, early, ...n }) {
  if (n.type !== 'hybrid' || !target2 || target2 === n.target) return n;
  const sport = target2 < n.target;
  return { ...n, target: sport ? n.target : target2, early: { type: sport ? 'sport' : 'boulder', date: sport ? target2 : n.target } };
}
export const goalText = inp => goalsOf(inp).map(g => g.goal).join(' and ');
export function discOf(item, inp) {
  if (inp.type !== 'hybrid') return asSport(inp.type);
  if (['limit', 'power', 'fingers', 'easyfingers'].includes(item.kind)) return 'boulder';
  if (['pe', 'endurance'].includes(item.kind)) return 'sport';
  if (['project', 'test'].includes(item.kind) && omits(inp).has('fall')) return 'sport';
  return item.disc === 'sport' ? 'sport' : 'boulder';
}
// Which rope climbing a plan, or one of its goalsOf() entries, is about.
const ropeOf = inp => (inp.type === 'trad' ? 'trad' : (inp.type === 'hybrid' || inp.ofHybrid) && inp.rope) || 'sport';
export const ropeName = inp => ({ sport: 'Sport', trad: 'Trad', both: 'Sport/trad' })[ropeOf(inp)];
export const discLabel = (item, inp) => (inp.type === 'hybrid' && NEEDS[item.kind]?.includes('climb') ? (discOf(item, inp) === 'boulder' ? 'Bouldering' : ropeName(inp)) : '');
// The session type to log for a planned item, and the logged types that count toward a goal.
export function logTypeOf(item, inp) {
  if (['limit', 'power', 'fingers', 'easyfingers'].includes(item.kind) || discOf(item, inp) === 'boulder') return 'boulder';
  return ropeOf(inp) === 'trad' ? 'trad' : 'sport';
}
export const logTypesOf = (inp, goalType) => (goalType === 'boulder' ? ['boulder'] : ropeOf(inp) === 'both' ? ['sport', 'trad'] : [ropeOf(inp)]);
// One session of a hybrid plan, seen as a plain bouldering or sport plan.
const viewOf = (inp, item) => (inp.type === 'hybrid' ? { ...goalsOf(inp)[discOf(item, inp) === 'sport' ? 1 : 0], novice: isNovice(inp), vNow: gradeIndex('boulder', inp.current) } : { ...inp, type: asSport(inp.type) });
// Sessions that suit either discipline take turns.
function takeTurns(items, inp) {
  if (inp.type !== 'hybrid') return;
  const n = {}, e = inp.early, second = e?.type === 'sport' ? 'boulder' : 'sport';
  for (const i of items) if (['volume', 'technique', 'project', 'test'].includes(i.kind)) i.disc = e && i.date > e.date ? second : e && i.phase === 'taper' ? e.type : (n[i.kind] = (n[i.kind] || 0) + 1) % 2 ? 'boulder' : 'sport';
}

/* ---------- Is the goal realistic? ---------- */
export function assess({ type, current, goal, start, target }) {
  const c = gradeIndex(type, current), g = gradeIndex(type, goal);
  const months = Math.max(0, diffDays(start, target)) / 30.44;
  const gap = g - c, next = gradeAt(type, c + 1);
  if (gap <= 0) return { level: 'hold', months, milestone: goal, text: `You have already climbed ${goal} or harder. This plan aims to help you repeat it.` };
  if (gap === 1) return { level: 'next', months, milestone: goal, text: `${goal} is the next step up from your hardest send. There is no good research on how long a step takes, so treat your date as a target, not a prediction.` };
  return { level: 'far', months, milestone: next, text: `${goal} is ${gap} steps above your hardest send. There is no good research on how long that takes. Work toward ${next} first and update the plan when you send it. Do not add sessions to catch up with a date.` };
}

/* ---------- Schedule ---------- */
function allocate(n, weights) {
  const total = weights.reduce((a, [, w]) => a + w, 0);
  const rows = weights.map(([key, w]) => ({ key, exact: (w / total) * n, n: Math.max(1, Math.floor((w / total) * n)) }));
  let left = n - rows.reduce((a, r) => a + r.n, 0);
  while (left > 0) { rows.sort((a, b) => (b.exact - b.n) - (a.exact - a.n))[0].n++; left--; }
  while (left < 0) { rows.sort((a, b) => b.n - a.n)[0].n--; left++; }
  return weights.map(([key]) => rows.find(r => r.key === key));
}
export function phaseWeeks(type, weeks) {
  const body = weeks - 1, out = []; // the final week is always the taper
  const cycles = Math.max(1, Math.ceil(weeks / 28));
  for (let c = 0; c < cycles; c++) {
    const n = Math.floor(body / cycles) + (c < body % cycles ? 1 : 0);
    let mix = type === 'hybrid' ? [['base', 26], ['strength', 28], ['power', 18], ['pe', 10], ['perform', 18]] : type === 'sport'
      ? [['base', 25], ['strength', 25], ['power', 15], ['pe', 20], ['perform', 15]]
      : [['base', 28], ['strength', 32], ['power', 20], ['perform', 20]];
    if (n < 4) mix = [['perform', 1]];
    else if (n < 8) mix = mix.filter(([k]) => k !== 'base' && (type === 'boulder' || k !== 'power'));
    if (n > 0) for (const r of allocate(n, mix)) for (let i = 0; i < r.n; i++) out.push(r.key);
  }
  return [...out, 'taper'];
}

// The phase of every week. With two goal dates the plan has two parts: both goals up to
// the first date, ending in a send week, then the second goal alone.
export function shape(inp, weeks) {
  const e = inp.type === 'hybrid' && inp.early;
  const type = asSport(inp.type);
  if (!e) return { byWeek: phaseWeeks(type, weeks), split: -1, typeAt: () => type };
  const from = weekStart(inp, weeks, 0), split = Math.floor(diffDays(from, e.date) / 7), day = diffDays(from, e.date) % 7;
  const second = e.type === 'sport' ? 'boulder' : 'sport', first = phaseWeeks('hybrid', split + 1);
  // The date falls so early in its week that there is little room to rest before it: start a week sooner.
  const short = day < 2 || !Array.from({ length: day + 1 }, (_, i) => addDays(from, split * 7 + i)).some(d => inp.days.includes(weekday(d)));
  if (short && split > 0) first[split - 1] = 'taper';
  return { byWeek: [...first, ...phaseWeeks(second, weeks - split - 1)], split, short, typeAt: w => (w > split ? second : 'hybrid') };
}
const firstTaper = (n, short) => (short ? ['project', 'technique', 'recovery'] : n === 2 ? ['technique', 'project'] : n < 2 ? ['project'] : ['technique', 'project', 'recovery']).slice(0, n);

/* ---------- Loads: what an injury or a growing body takes out ---------- */
export const LOADS = {
  climb: 'all climbing', maxgrip: 'climbing near your limit', crimp: 'small crimps', pocket: 'one and two finger pockets', hang: 'hangboard and bar hangs',
  pull: 'pull-ups and rows', press: 'press-ups and dips', overhead: 'loaded overhead work', dynamic: 'jumps, campus moves and dynos', fall: 'jumping or falling off',
  heelhook: 'heel and toe hooks', knee: 'deep knee bends, drop knees and high steps', legs: 'squats and deadlifts', spine: 'loaded back bending and hard core work', pump: 'long pumpy climbing', wrist: 'weight through a bent wrist',
};
// The loads a session cannot do without, and what to do instead, best option first.
export const NEEDS = {
  limit: ['climb', 'maxgrip'], power: ['climb', 'maxgrip', 'dynamic'], project: ['climb', 'maxgrip'], pe: ['climb', 'pump'],
  test: ['climb', 'maxgrip'], fingers: ['hang', 'crimp', 'maxgrip'], easyfingers: ['hang'], volume: ['climb'], endurance: ['climb', 'pump'], technique: ['climb'],
};
const INSTEAD = {
  limit: ['volume', 'strength'], power: ['volume', 'strength'], project: ['volume', 'strength'], pe: ['endurance', 'volume', 'strength'], test: ['technique', 'strength'],
  fingers: ['easyfingers', 'technique', 'strength'], easyfingers: ['technique', 'strength'], volume: ['strength'], endurance: ['volume', 'strength'], technique: ['strength'], strength: [],
};
const isNovice = inp => inp.novice ?? (inp.years < 2 || Math.max(...goalsOf(inp).map(g => boulderLevel(g.type, gradeIndex(g.type, g.current)))) < 4);
const omits = inp => new Set(inp.load?.omit || []);
const fits = (kind, out, inp) => (kind === 'strength'
  ? [['pull', 'hang'], ['press', 'wrist'], ['legs', 'knee'], ['spine']].filter(l => !l.some(t => out.has(t))).length >= 2
  : ![...NEEDS[kind] || [], ...(kind !== 'fingers' && HARD.has(kind) && (inp.type === 'boulder' || (inp.type === 'hybrid' && ['limit', 'power'].includes(kind))) ? ['fall'] : [])].some(t => out.has(t)));
export const swapFor = (kind, inp) => {
  if (inp.load?.hold) return 'hold';
  if (kind === 'recovery' || kind === 'hold') return 'recovery';
  const novice = isNovice(inp), out = omits(inp);
  if (novice) kind = { fingers: 'easyfingers', power: 'volume' }[kind] || kind;
  return fits(kind, out, inp) ? kind : INSTEAD[kind].find(k => fits(k, out, inp)) || 'recovery';
};
function kindsFor(phase, deload, inp, n, type = inp.type) {
  let list;
  if (phase === 'taper' && type === 'hybrid') list = [['project'], ['project', 'project'], ['project', 'technique', 'project']][Math.min(3, Math.max(1, n)) - 1];
  else if (phase === 'taper') list = ['technique', 'project', 'recovery'].slice(0, Math.max(1, n));
  else if (deload) list = ['test', 'technique', 'recovery', 'recovery'].slice(0, Math.max(1, n - 1));
  else {
    list = [...TEMPLATE[type][phase]];
    const want = { fingers: 'fingers', power: 'power', endurance: inp.type === 'boulder' ? 'pe' : 'endurance', technique: 'technique', head: 'technique', body: 'strength' }[inp.weakness === 'custom' ? inp.weakFocus : inp.weakness];
    const slot = Math.min(2, n - 1);
    if (want && !list.slice(0, n).includes(want)) { list = list.filter(k => k !== want); list.splice(slot, 0, want); }
    list = list.slice(0, n);
  }
  return list.map(k => swapFor(k, inp));
}
// Arrange the week so hard days are never back to back, wrapping into the next week.
const memo = new Map();
function arrange(kinds, days) {
  const key = kinds.join() + '|' + days.join();
  if (memo.has(key)) return memo.get(key);
  let best = null, bestScore = Infinity;
  const go = (left, out) => {
    if (!left.length) {
      let s = 0;
      for (let i = 0; i < out.length; i++) {
        const gap = i + 1 < days.length ? days[i + 1] - days[i] : days[0] + 7 - days[i];
        if (out[i] === out[(i + 1) % out.length] && out.length > 1) s += 3;
        if (gap === 1 && HARD.has(out[i]) && HARD.has(out[(i + 1) % out.length])) s += 100;
        s += i * (kinds.length - kinds.indexOf(out[i])) * 0.01; // most important session first
      }
      if (s < bestScore) { bestScore = s; best = out; }
      return;
    }
    left.forEach((k, i) => go([...left.slice(0, i), ...left.slice(i + 1)], [...out, k]));
  };
  go(kinds, []);
  memo.set(key, best);
  return best;
}

const weekInfo = (byWeek, t) => {
  const n = byWeek.length, light = x => x % 4 === 3 && x < n - 2 && byWeek[x] !== 'taper' && byWeek[x + 1] !== 'taper';
  let step = 0;
  for (let i = t - 1; i >= 0 && byWeek[i] === byWeek[t]; i--) if (!light(i)) step++;
  return { phase: byWeek[t], deload: light(t), step, p: n > 1 ? t / (n - 1) : 1 };
};
const weekStart = (inp, weeks, w) => addDays(inp.target, -6 - 7 * (weeks - 1 - w));
// Keep hard days apart, and under the weekly cap if there is one. Ease the later
// session, or the earlier one if the later is the climber's own.
function separate(items, inp, from = '') {
  const free = x => x.status === 'planned' && !x.custom && x.date >= from, ease = x => { x.kind = swapFor('technique', inp); };
  const active = items.filter(i => i.status === 'planned' || i.status === 'done'), gap = Math.max(1, inp.load?.gap || 1), cap = inp.load?.cap;
  if (cap) {
    const weeks = {};
    for (const i of active) if (HARD.has(i.kind)) (weeks[i.week] ??= []).push(i);
    for (const l of Object.values(weeks)) for (let n = l.length - cap, k = l.length - 1; n > 0 && k >= 0; k--) if (free(l[k])) { ease(l[k]); n--; }
  }
  let prev = null;
  for (const i of active) {
    if (!HARD.has(i.kind)) continue;
    if (prev && diffDays(prev.date, i.date) <= gap) {
      const fix = [i, prev].find(free);
      if (fix) { ease(fix); if (fix === i) continue; }
    }
    prev = i;
  }
}

// `track` says which training week each calendar week follows. It starts as 0, 1, 2...
// and changes when a missed week is repeated.
export function generatePlan(input, planId, track) {
  const days = [...new Set(input.days)].sort();
  if (!days.length) throw new Error('Pick at least one training day.');
  const span = diffDays(input.start, input.target);
  if (span < 6) throw new Error('Set the goal date at least a week after the start.');
  if (span > 731) throw new Error('Set the goal date within two years.');
  const inp = { ...input, days }, early = inp.type === 'hybrid' ? inp.early : null;
  if (early && diffDays(inp.start, early.date) < 6) throw new Error('Set each goal date at least a week after the start.');
  if (early && diffDays(early.date, inp.target) < 7) throw new Error('Set both goals for the same day, or at least a week apart.');
  const weeks = Math.ceil((span + 1) / 7), { byWeek, split, short, typeAt } = shape(inp, weeks);
  if (track?.length !== weeks || track.some(t => !(t >= 0 && t < weeks))) track = byWeek.map((_, i) => i);
  const items = [], phases = [];
  for (let w = 0; w < weeks; w++) {
    const from = weekStart(inp, weeks, w), { phase, deload, step, p } = weekInfo(byWeek, track[w]);
    if (phases.at(-1)?.key === phase) phases.at(-1).to = w;
    else phases.push({ key: phase, from: w, to: w });
    const offs = Array.from({ length: 7 }, (_, i) => i).filter(i => days.includes(weekday(addDays(from, i))) && addDays(from, i) >= inp.start);
    if (!offs.length) continue;
    // Fewer sessions than days: keep them spread out.
    const spread = (list, n) => Array.from({ length: n }, (_, i) => list[Math.round((i * (list.length - 1)) / Math.max(1, n - 1))]);
    let kinds, use;
    if (early && phase === 'taper' && w <= split) {
      // Up to the first goal date: arrive fresh. Any days left that week are easy.
      const before = offs.filter(i => addDays(from, i) <= early.date), after = offs.slice(before.length, before.length + 2), send = firstTaper(before.length, short && w < split);
      kinds = [...send, ...['technique', 'recovery'].slice(0, after.length)].map(k => swapFor(k, inp));
      use = [...spread(before, send.length), ...after];
    } else {
      kinds = kindsFor(phase, deload, inp, offs.length, typeAt(w));
      use = spread(offs, kinds.length);
    }
    const order = phase === 'taper' ? kinds : arrange(kinds, use);
    order.forEach((kind, i) => {
      const date = addDays(from, use[i]);
      items.push({
        id: `${planId}-${date}`, date, kind, phase, week: w, step, p, deload,
        minutes: kind === 'recovery' ? 40 : kind === 'easyfingers' ? Math.min(60, inp.minutes) : inp.minutes,
        time: null, title: '', notes: '', status: 'planned', seq: 0, custom: false, ease: false, why: '', sessionId: null, rpe: null,
      });
    });
  }
  if (items.length && weeks > 3 && !(early && items[0].phase === 'taper') && swapFor('test', inp) === 'test') { items[0].kind = 'test'; items[0].minutes = inp.minutes; }
  separate(items, inp);
  takeTurns(items, inp);
  return { id: planId, input: inp, weeks, phases, items, track };
}

// Re-plan from a date, keeping everything done, missed, past or hand-made.
export function rebuildPlan(old, input, now, track = old.track) {
  // A moved first goal date changes what every week is for, so start from a fresh order of weeks.
  if (JSON.stringify(old.input.early || null) !== JSON.stringify(input.early || null)) track = undefined;
  const next = generatePlan(input, old.id, track);
  const kept = old.items.filter(i => i.status !== 'planned' || i.date < now || i.custom);
  // A new injury applies to hand-made sessions too.
  for (const i of kept) if (i.status === 'planned' && i.date >= now && (input.load?.omit.length || input.load?.hold)) i.kind = swapFor(i.kind, input);
  // Sessions kept from a one-goal plan stay in the discipline they were made for.
  if (input.type === 'hybrid' && old.input.type !== 'hybrid') for (const i of kept) i.disc = asSport(old.input.type);
  const busy = new Set(kept.map(i => i.date)), ids = new Set(kept.map(i => i.id));
  const seq = Math.max(0, ...old.items.map(i => i.seq)) + 1;
  const fresh = next.items.filter(i => i.date >= now && !busy.has(i.date)).map(i => ({ ...i, id: ids.has(i.id) ? `${i.id}-r${seq}` : i.id, seq }));
  const items = [...kept, ...fresh].sort((a, b) => a.date.localeCompare(b.date));
  separate(items, input, now);
  return { ...next, items, ...(old.demo && { demo: true }) };
}

/* ---------- Missed sessions ---------- */
const lost = i => i.status === 'missed' || i.status === 'skipped';
const say = d => new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));

// Repeat a lost training week and take the time back from the longest block still ahead.
function repeatWeek(plan, lostWeek, from) {
  const { byWeek, split } = shape(plan.input, plan.weeks), track = [...(plan.track || byWeek.map((_, i) => i))];
  const w = Math.floor(diffDays(weekStart(plan.input, plan.weeks, 0), from) / 7), t = track[Math.min(lostWeek, plan.weeks - 1)];
  if (w >= plan.weeks || (lostWeek <= split && w > split)) return {}; // nothing to repeat once that goal date has passed
  const info = weekInfo(byWeek, t);
  if (info.deload) return { light: true };
  if (w <= lostWeek) return { same: true };
  if (info.phase === 'taper') return {};
  const end = w <= split ? split + 1 : plan.weeks, ahead = track.slice(w, end), count = {};
  for (const x of ahead) if (byWeek[x] !== 'taper') count[byWeek[x]] = (count[byWeek[x]] || 0) + 1;
  const [key, n] = Object.entries(count).sort((x, y) => y[1] - x[1])[0] || [];
  if (!(n > 1)) return {};
  const same = ahead.map((x, i) => i).filter(i => byWeek[ahead[i]] === key);
  const cut = same.filter(i => !weekInfo(byWeek, ahead[i]).deload).at(-1) ?? same.at(-1);
  ahead.splice(cut, 1);
  return { track: [...track.slice(0, w), t, ...ahead, ...track.slice(end)], phase: info.phase, cut: key };
}

// Mark sessions missed and adapt what is left, once, looking at all of them together.
// Returns the new plan and, in plain words, what changed.
export const missSession = (plan, id, now) => missSessions(plan, [id], now);
export function missSessions(old, ids, now) {
  let plan = structuredClone(old);
  const fresh = plan.items.filter(i => ids.includes(i.id) && !lost(i)), changes = [];
  if (!fresh.length) return { plan, changes };
  const already = new Set(plan.items.filter(lost).map(i => i.id));
  for (const i of fresh) Object.assign(i, { status: 'missed', seq: i.seq + 1, sessionId: null, rpe: null });
  const item = fresh.at(-1), at = plan.items.indexOf(item), many = fresh.length > 1;
  const ahead = () => plan.items.filter(i => i.status === 'planned' && !i.custom && i.date > item.date && i.date >= now);
  if (!ahead().length) return { plan, changes: [`${many ? `${fresh.length} sessions are` : `${itemTitle(item)} is`} marked as missed. Nothing later needs to change.`] };

  // How many whole weeks of sessions in a row are gone, and how many of those are news?
  const perWeek = Math.max(2, plan.input.days.length), full = n => Math.floor(n / perWeek);
  let a = at, b = at;
  while (a > 0 && lost(plan.items[a - 1])) a--;
  while (b < plan.items.length - 1 && lost(plan.items[b + 1])) b++;
  const run = plan.items.slice(a, b + 1);
  let known = 0, streak = 0;
  for (const i of run) { if (already.has(i.id)) streak++; else { known += full(streak); streak = 0; } }
  known += full(streak);
  const weeksLost = Math.min(3, full(run.length) - known);
  let held = false;
  if (weeksLost > 0) {
    held = true;
    const from = ahead()[0].date, cuts = [];
    let repeated = null, light = false, room = true;
    // Latest lost week first, so the repeated weeks end up in their original order.
    for (let k = 0; k < weeksLost; k++) {
      const r = repeatWeek(plan, run[Math.max(0, run.length - perWeek * (k + 1))].week, from);
      if (r.track) { plan = rebuildPlan(plan, plan.input, from, r.track); repeated = r.phase; cuts.push(PHASES[r.cut].name.toLowerCase()); }
      else if (r.light) light = true;
      else if (!r.same) room = false;
    }
    if (repeated) {
      if (swapFor('test', plan.input) === 'test' && plan.items.some(i => lost(i) && i.kind === 'test') && !plan.items.some(i => i.status === 'done' && i.kind === 'test')) {
        const f = ahead()[0];
        if (f) Object.assign(f, { kind: 'test', why: 'Moved here because you missed the first benchmark.' });
      }
      const n = cuts.length, names = [...new Set(cuts)];
      changes.push(`You lost ${n === 1 ? 'a full week' : `${n} full weeks`}, so ${n === 1 ? `that ${PHASES[repeated].name.toLowerCase()} week is` : 'they are'} repeated from ${say(from)}.`,
        `To keep your goal date, ${names.length === 1 ? `the ${names[0]} phase is` : `the ${names.join(' and ')} phases are`} ${n === 1 ? 'one week' : `${n} weeks`} shorter${names.length > 1 ? ' in total' : ''}.`);
    } else if (light) changes.push('That was already a lighter week, so it counts as rest and the plan carries on.');
    else changes.push(room ? 'You are still inside that training week, so the plan carries on from the next session.' : 'There is no room to repeat the week before your goal date, so the plan carries on from the next session.');
  }
  // Fewer than a week lost: rescue at most one hard session, the most recent.
  const key = held ? null : fresh.filter(i => HARD.has(i.kind)).at(-1), rest = fresh.length - (key ? 1 : 0);
  if (key) {
    const name = itemTitle(key), hardIn = w => plan.items.filter(i => i.week === w && HARD.has(i.kind) && !lost(i)).length;
    const clear = c => !plan.items.some(i => i !== c && !lost(i) && HARD.has(i.kind) && Math.abs(diffDays(i.date, c.date)) <= Math.max(1, plan.input.load?.gap || 1));
    const soon = ahead().filter(i => diffDays(key.date, i.date) <= 7), again = soon.findIndex(i => i.kind === key.kind && discOf(i, plan.input) === discOf(key, plan.input));
    const slot = (again < 0 ? soon : soon.slice(0, again)).find(c => !HARD.has(c.kind) && !c.deload && c.phase === key.phase && clear(c) && hardIn(c.week) < Math.min(perWeek > 3 ? 3 : 2, plan.input.load?.cap || 9));
    if (slot) {
      const out = itemTitle(slot).toLowerCase();
      changes.push(`${name} moves to ${say(slot.date)}, in place of ${out}.`);
      Object.assign(slot, { kind: key.kind, ...(key.disc && { disc: key.disc }), minutes: key.minutes, seq: slot.seq + 1, why: `Moved from ${say(key.date)}, which you missed. It replaces ${out}.` });
    } else changes.push(again >= 0 ? `${name} comes round again on ${say(soon[again].date)}, so there is nothing to make up.` : `${name} is dropped. Fitting it in would put hard days too close together.`);
  }
  if (!held && rest > 0) changes.push(many ? `${key ? `The other ${rest === 1 ? 'one is' : `${rest} are`}` : `All ${rest} are`} dropped. Nothing else needs making up.` : `${itemTitle(item)} is dropped. One missed session matters little, so nothing needs making up.`);

  // Coming back after a gap: start easier. The day counts are cautious choices, not tested thresholds.
  const last = plan.items.filter(i => i.status === 'done' && i.date <= item.date).at(-1)?.date || plan.input.start;
  const next = ahead(), gap = next.length ? diffDays(last, next[0].date) : 0;
  // Wait until every earlier day is answered: one of them may have been trained.
  const unknown = plan.items.some(i => i.status === 'planned' && i.date > last && i.date < now);
  if (gap >= 9 && !unknown) {
    const list = next.filter(i => (gap >= 14 || i.kind !== 'test') && i.kind !== 'recovery' && !i.ease).filter((i, k) => (gap >= 14 ? diffDays(next[0].date, i.date) < 14 : k < 1));
    const already = next.slice(0, 3).some(i => i.ease);
    if (!already) for (const i of list) {
      if (gap >= 14 && HARD.has(i.kind)) i.kind = swapFor('volume', plan.input);
      Object.assign(i, { ease: true, seq: i.seq + 1, why: `${i.why ? `${i.why} ` : ''}Made lighter because it follows ${gap} days without training.` });
    }
    if (!already && list.length) changes.push(list.length > 1 ? `The next two weeks are lighter, with no hard sessions, since they follow ${gap} days without training.` : `${say(list[0].date)} is lighter, since it follows ${gap} days without training.`);
  }
  separate(plan.items, plan.input, now);
  return { plan, changes };
}
export function shiftPlan(plan, from, days) {
  for (const i of plan.items) if (i.status === 'planned' && i.date >= from) { i.date = addDays(i.date, days); i.seq++; }
  plan.items.sort((a, b) => a.date.localeCompare(b.date));
}
// Why a shift can't go ahead, or '' when it can. Only moving earlier can cause trouble.
export function shiftProblem(plan, from, days, now) {
  if (!days) return 'Pick at least one day';
  const moves = i => i.status === 'planned' && i.date >= from, moved = plan.items.filter(moves).map(i => addDays(i.date, days));
  if (!moved.length) return 'No planned sessions from that date';
  if (days < 0 && moved.some(d => d < now)) return 'That would move a session into the past';
  const rest = new Set(plan.items.filter(i => !moves(i) && !lost(i)).map(i => i.date));
  return moved.some(d => rest.has(d)) ? 'That would put two sessions on one day' : '';
}
export function neighbours(plan, item) {
  return plan.items.filter(i => i.id !== item.id && !lost(i) && Math.abs(diffDays(i.date, item.date)) <= 1 && HARD.has(i.kind));
}

/* ---------- What to do in a session, and why ---------- */
const DRILLS = [
  ['Silent feet', 'Every foot lands without a sound. If it bangs, step down and place it again.'],
  ['Straight arms', 'Bend an elbow only to pull through. Drive the rest from hips and legs.'],
  ['Hover hands', 'Hold your hand over the next hold for two seconds before taking it.'],
  ['Flag everything', 'Climb with one foot on, choosing inside, outside or back flag on purpose.'],
  ['Hips in, hips out', 'Climb each problem twice, square then with a gentle hip turn. Keep the easier version. Skip the turn if knee or hip twisting is on your leave out list.'],
  ['One-look climbing', 'Read the whole sequence from the floor, then climb exactly what you read.'],
  ['Slow then fast', 'Climb it at half speed, then at a normal pace while staying precise. Keep every move controlled.'],
  ['Perfect repeats', 'Repeat one problem until it feels smooth. Stop if you get tired.'],
];
const drillOf = item => DRILLS[(item.week * 3 + (item.kind === 'technique' ? 0 : 1)) % DRILLS.length];
export const drillName = item => (['volume', 'technique'].includes(item.kind) ? drillOf(item)[0] : '');
export const itemTitle = i => i.title || ((i.deload || i.ease) && i.kind !== 'test' && i.kind !== 'recovery' ? `Light ${KINDS[i.kind].toLowerCase()}` : KINDS[i.kind]) || 'Session';

const singular = t => t.replace(/\b1 (hang|set|round|block|route|circuit|problem|full attempt|overlapping link)s\b/g, '1 $1');
const list = l => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0]);
// The one thing a trad session adds to a sport session. A cautious coaching choice, see docs/evidence/plan.md.
export const GEAR = ['Bolts or top rope', 'Work hard moves, repeat laps and practice falls on bolted routes or a top rope, not on gear you placed. Leading a hard route on gear is your call and needs skills this plan does not teach.'];
let ownWarmup = null;
export const setOwnWarmup = w => { ownWarmup = w; };

export function describe(item, input) {
  const inp = viewOf(input, item);
  const out = omits(inp);
  if (item.kind === 'hold') {
    return { target: 'On hold', warmup: null, cool: null, leave: '', blocks: [['Get it looked at first', `Training is paused because of ${list(inp.load?.names?.length ? inp.load.names : ['your injury'])}. See a doctor or physiotherapist before you climb or train. When they clear you, open Edit plan and turn on the switch that says so.`]], advice: null };
  }
  const d = content(item, inp), climbs = NEEDS[item.kind]?.includes('climb');
  const blocks = d.blocks.filter(([, , tags = []]) => !tags.some(t => out.has(t))).map(([a, b]) => [a, singular(b)]);
  if (climbs && ['crimp', 'pocket', 'dynamic', 'heelhook', 'knee'].some(t => out.has(t))) blocks.unshift(['Choose climbs that fit', 'Pick only climbs you can do without the moves listed under Leave out. If a climb needs one of them, choose another, even if it is your weak style.']);
  if (ropeOf(input) !== 'sport' && discOf(item, input) === 'sport' && (['project', 'pe', 'test', 'endurance'].includes(item.kind) || blocks.some(b => b[0] === 'Falling practice'))) blocks.unshift(GEAR);
  const leave = out.size && item.kind !== 'recovery' ? `${[...out].map(t => LOADS[t]).join(', ').replace(/^./, c => c.toUpperCase())}.${climbs && out.has('fall') ? ' Climb down or use a rope instead of dropping off.' : ''}` : '';
  const fingersReady = HARD.has(item.kind) || item.kind === 'easyfingers';
  const suggested = buildWarmup(item.kind, { minutes: item.minutes, omit: [...out], hangboard: inp.hangboard && fingersReady, sport: inp.type === 'sport', easy: d.easy, youth: !!inp.load?.youth });
  const own = ownWarmup?.steps.length ? { own: true, name: ownWarmup.name, min: ownWarmup.steps.reduce((a, x) => a + x.min, 0), intro: '', steps: ownWarmup.steps.map(x => ({ ...x, clash: [...(x.omit || []).filter(t => out.has(t)).map(t => LOADS[t]), ...(x.adult && inp.load?.youth ? ['finger loading that is left out under 18'] : [])] })) } : null;
  return { target: d.target, warmup: item.kind === 'recovery' ? null : own || suggested, blocks, cool: item.kind === 'recovery' ? null : COOLDOWN, leave, advice: d.advice };
}
export function content(item, input) {
  const inp = viewOf(input, item);
  const { type } = inp, sport = type === 'sport', out = omits(inp);
  const c = gradeIndex(type, inp.current), goal = Math.max(c, gradeIndex(type, inp.goal));
  // Grades follow what you have sent, never the calendar: at most one step above it.
  const g = Math.min(goal, c + 1), w = c, weights = inp.weights && !inp.load?.forAge, novice = isNovice(inp);
  const range = (t, a, b) => { const lo = gradeAt(t, Math.max(0, a)), hi = gradeAt(t, Math.max(0, b)); return lo === hi ? lo : `${lo} to ${hi}`; };
  const vNow = inp.vNow ?? boulderLevel(type, c), vWork = boulderLevel(type, Math.round(w)), vGoal = Math.max(vNow, boulderLevel(type, g));
  const lim = range('boulder', Math.max(vNow, vWork), Math.min(BOULDER.length - 1, Math.max(vNow, Math.min(vGoal, vWork + 1))));
  const vEasy = range('boulder', vNow - 4, vNow - 2), vMid = range('boulder', vNow - 3, vNow - 2);
  const rEasy = sport ? range('sport', c - 7, c - 4) : vEasy, rMid = sport ? range('sport', c - 4, c - 2) : vMid;
  const proj = range(type, Math.round(w), g);
  const scale = Math.min(HARD.has(item.kind) ? 1 : 1.4, Math.max(0.6, item.minutes / 90)) * (item.deload || item.ease ? 0.6 : 1);
  const sets = (n, grow = 0) => Math.max(1, Math.round((n + Math.min(item.step, 4) * grow) * scale));
  const drill = drillOf(item);
  let main, why, cues, avoid, target;

  switch (item.kind) {
    case 'limit':
      target = lim;
      main = [['Limit attempts', `Up to ${sets(4)} problems at ${lim}. Up to 5 tries each, 3 to 5 min rest between tries. You do not need to finish them all.`, ['climb', 'maxgrip']],
        ['Move isolation', `Take the hardest move you failed on. ${sets(5)} tries on that move alone, 2 min rest.`, ['climb', 'maxgrip']],
        ...(item.minutes >= 80 && !item.deload ? [['Finish', '3 sets of 5 slow pull-ups and 3 sets of 10 press-ups, stopping 2 reps short of failure.', ['pull', 'hang', 'press', 'wrist']]] : [])];
      why = 'Hard moves tried fresh train strength and skill together. Stop when your tries get worse, not when the list is finished.';
      cues = ['Rest until you feel ready to try hard again', 'Change one thing on every attempt', 'Choose at least one problem in your weak style'];
      avoid = 'Turning it into volume. If you are pumped, the rest was too short.';
      break;
    case 'fingers': {
      const maxPhase = item.phase !== 'base';
      target = 'Fingers';
      main = inp.hangboard
        ? [maxPhase
          ? ['Max hangs', `${sets(3, .5)} hangs of 10 seconds on a 20 mm edge, half crimp, 3 min rest. Set the load so you could hold about 3 seconds more.`, ['hang', 'crimp', 'maxgrip']]
          : ['Repeaters', `${sets(3, .5)} sets of 6 hangs, 7 seconds on and 3 off, on a 20 mm edge at moderate effort. 3 min between sets. Keep the first two weeks easy.`, ['hang', 'crimp']],
          ['Open-hand hangs', `${sets(2, .25)} hangs of 10 seconds with all four fingers, feet helping so it feels easy. 2 min rest.`, ['hang']]]
        : [['Finger-focused boulders', `${sets(4)} problems on edges at ${vMid}, using half crimp or open hand, never full crimp. 3 min rest. Stop when your grip starts to change.`, ['climb', 'crimp']]];
      main.push(['Easy climbing', `20 to 30 min at ${rEasy}, moving well while your fingers recover.`, ['climb']]);
      if (weights && !item.deload) main.push(['Pulling strength', `${sets(3)} sets of 5 weighted pull-ups, 2 reps in reserve, 3 min rest.`, ['pull', 'hang']]);
      why = maxPhase ? 'Short, heavy hangs raise finger strength in experienced adults. Stronger fingers do not always show up as harder sends straight away, so keep climbing too. Studies used two sessions a week, so expect smaller gains from one.' : 'Repeated hangs at moderate effort improved finger endurance in small studies. Doing them before heavy hangs is a cautious order, not a proven one. Studies used two sessions a week, so expect smaller gains from one.';
      cues = ['Shoulders engaged, elbows soft', 'Same grip and edge every week, so the numbers mean something', 'Take weight off with a foot or pulley whenever form slips', ...(maxPhase && inp.hangboard ? ['New to weighted hangs, or climbing under six years? Start lighter than you think. In one survey, newer climbers who had improved fast and used a hangboard reported more finger pain.'] : [])];
      if (!inp.hangboard) why = 'Climbing on edges trains your fingers a little, but repeated crimping is linked to finger injury. Keep it short and well within your control.';
      avoid = 'Hanging to failure, or doing this after hard climbing. Fingers go first, while fresh.';
      break;
    }
    case 'easyfingers':
      target = 'Light fingers';
      main = [...(inp.hangboard ? [['Feet-on hangs', `${sets(6, .5)} hangs of 10 seconds on a comfortable edge with feet on the floor or a chair, 50 seconds rest. It should feel easy.`, ['hang']]] : []),
        ['Easy climbing', `25 min at ${rEasy}, using open hands wherever you can.`, ['climb']], ['Finger extensions', '2 sets of 15 finger extensions with a band.', ['pocket', 'crimp']]];
      why = !inp.hangboard ? 'Climbing itself builds finger strength when you are new, so this session is easy climbing on comfortable holds.' : 'Climbing itself builds finger strength when you are new. Light hangs with your feet on the floor may add a little. Whether they lower injury risk has not been tested.';
      cues = ['About 4 out of 10 effort', 'Add seconds before you add load', 'Stop if any joint feels sharp'];
      avoid = 'Skipping ahead to weighted hangs because these feel easy.';
      break;
    case 'power':
      target = lim;
      main = [['Explosive problems', `${sets(5)} dynamic problems or single moves at ${range('boulder', vNow - 1, vNow + 1)}. 3 tries each, 3 min rest.`, ['climb', 'maxgrip', 'dynamic']],
        ['Board contacts', `${sets(4)} short board problems of 3 to 5 moves on holds you can catch with an open hand. Let go if you catch one badly.`, ['climb', 'crimp', 'dynamic']],
        ['Explosive pull-ups', `${sets(3)} sets of 3, as fast as possible, 3 min rest.`, ['pull', 'hang', 'dynamic']]];
      why = 'Power is strength delivered quickly. Fast reps and low volume train it best, so stop when you slow down.';
      cues = ['Start the move from your legs', 'Look at the exact spot you will grab', 'End the block when you slow down'];
      avoid = 'Campus boards with your feet off if you are under 18 or not very experienced. The British Mountaineering Council advises against both.';
      break;
    case 'pe':
      target = rMid;
      main = sport
        ? [['Route doubles', `${sets(3, .3)} rounds: climb a route at ${range('sport', c - 4, c - 2)}, lower, go straight back up it or an easier one. 10 min rest between rounds.`, ['climb', 'pump']],
          ['Linked boulders', `${sets(2)} sets of 4 problems at ${range('boulder', vNow - 3, vNow - 2)} back to back, 5 min between sets.`, ['climb', 'pump']]]
        : [['4x4s', `Pick 4 problems at ${vMid}. Climb all 4 without rest, then rest 5 min. ${sets(3, .3)} rounds.`, ['climb', 'pump']],
          ['Long problem', `${sets(2)} circuits of 20 to 25 moves at about ${range('boulder', vNow - 4, vNow - 3)}, 4 min rest.`, ['climb', 'pump']]];
      why = 'Practice climbing well while you are getting tired. Research on this kind of training in climbers is thin.';
      cues = ['Breathe out on every clip or big move', 'Rest where your body position is good, not wherever you can let go', 'Keep the last round as tidy as the first'];
      avoid = 'Choosing problems so hard that you fall in round one.';
      break;
    case 'project':
      target = proj;
      main = item.phase === 'taper'
        ? [['Send attempts', `Your project at ${proj}. 3 to 5 full attempts, ${sport ? 'at least 20 to 30 min rest, moving gently for some of it' : '8 to 10 min rest'}. Stop while you still feel strong.`, ['climb', 'maxgrip']]]
        : [['Refine', `Work the cruxes of a ${proj} project in sections. 20 to 30 min, full rests.`, ['climb', 'maxgrip']],
          ['Links', `${sets(3)} overlapping links, each starting one move lower than the last.`, ['climb', 'maxgrip']],
          ['Redpoint tries', `${sets(3)} full attempts, ${sport ? 'at least 20 to 30 min rest, moving gently for some of it' : '6 to 8 min rest'}. Film one of them.`, ['climb', 'maxgrip']]];
      why = 'Climbing your hardest is a skill of its own: sequences, tactics and nerve. Practice it on climbs close to your level.';
      cues = ['Know every foot, not only the hands', 'Decide on your breathing points before you leave the ground', 'Brush the holds before each try'];
      avoid = 'Having only one project. Keep a second in a different style so your skin and head can rest.';
      break;
    case 'test':
      target = 'Test';
      main = [['Finger test', novice || !inp.hangboard ? 'No finger test yet. Count how many of the climbs below you flash instead.' : `Only if you have hung with weight in the last four weeks. Otherwise skip it today and test in a later test week. On a 20 mm edge, half crimp, hang 7 seconds and add up to 5 kg at a time, resting at least 2 min. Stop at the last weight you hold with good form, or after 8 hangs.`, ['hang', 'crimp', 'maxgrip']],
        ['Pulling test', 'Clean pull-ups in one set, stopping when form breaks.', ['pull', 'hang']],
        ['Climbing test', sport ? `One flash attempt at ${range('sport', c - 3, c - 3)}, then one at ${range('sport', c - 2, c - 2)}.` : `Flash attempts on 5 new problems at ${range('boulder', vNow - 2, vNow - 1)}. Count the sends.`, ['climb', 'maxgrip']]];
      why = 'Repeating the same test shows your trend. Four weeks can be too soon to see a change, so look at two or three tests together. Compare with your own results only.';
      cues = ['Test fresh, after a rest day', 'Same edge, same warm-up, same order', 'Write the numbers in the session notes'];
      avoid = 'Chasing a record with poor form. Stop when your form slips.';
      break;
    case 'volume':
      target = rMid;
      main = [[sport ? 'Route mileage' : 'Volume climbing', sport ? `${sets(6, .5)} routes at ${rMid}, resting as long as each climb took.` : `${sets(12, .5)} problems at ${vEasy}, 1 to 2 min rest. At least half on terrain you usually avoid.`, ['climb']],
        [`Focus: ${drill[0].toLowerCase()}`, drill[1], ['climb']]];
      why = 'Lots of easier climbing gives you practice on many moves. More is not always better, so stop while you still move well.';
      cues = ['Send most things in one or two tries', 'Repeat anything that felt scrappy', 'Vary angle and hold type'];
      avoid = 'Drifting into projecting. If you have tried something three times, move on.';
      break;
    case 'endurance':
      target = rEasy;
      main = [['Continuous climbing', `${sets(2, .3)} blocks of ${item.deload ? 12 : 20} min at ${rEasy}, on routes, a traverse or down-climbs. 8 min rest between blocks.`, ['climb', 'pump']],
        ['Recovery practice', 'Find a rest on each block and stay until your breathing slows.', ['climb']]];
      why = 'Regular climbing improves forearm blood flow and endurance. Easy, steady climbing is a gentle way to get more of it.';
      cues = ['Slightly warm forearms, never pumped', 'You should be able to talk', 'Hold on only as hard as you need to, low on the wall first'];
      avoid = 'Going too hard. If you get pumped, drop a grade.';
      break;
    case 'technique':
      target = rEasy;
      main = [[drill[0], `${drill[1]} ${sets(6)} problems at ${vEasy}.`, ['climb']],
        ...((inp.weakness === 'custom' ? inp.weakFocus : inp.weakness) === 'head' ? [['Falling practice', sport ? 'A few small, planned lead falls with an experienced belayer. If you have not done this before, learn it with an instructor.' : 'A few planned falls from low on the wall, only over clear pads. Land on both feet, bend your knees, cross your arms in front of you and roll onto your back. Ask gym staff to show you first.', ['climb', 'fall']]] : []),
        ['Style work', `${sets(4)} problems at ${vMid} in your weakest style. Repeat each until it is smooth.`, ['climb']]];
      why = 'On easier climbs you have attention to spare, so pick one thing and practice it.';
      cues = ['One focus per session', 'Film a problem and watch your feet', 'Repeat your sends to make them cleaner'];
      avoid = 'Climbing on autopilot because it is easy.';
      break;
    case 'strength':
      target = 'Body';
      main = [['Pull', `${sets(3, .25)} sets of ${weights ? '5 weighted' : '6 slow'} pull-ups, 2 reps in reserve, 3 min rest.`, ['pull', 'hang']],
        ['Push', `${sets(3)} sets of 8 ${weights ? 'dumbbell presses' : 'press-ups or dips'}, plus 2 sets of 12 external rotations with a band.`, ['press', 'wrist']],
        ['Legs and hips', `${sets(3)} sets of ${weights ? '5 deadlifts' : '8 single-leg squats a side'}, then 2 sets of deep step-ups.`, ['legs', 'knee']],
        ['Core', `${sets(3)} sets of 8 hanging leg raises and 30 second hollow holds.`, ['hang', 'spine']]];
      why = 'Fingers and shoulders are where climbers get hurt most. In one study of climbers, regular strength work reduced shoulder and elbow injuries. Fingers have not been tested.';
      cues = ['Finish every set knowing you had 2 more', 'Shoulder blades down and back', 'Slow on the way down', ...(inp.load?.youth ? ['Do this with a qualified adult supervising. Learn each movement without weight first.'] : []), ...(weights ? ['New to lifting? Use a weight you could lift 8 to 12 times and learn the movement first.'] : [])];
      avoid = 'Training to failure. It steals recovery from climbing.';
      break;
    default:
      target = 'Easy';
      main = [['Move', '15 min easy walk, easy cycle.'], ['Mobility', 'Hips, hamstrings, chest and forearms. 2 sets of 45 seconds each.'], ['Hands', 'Finger extensions with a band, 2 sets of 15.', ['pocket', 'crimp', 'hang']], ['Skin', 'File calluses and moisturize.']];
      why = 'An easy day between hard ones. Gentle movement is fine if it feels good, and full rest is fine too.';
      cues = ['Finish feeling better than you started', 'Note any finger or elbow stiffness', 'Get to bed early'];
      avoid = 'Sneaking in a few hard problems.';
      return { target, easy: vEasy, blocks: main, advice: { why, cues, avoid, stop: STOP } };
  }
  return { target, easy: rEasy, blocks: main, advice: { why: item.ease ? `${why} You are coming back from time off, so stop early and leave wanting more.` : item.deload ? `${why} This is a lighter week. How often to take one is a coaching choice, so move it if you feel fresh or take it sooner if you are worn down.` : why, cues, avoid, stop: STOP } };
}
const STOP = 'Stop if anything hurts. See a clinician promptly for a pop, swelling, numbness, or a finger you cannot fully bend or straighten. Under 18, any finger pain means stop climbing and see a doctor, even if it is mild.';

/* ---------- Calendar file ---------- */
// The usual start on a given date. A time set on the session itself wins over this.
export const timeFor = (input, date) => input.times?.[weekday(date)] || input.time;
const ics = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const fold = line => { // 75 octets, never splitting a character
  const enc = new TextEncoder();
  let out = '', len = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (len + n > 74) { out += '\r\n '; len = 1; }
    out += ch; len += n;
  }
  return out;
};
export function sessionText(item, inp) {
  const d = describe(item, inp), w = d.warmup;
  return [`${PHASES[item.phase]?.name || 'Extra'} phase. ${discLabel(item, inp) ? `${discLabel(item, inp)}. ` : ''}Target: ${d.target}`, '',
    ...(w ? [`Warm-up, ${w.min} min: ${w.steps.map(x => `${x.name}${x.clash?.length ? ' (skip for now)' : ` (${x.min} min)`}`).join(', ')}`] : []),
    ...d.blocks.map(([a, b]) => `${a}: ${b}`), ...(d.leave ? ['', `Leave out: ${d.leave}`] : []),
    ...(d.advice ? ['', `Why: ${d.advice.why}`, ...d.advice.cues.map(x => `- ${x}`), `Avoid: ${d.advice.avoid}`, d.advice.stop] : []),
    ...(item.notes ? ['', `Notes: ${item.notes}`] : [])].join('\n');
}
export function toICS(plan, items = plan.items, stamp = new Date()) {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Crux//Climbing plan//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${ics(`Climbing: ${goalText(plan.input)} plan`)}`];
  for (const i of items.filter(x => !lost(x) && x.kind !== 'hold')) {
    L.push('BEGIN:VEVENT', `UID:${i.id}@crux.climbing`, `DTSTAMP:${stamp.toISOString().replace(/[-:]|\.\d+/g, '')}`, `SEQUENCE:${i.seq}`,
      `DTSTART:${i.date.replace(/-/g, '')}T${(i.time || timeFor(plan.input, i.date)).replace(':', '')}00`, `DURATION:PT${i.minutes}M`,
      `SUMMARY:${ics(`${itemTitle(i)} (${discLabel(i, plan.input) ? `${discLabel(i, plan.input).toLowerCase()}, ` : ''}${goalText(plan.input)} plan)`)}`, `DESCRIPTION:${ics(sessionText(i, plan.input))}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Climbing session', 'TRIGGER:-PT60M', 'END:VALARM', 'END:VEVENT');
  }
  return [...L, 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
