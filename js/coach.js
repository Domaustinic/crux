import { gradeIndex, gradeAt, isSend, counted, firstTry, STATUS } from './grades.js';
import { addDays, diffDays, weekday } from './dates.js';
import { assess, itemTitle, goalsOf, discLabel, ropeName, logTypesOf, PHASES, LOADS } from './plan.js';
import { ageFrom } from './profile.js';
import { WHY } from './store.js';
import { split } from './text.js';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// How wide a base usually supports a goal grade: sends wanted at 1 to 4 grades below it.
const BASE = [2, 4, 8, 12];
export function goalBase(sessions, inp) {
  const g = gradeIndex(inp.type, inp.goal);
  const types = logTypesOf(inp, inp.type), idx = sessions.filter(s => types.includes(s.type)).flatMap(s => s.climbs.filter(isSend).map(c => gradeIndex(inp.type, c.grade)));
  return BASE.map((need, k) => ({ i: g - 1 - k, need })).filter(r => r.i >= 0)
    .map(r => ({ grade: gradeAt(inp.type, r.i), need: r.need, have: idx.filter(x => x === r.i).length }));
}

// The last ten falls you reviewed on video, and what you most often said went first.
export function fallStats(sessions) {
  const falls = sessions.flatMap(s => s.climbs.flatMap(c => (c.videos || []).filter(v => v.result === 'fell' && v.why).map(v => ({ why: v.why, date: s.date, at: c.at || 0 }))))
    .sort((a, b) => b.date.localeCompare(a.date) || b.at - a.at).slice(0, 10);
  const count = Object.keys(WHY).map(k => [k, falls.filter(f => f.why === k).length]).filter(([, n]) => n).sort((a, b) => b[1] - a[1]);
  return { n: falls.length, count, top: count.find(([k]) => k !== 'unsure')?.[0] || null };
}
const FELL = { foot: ['a foot came off', 'silent-feet'], hand: ['a hand came off', 'grip-economy'], swing: ['you swung off', 'straight-arms'], pump: ['you were pumped', 'pump'], nerves: ['nerves got in the way', 'fear'] };

// Climbs logged as a project lately with no send under the same name and grade, newest first.
export function unfinished(sessions, now) {
  const key = (s, c) => `${s.type}|${c.grade}|${(c.name || '').trim().toLowerCase()}`, sent = new Set(sessions.flatMap(s => s.climbs.filter(isSend).map(c => key(s, c)))), out = new Map();
  for (const s of [...sessions].sort((a, b) => b.date.localeCompare(a.date))) for (const c of s.climbs) {
    const k = key(s, c);
    if (s.date > now || diffDays(s.date, now) > 90 || !c.name?.trim() || !counted(c) || isSend(c) || sent.has(k)) continue;
    const x = out.get(k) || { name: c.name.trim(), grade: c.grade, session: s.id, date: s.date, tries: 0 };
    x.tries += c.attempts || 1; out.set(k, x);
  }
  return [...out.values()];
}
// Sends out of climbs tried, for each grade, hardest first.
const byGrade = (type, climbs) => [...new Set(climbs.map(c => c.grade))].sort((a, b) => gradeIndex(type, b) - gradeIndex(type, a)).slice(0, 6).map(g => { const l = climbs.filter(c => c.grade === g); return { grade: g, have: l.filter(isSend).length, need: l.length }; });

