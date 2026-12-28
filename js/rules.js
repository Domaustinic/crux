// Turns a profile and a list of injuries into one plain set of limits for the planner.
// Everything here is a lookup in researched data (profile.js, injuries.js). Nothing is inferred.
import { INJURIES } from './injuries.js';
import { profileRules } from './profile.js';
import { LOADS, rebuildPlan } from './plan.js';

export const injuryById = id => INJURIES.find(i => i.id === id);
export const mustSeeFirst = inp => (inp.injuries || []).map(injuryById).filter(i => i?.first);

export function limitsFor(inp, profile, now) {
  const p = profileRules(profile || {}, inp.years, now), chosen = (inp.injuries || []).map(injuryById).filter(Boolean);
  // Age unknown: they may still be growing, so stay on the careful side until they say.
  const aged = p.group === null ? ['hang', 'crimp', 'dynamic'] : p.omit;
  const omit = new Set([...aged, ...chosen.flatMap(i => (i.first && inp.cleared ? i.omit.filter(t => t !== 'climb') : i.omit)), ...((inp.injuries || []).includes('custom') ? inp.customInjury?.omit || [] : [])]);
  const names = [...chosen.map(i => i.name), ...((inp.injuries || []).includes('custom') ? [inp.customInjury?.name || 'your injury'] : [])];
  return {
    omit: Object.keys(LOADS).filter(t => omit.has(t)),
    hold: chosen.some(i => i.first) && !inp.cleared,
    cap: p.hardPerWeek, gap: p.hardGapDays, youth: ['child', 'teen'].includes(p.group),
    names, forAge: aged.length > 0,
  };
}
export const withLimits = (inp, profile, now) => ({ ...inp, load: limitsFor(inp, profile, now) });
export const sameLimits = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);

// Plans saved before the injury list existed used two broad options. Keep exactly that protection.
export function upgradeInput(n) {
  if (Array.isArray(n.injuries)) return n;
  const old = { fingers: ['Finger or pulley', ['climb', 'maxgrip', 'crimp', 'pocket', 'hang', 'dynamic', 'pump']], upper: ['Shoulder or elbow', ['maxgrip', 'dynamic', 'pull', 'press', 'overhead', 'hang']] }[n.injury];
  const { injury, ...rest } = n;
  return { ...rest, injuries: old ? ['custom'] : [], customInjury: old ? { name: old[0], omit: old[1] } : { name: '', omit: [] }, cleared: false, weakText: '', weakFocus: 'technique' };
}

// New limits on an existing plan: rebuild what is ahead, and keep any lighter comeback day.
export function refit(old, input, now) {
  const next = rebuildPlan(old, input, now), eased = new Map(old.items.filter(i => i.ease && i.status === 'planned' && i.date >= now).map(i => [i.date, i.why]));
  for (const i of next.items) if (!i.custom && i.status === 'planned' && eased.has(i.date)) Object.assign(i, { ease: true, why: eased.get(i.date) });
  return next;
}