// Each insight: tone (warn: deal with it first, info: work on it, good: worth knowing), title, text, act, and for the
// Coach screen an icon, a short line (sub), bars, climbs and related library topic.
export function insights(state, now) {
  const out = [], add = (tone, title, text, act, more) => out.push({ tone, title, text, act, icon: 'info', sub: split(text)[0], ...more });
  const past = state.sessions.filter(s => s.date <= now && s.climbs.length).sort((a, b) => b.date.localeCompare(a.date));
  const plan = state.plan, load = plan?.input.load, hold = !!load?.hold, easy = hold || !!load?.omit?.some(t => ['climb', 'maxgrip'].includes(t));
  // An injury comes before anything the log says, and nothing below may push past it.
  if (hold) add('warn', 'Your plan is on hold', `See a clinician about ${load.names.join(' and ') || 'your injury'} before you climb or train. When they clear you, turn on the switch in Edit plan.`, { act: 'edit-plan', label: 'Edit plan' }, { icon: 'pause' });
  else if (easy && load.names.length) add('info', `Your plan works around ${load.names.length > 1 ? 'your injuries' : 'an injury'}`, `It leaves out ${load.omit.map(t => LOADS[t]).join(', ')}. Change your injuries in Edit plan when that changes.`, { act: 'edit-plan', label: 'Edit plan' }, { icon: 'user', sub: load.names.join(', ') });
  if (!past.length) { add('info', 'Log two or three sessions', 'Advice here is drawn from your own climbs, so it gets useful once there is something to read.'); }
  else {
    const gap = diffDays(past[0].date, now);
    if (gap >= 10) add('warn', `${gap} days since your last session`, 'Start easier than you left off and build up over a couple of weeks. Strength holds up well for about three weeks, but there is little research on fingers after a break.', null, { icon: 'moon', topic: 'time-off' });
    const recent = [...new Set(past.filter(s => diffDays(s.date, now) < 7).map(s => s.date))].sort();
    let run = 1, longest = recent.length ? 1 : 0;
    for (let i = 1; i < recent.length; i++) { run = diffDays(recent[i - 1], recent[i]) === 1 ? run + 1 : 1; longest = Math.max(longest, run); }
    if (longest >= 3) add('warn', `${longest} climbing days in a row`, 'Take a full rest day before anything hard. Most finger training studies left at least a day between sessions.', null, { icon: 'moon', topic: 'deload' });
    const rpes = past.filter(s => s.rpe).slice(0, 3).map(s => s.rpe);
    if (rpes.length === 3 && rpes.every(r => r >= 9)) add('warn', 'Three very hard sessions in a row', 'Make the next one easier, or push the plan back a few days. How hard sessions feel is a useful guide to load.', plan && { act: 'shift', label: 'Shift sessions' }, { icon: 'moon', topic: 'deload' });

    if (!hold) for (const type of ['boulder', 'sport', 'trad']) {
      const ss = past.filter(s => s.type === type && diffDays(s.date, now) <= 42), climbs = ss.flatMap(s => s.climbs.filter(counted));
      if (climbs.length < 12) continue;
      const label = { boulder: 'boulder', sport: 'route', trad: 'trad route' }[type], sends = climbs.filter(isSend), first = climbs.filter(firstTry).length / climbs.length;
      const proj = climbs.length - sends.length, pct = `${Math.round(first * 100)}% first try, ${Math.round((sends.length / climbs.length) * 100)}% sent`, more = { icon: 'gauge', sub: pct, bars: byGrade(type, climbs), note: 'Sent, out of the climbs you logged at each grade in the last six weeks.' };
      if (first > .7 && !easy) add('info', `You send ${Math.round(first * 100)}% of your ${label}s first try`, 'Most of your climbs go first try. If you want more challenge and nothing hurts, add one or two harder climbs to a session.' + (type === 'trad' ? ' Try them on bolts or a top rope first.' : ''), null, { ...more, topic: 'new-grade' });
      else if (proj / climbs.length > .6) add('info', `${Math.round(proj / climbs.length * 100)}% of your ${label} log is unsent`, 'If that is frustrating, mix in climbs you can finish within a few tries. If you are enjoying the projects, carry on.', null, { ...more, topic: 'new-grade' });
      else add('good', `Your ${label} mix`, `${Math.round(first * 100)}% first try and ${Math.round((sends.length / climbs.length) * 100)}% sent over the last six weeks.`, null, more);
    }
  }
  const falls = fallStats(state.sessions), most = falls.count.find(([k]) => k === falls.top)?.[1] || 0;
  if (falls.n >= 5 && most / falls.n >= .5) add('info', `${most} of your last ${falls.n} reviewed falls: ${FELL[falls.top][0]}`, 'This counts what you tapped after each fall. It shows a pattern, not a proven cause.', { act: 'topic', v: FELL[falls.top][1], label: 'Read the related advice' }, { icon: 'camera' });
  if (plan && !hold) {
    // The same weekday keeps falling through: the schedule is the problem, not the climber.
    const byDay = {};
    for (const i of plan.items) if (i.date <= now && i.date >= addDays(now, -42) && i.status !== 'planned') (byDay[weekday(i.date)] ??= []).push(i.status !== 'done');
    const bad = Object.entries(byDay).map(([d, l]) => [d, l.filter(Boolean).length, l.length]).filter(([, m, n]) => m >= 3 && m / n >= .6).sort((a, b) => b[1] - a[1])[0];
    if (bad && plan.input.days.length > 1) add('warn', `${WEEKDAYS[bad[0]]}s keep getting missed`, `${bad[1]} of the last ${bad[2]} went by without a session. Pick another day, or drop it and train the rest well.`, { act: 'edit-plan', label: 'Change training days' }, { icon: 'plan' });
    const due = plan.items.filter(i => i.date < now && i.date >= addDays(now, -28));
    const done = due.filter(i => i.status === 'done').length;
    if (due.length >= 4 && done / due.length < .6) add('warn', `${done} of ${due.length} planned sessions done in four weeks`, 'Plan fewer days and hit them all. A plan you can keep is more useful than one you cannot.', { act: 'edit-plan', label: 'Edit plan' }, { icon: 'plan', bars: [{ grade: 'Done', have: done, need: due.length }] });
    if (!easy) for (const inp of goalsOf(plan.input)) {
    const type = inp.type, types = logTypesOf(inp, type), best = Math.max(-1, ...state.sessions.filter(s => types.includes(s.type) && !s.demo).flatMap(s => s.climbs.filter(isSend).map(c => gradeIndex(type, c.grade))));
    const ahead = best > gradeIndex(type, inp.current), v = assess(inp);
    if (ahead) add('good', `You have sent ${gradeAt(type, best)}, past the ${inp.current} this plan started from`, 'Update the plan so upcoming sessions use your new level.', { act: 'edit-plan', label: 'Update plan' }, { icon: 'trophy' });
    else if (v.level === 'far') add('info', `Aim for ${v.milestone} on the way to ${inp.goal}`, v.text, null, { icon: 'target', sub: `${inp.current} now, ${v.milestone} next`, topic: 'new-grade' });
    else if (v.level === 'next') add('info', `${inp.goal} is your next step up`, v.text, null, { icon: 'target', sub: `${inp.current} now, ${inp.goal} next`, topic: 'new-grade' });
    const base = goalBase(state.sessions, inp), wide = base.filter(r => r.have < r.need).at(-1);
    if (wide && past.length) add('info', `Widen your base at ${wide.grade}`, `You have ${wide.have} sends logged at ${wide.grade}. Many coaches like a wider base below a goal. ${wide.need} is a rough target, not a tested one.`, null, { icon: 'stack', sub: `${wide.have} of ${wide.need} sends`, bars: base, note: 'Your sends below the goal, next to a rough target for each grade.', topic: 'new-grade' });
    }
  }
  const open = unfinished(state.sessions, now);
  if (open.length && !easy) add('info', `${open.length === 1 ? 'One climb' : `${open.length} climbs`} still to send`, 'Logged in the last 90 days, with no send under the same name yet. The newest is first.', null, { icon: 'peak', sub: open.slice(0, 2).map(x => `${x.grade} ${x.name}`).join(', '), climbs: open.slice(0, 8), topic: 'route-reading' });
  return out;
}

export const SOURCES = [
  ['Effects of Different Loading Programs on Finger Strength in Rock Climbers (Sports Medicine - Open, 2024)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11576708/'],
  ['The Connection Between Resistance Training, Climbing Performance, and Injury Prevention (Sports Medicine - Open, 2024)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10798940/'],
  ['Risk factors and injury prevention strategies for overuse injuries in adult climbers (Frontiers, 2023)', 'https://doi.org/10.3389/fspor.2023.1269870'],
];

export function aiPrompt(state, now, question) {
  const p = state.plan, L = ['You are an experienced climbing coach. Give specific, safe advice and say when something needs a medical professional.', ''];
  if (p) {
    const n = p.input;
    L.push(`Goal: ${goalsOf(n).map(g => `${g.goal} ${g.type === 'boulder' ? 'bouldering' : ropeName(g).toLowerCase()} (current best ${g.current}) by ${g.target}`).join(' and ')}. ${n.days.length} days a week, ${n.minutes} min. Climbing for ${n.years} years. Weak spot: ${n.weakness === 'custom' ? n.weakText || n.weakFocus : n.weakness}. Injuries: ${n.load?.names?.join(', ') || 'none'}.${n.load?.omit.length ? ` Leaving out: ${n.load.omit.map(t => LOADS[t]).join(', ')}.` : ''}${ageFrom(state.profile?.birth, now) !== null ? ` Age: ${ageFrom(state.profile.birth, now)}.` : ''} Hangboard: ${n.hangboard ? 'yes' : 'no'}. Weights: ${n.weights ? 'yes' : 'no'}.`);
    L.push('Next sessions: ' + (p.items.filter(i => i.status === 'planned' && i.date >= now).slice(0, 6).map(i => `${i.date} ${itemTitle(i)}${discLabel(i, n) ? `, ${discLabel(i, n).toLowerCase()}` : ''} (${PHASES[i.phase]?.name || 'extra'})`).join('; ') || 'none'));
  }
  L.push('', 'Recent sessions:');
  const recent = [...state.sessions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8);
  for (const s of recent) L.push(`- ${s.date} ${s.type}${s.rpe ? `, effort ${s.rpe}/10` : ''}: ${s.climbs.filter(counted).map(c => `${c.grade} ${STATUS[c.status].label.toLowerCase()}${c.attempts > 1 ? ` x${c.attempts}` : ''}${c.pitches > 1 ? ` (${c.pitches} pitches)` : ''}`).join(', ') || 'no climbs'}${s.notes ? `. Notes: ${s.notes}` : ''}`);
  if (!recent.length) L.push('- none yet');
  L.push('', `My question: ${question || 'What should I change over the next four weeks?'}`);
  return L.join('\n');
}
