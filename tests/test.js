// Run from the project folder:
// sh tests/run.sh   (splits the long sweeps into six parts that run at the same time)
globalThis.localStorage ??= { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; } };
globalThis.structuredClone ??= o => JSON.parse(JSON.stringify(o));
globalThis.document ??= { addEventListener() {} };
globalThis.TextEncoder ??= class { encode(s) { return { length: unescape(encodeURIComponent(s)).length }; } };
const { BOULDER, SPORT, gradesFor, isSend } = await import('../js/grades.js');
const D = await import('../js/dates.js');
const P = await import('../js/plan.js');
const S = await import('../js/store.js');
const C = await import('../js/coach.js');
const R = await import('../js/rules.js');
const { INJURIES } = await import('../js/injuries.js');
const PR = await import('../js/profile.js');
const W = await import('../js/warmup.js');
const L = await import('../js/library.js');
const T = await import('../js/timer.js').catch(() => null);
const log = globalThis.print ?? console.log;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; log('FAIL ' + m); } };

ok(BOULDER.length === 18 && BOULDER.at(-1) === 'V17', 'V0 to V17');
ok(SPORT[0] === '5.5' && SPORT.at(-1) === '5.14d' && SPORT.length === 25, '5.5 to 5.14d');
ok(D.addMonths('2026-08-31', 6) === '2027-02-28', 'month end clamps');
ok(D.addMonths('2026-12-24', 6) === '2027-06-24', 'year rollover');
ok(D.addDays('2026-03-07', 2) === '2026-03-09' && D.diffDays('2026-10-31', '2026-11-02') === 2, 'DST safe');
ok(!D.isDate('2026-02-30') && !D.isDate(null) && D.isDate('2028-02-29'), 'date validation');

const base = { type: 'boulder', goal: 'V10', current: 'V7', start: '2026-12-24', target: '2027-06-24', days: [2, 4, 6], minutes: 90, time: '18:00', years: 4, weakness: 'none', injuries: [], customInjury: { name: '', omit: [] }, cleared: false, load: { omit: [], hold: false, cap: null, gap: null, youth: false, names: [], forAge: false }, weakText: '', weakFocus: 'technique', hangboard: true, weights: true };
const OMIT = { none: [], fingers: ['maxgrip', 'crimp', 'pocket', 'hang', 'dynamic', 'pump'], upper: ['maxgrip', 'dynamic', 'pull', 'press', 'overhead', 'hang'] };
const hurt = k => ({ ...base.load, omit: OMIT[k] });
const combos = [];
for (const type of ['boulder', 'sport']) for (const days of [[1], [2, 6], [2, 4, 6], [1, 2, 3], [1, 2, 4, 6], [0, 6], [1, 2, 3, 4, 5], [0, 1, 2, 4, 5, 6]])
  for (const span of [6, 13, 27, 45, 90, 182, 365, 731]) for (const injury of ['none', 'fingers', 'upper']) for (const weakness of ['none', 'fingers', 'power', 'endurance', 'head'])
    for (const [cur, goal, years] of type === 'boulder' ? [['V1', 'V3', 0], ['V7', 'V10', 4], ['V17', 'V17', 5]] : [['5.5', '5.9', 1], ['5.11d', '5.13a', 5], ['5.14d', '5.14d', 5]])
      combos.push({ ...base, type, days, target: D.addDays(base.start, span), injury, load: hurt(injury), weakness, current: cur, goal, years });
const [part, parts] = (globalThis.arguments?.[0] ?? '0/1').split('/').map(Number);
let texts = 0;
for (const inp of combos.filter((_, k) => k % parts === part)) {
  const p = P.generatePlan(inp, 'p1'), tag = JSON.stringify([inp.type, inp.days, inp.target, inp.injury, inp.weakness, inp.current]);
  if (!p.items.length) { ok(false, 'empty plan ' + tag); continue; }
  let bad = '';
  for (let i = 0; i < p.items.length; i++) {
    const a = p.items[i], b = p.items[i + 1];
    if (a.date < inp.start || a.date > inp.target) bad = 'out of range';
    if (!inp.days.includes(D.weekday(a.date))) bad = 'wrong weekday';
    if (b && a.date >= b.date) bad = 'order';
    if (b && D.diffDays(a.date, b.date) === 1 && P.HARD.has(a.kind) && P.HARD.has(b.kind)) bad = 'hard back to back';
    if (inp.injury === 'fingers' && P.HARD.has(a.kind)) bad = 'hard finger work while injured: ' + a.kind;
    if (inp.injury === 'upper' && ['power', 'limit'].includes(a.kind)) bad = 'shoulder load while injured';
    if ((inp.years < 2) && ['fingers', 'power'].includes(a.kind)) bad = 'max loading for a novice';
    const t = P.sessionText(a, p.input); texts++;
    if (/undefined|NaN|null|Infinity|\b1 (hangs|sets|rounds|blocks|problems)\b/.test(t) || !P.itemTitle(a)) bad = 'broken text ' + t;
    if (inp.type === 'boulder' && inp.current === 'V7' && /V1[1-7]/.test(t)) bad = 'grade beyond goal ' + t;
  }
  if (new Set(p.items.map(i => i.id)).size !== p.items.length) bad = 'duplicate ids';
  if (p.weeks !== p.phases.at(-1).to + 1 || p.phases[0].from !== 0) bad = 'phase cover';
  ok(!bad, bad + ' ' + tag);
}
const p = P.generatePlan(base, 'plan1');
ok(p.items[0].kind === 'test' && p.phases.map(x => x.key).join() === 'base,strength,power,perform,taper', 'phase order: ' + p.phases.map(x => x.key));
ok(P.assess(base).level === 'far' && P.assess({ ...base, current: 'V9' }).level === 'next' && P.assess({ ...base, current: 'V10' }).level === 'hold' && !/month/.test(P.assess(base).text), 'no invented timelines');
for (const m of [60, 90, 150, 240]) { const q = P.generatePlan({ ...base, minutes: m }, 'h'); for (const i of q.items) { const t = P.sessionText(i, q.input), h = t.match(/Max hangs: (\d+)/); if (h) ok(+h[1] <= 5, 'max hangs stay within the tested range'); ok(!/V(9|1\d)/.test(t.replace(/V10 plan/g, '')), 'grades follow sends, not the calendar'); } }
for (const bad of [{ days: [] }, { target: base.start }, { target: '2030-01-01' }]) { let threw = false; try { P.generatePlan({ ...base, ...bad }, 'x'); } catch { threw = true; } ok(threw, 'rejects ' + JSON.stringify(bad)); }


// ---------- Missed sessions ----------
const HARDK = i => P.HARD.has(i.kind), gone = i => ['missed', 'skipped'].includes(i.status);
const check = (q, tag) => {
  let bad = '';
  const act = q.items.filter(i => !gone(i));
  for (let i = 1; i < act.length; i++) if (D.diffDays(act[i - 1].date, act[i].date) === 1 && HARDK(act[i - 1]) && HARDK(act[i])) bad = 'hard back to back ' + act[i].date;
  if (new Set(q.items.map(i => i.id)).size !== q.items.length) bad = 'duplicate ids';
  if (new Set(q.items.map(i => i.date)).size !== q.items.length) bad = 'two on one day';
  if (q.items.some((x, i) => i && q.items[i - 1].date > x.date)) bad = 'order';
  if (q.items.some(i => i.date > q.input.target)) bad = 'past the goal';
  if (q.items.at(-1).phase !== 'taper') bad = 'lost the send week';
  if (q.phases[0].from !== 0 || q.phases.at(-1).to !== q.weeks - 1 || q.phases.some((x, i) => i && x.from !== q.phases[i - 1].to + 1)) bad = 'phase cover';
  if (q.input.injury === 'fingers' && q.items.some(i => !gone(i) && HARDK(i))) bad = 'hard work while injured';
  if (q.input.years < 2 && q.items.some(i => ['fingers', 'power'].includes(i.kind))) bad = 'novice max loading';
  for (const i of q.items) if (/undefined|NaN/.test(P.sessionText(i, q.input) + i.why)) bad = 'text';
  ok(!bad, bad + ' ' + tag);
};
const doneTo = (q, n) => { for (let i = 0; i < n; i++) q.items[i].status = 'done'; return q; };
const TAGS2 = Object.keys(P.LOADS);
const uniqSet = l => new Set(l).size;
// ---------- Hybrid plans ----------
const mix = { ...base, type: 'hybrid', goal: 'V8', current: 'V6', goal2: '5.13a', current2: '5.12a' };
{
  let n = 0;
  for (const days of [[1], [2, 6], [2, 4, 6], [1, 2, 3], [1, 2, 4, 6], [1, 2, 3, 4, 5], [0, 1, 2, 4, 5, 6]]) for (const span of [6, 13, 27, 45, 90, 182, 365, 731]) for (const omit of [[], ['maxgrip'], ['fall'], ['pump'], ['hang'], ['climb']]) for (const weakness of ['none', 'fingers', 'endurance', 'head']) for (const [c, c2, years] of [['V6', '5.12a', 4], ['V1', '5.8', 0], ['V2', '5.12c', 5], ['V7', '5.7', 5]]) {
    if (n++ % parts !== part) continue;
    const inp = { ...mix, days, target: D.addDays(base.start, span), weakness, current: c, current2: c2, years, load: { ...base.load, omit } }, q = P.generatePlan(inp, 'hy'); let bad = '';
    q.items.forEach((a, k) => {
      const b = q.items[k + 1], t = P.sessionText(a, inp), sport = P.discOf(a, inp) === 'sport';
      if (b && D.diffDays(a.date, b.date) === 1 && P.HARD.has(a.kind) && P.HARD.has(b.kind)) bad = 'hard back to back';
      if (/undefined|NaN|null/.test(t)) bad = 'text ' + t;
      if (P.NEEDS[a.kind]?.some(x => omit.includes(x))) bad = 'needs a removed load ' + a.kind;
      if (omit.includes('fall') && !sport && P.HARD.has(a.kind) && a.kind !== 'fingers') bad = 'hard bouldering while falls are out';
      if (years < 2 && ['fingers', 'power'].includes(a.kind)) bad = 'novice max loading';
      if (Math.max(...[...t.matchAll(/V(\d+)/g)].map(m => +m[1]), 0) > +c.slice(1) + 1) bad = 'boulder grade above one step: ' + t;
    });
    ok(!bad && q.items.length, bad + ' hybrid ' + JSON.stringify([days, span, omit, weakness, c, c2]));
  }
  const q = P.generatePlan(mix, 'hy'), by = d => q.items.filter(i => P.discLabel(i, mix) === d).length, last = q.items.filter(i => i.phase === 'taper' && i.kind === 'project').map(i => i.disc);
  ok(Math.abs(by('Bouldering') - by('Sport')) <= q.items.length * .15, `both goals get a fair share: ${by('Bouldering')} and ${by('Sport')}`);
  ok(last.length === 2 && uniqSet(last) === 2, 'send week has a try at each goal');
  for (const [d, goal] of [['boulder', /5\.\d/], ['sport', null]]) for (const i of q.items.filter(x => x.kind === 'project' && x.disc === d)) { const t = P.describe(i, mix).target; ok(d === 'boulder' ? /^V/.test(t) : /^5\./.test(t), 'project target matches its discipline ' + t); }
  const hardPer = p => p.items.filter(i => P.HARD.has(i.kind)).length, solo = ['boulder', 'sport'].map(t => hardPer(P.generatePlan(t === 'boulder' ? { ...mix, type: t } : { ...mix, type: t, goal: '5.13a', current: '5.12a' }, 'x')));
  ok(hardPer(q) <= Math.max(...solo) + 2, `no more hard days than a one-goal plan: ${hardPer(q)} against ${solo}`);
  const saved = S.clean(JSON.parse(JSON.stringify({ sessions: [], plan: q }))).plan;
  ok(JSON.stringify(saved.items) === JSON.stringify(q.items) && saved.input.goal2 === '5.13a' && saved.input.type === 'hybrid', 'hybrid plan survives a backup');
  ok(S.clean({ sessions: [], plan: { ...q, input: { ...mix, goal2: 'V99' } } }).plan === null, 'broken hybrid plan is dropped');
  const was = P.generatePlan({ ...base, type: 'sport', goal: '5.13a', current: '5.12a' }, 'sw'); was.items[3].custom = true; was.items[3].kind = 'project';
  const now = P.rebuildPlan(was, mix, '2026-12-25'); ok(P.discOf(now.items.find(i => i.custom), mix) === 'sport' && now.items.some(i => i.disc === 'boulder'), 'switching to hybrid keeps your own sport session');
  const cal = P.toICS(q); ok(cal.replace(/\r\n /g, '').includes('V8 and 5.13a plan') && cal.includes('Sport'), 'hybrid calendar');
  ok(C.aiPrompt({ sessions: [], plan: q }, '2026-12-24', '').includes('5.13a sport (current best 5.12a)') && C.insights({ sessions: [], plan: q }, '2026-12-24').filter(i => i.title.startsWith('Aim for')).length === 2, 'coach covers both goals');
  // Two goal dates
  let k2 = 0;
  for (const type of ['boulder', 'sport']) for (const days of [[1], [6], [2, 6], [2, 4, 6], [1, 2, 3], [1, 2, 3, 4, 5], [0, 1, 2, 4, 5, 6]]) for (const [a, b] of [[6, 13], [9, 30], [34, 41], [60, 182], [89, 182], [120, 130], [175, 182], [300, 731]]) for (const move of [0, 1, 2, 3, 4, 5, 6]) for (const [c, c2, years] of [['V6', '5.12a', 4], ['V1', '5.8', 0]]) {
    if (k2++ % parts !== part) continue;
    const early = { type, date: D.addDays(base.start, a + (b - a > 13 ? move : 0)) }, inp = { ...mix, days, current: c, current2: c2, years, target: D.addDays(base.start, b), early }, z = P.generatePlan(inp, 'two'); let bad = '';
    const goalB = P.goalsOf(inp); if (goalB.find(g => g.type === type).target !== early.date || goalB.find(g => g.type !== type).target !== inp.target) bad = 'goal dates';
    z.items.forEach((i, k) => {
      const n = z.items[k + 1]; if (n && D.diffDays(i.date, n.date) === 1 && P.HARD.has(i.kind) && P.HARD.has(n.kind)) bad = 'hard back to back';
      if (n && i.date >= n.date) bad = 'order'; if (!days.includes(D.weekday(i.date))) bad = 'wrong day';
      if (i.date > early.date && ['project', 'volume', 'technique', 'test'].includes(i.kind) && P.discOf(i, inp) === type) bad = 'still training a finished goal ' + i.kind;
      if (/undefined|NaN|null/.test(P.sessionText(i, inp))) bad = 'text';
    });
    const lead = z.items.filter(i => i.date <= early.date && D.diffDays(i.date, early.date) < 7), tries = z.items.filter(i => i.kind === 'project' && i.phase === 'taper' && i.date <= early.date);
    if (!tries.length || !tries.every(i => P.discOf(i, inp) === type)) bad = 'no try before the first goal';
    if (lead.some(i => P.HARD.has(i.kind) && i.kind !== 'project')) bad = 'hard training in the last days before the first goal: ' + lead.map(i => i.kind);
    if (z.items.at(-1).phase !== 'taper' || z.phases.at(-1).to !== z.weeks - 1 || z.phases.some((x, i) => i && x.from !== z.phases[i - 1].to + 1)) bad = 'phases';
    ok(!bad, `${bad} two dates ${JSON.stringify([type, days, a, b, move, c])}`);
  }
  const two = { ...mix, target: '2027-06-24', early: { type: 'sport', date: '2027-03-24' } }, tp = P.generatePlan(two, 'td');
  const back = S.clean(JSON.parse(JSON.stringify({ sessions: [], plan: tp }))).plan; ok(back.input.early.date === '2027-03-24' && JSON.stringify(back.items) === JSON.stringify(tp.items), 'two dates survive a backup');
  const j = P.joinDates({ ...mix, target: '2027-06-24', target2: '2027-03-24' }), j2 = P.joinDates({ ...mix, target: '2027-03-24', target2: '2027-06-24' });
  ok(j.target === '2027-06-24' && j.early.type === 'sport' && !('target2' in j) && j2.target === '2027-06-24' && j2.early.type === 'boulder' && !P.joinDates({ ...mix, target2: mix.target }).early && !P.joinDates({ ...base, target2: '2027-01-24', early: two.early }).early, 'form dates become one plan');
  for (const date of ['2026-12-26', '2027-06-20']) { let no = false; try { P.generatePlan({ ...two, early: { type: 'sport', date } }, 'x'); } catch { no = true; } ok(no, 'rejects a first goal date of ' + date); }
  const wk = tp.items.filter(i => i.week === 6), upTo = structuredClone(tp); doneTo(upTo, upTo.items.findIndex(i => i.week === 6));
  const rep = P.missSessions(upTo, wk.map(i => i.id), D.addDays(wk.at(-1).date, 1)).plan, sends = rep.items.filter(i => i.phase === 'taper' && i.date <= '2027-03-24' && i.kind === 'project');
  ok(sends.length && rep.track.join() !== tp.track.join() && rep.items.filter(i => i.phase === 'taper').map(i => i.week).join() === tp.items.filter(i => i.phase === 'taper').map(i => i.week).join(), 'a repeated week never moves a send week');
  ok(P.rebuildPlan(rep, { ...two, early: { type: 'sport', date: '2027-04-14' } }, '2027-02-20').items.some(i => i.phase === 'taper' && i.kind === 'project' && i.date > '2027-04-07' && i.date <= '2027-04-14'), 'moving the first date moves its send week');
  for (let k = 0; k < 9; k++) { let z = P.generatePlan({ ...two, days: [[2, 4, 6], [1, 2, 4, 6], [2, 6]][k % 3] }, 'hd'); for (const { id, date } of structuredClone(z.items)) { const it = z.items.find(i => i.id === id); if (!it || it.status !== 'planned') continue; if ((k * 7 + it.week * 3 + D.weekday(date)) % 10 < [1, 4, 7][k % 3]) z = P.missSession(z, id, it.date).plan; else it.status = 'done'; } check(z, 'two date season ' + k); }
  // Advice linked to sessions
  for (const omit of [[], ['dynamic'], ['hang', 'crimp', 'dynamic'], TAGS2]) for (const kind of Object.keys(P.KINDS)) for (const sport of [false, true]) for (const week of [0, 1, 2, 3, 4, 5, 6, 7]) {
    const l = L.topicsFor({ kind, week }, { omit, sport, drill: P.drillName({ kind, week }) });
    ok(l.length <= 3 && (kind === 'hold' || omit === TAGS2 || l.length) && new Set(l.map(t => t.id)).size === l.length && !(omit.includes('dynamic') && l.some(t => ['dyno', 'deadpoint', 'board'].includes(t.id))) && !(omit.includes('hang') && l.some(t => t.id === 'fingers')), `advice for ${kind} without ${omit}`);
    if (['volume', 'technique'].includes(kind) && !omit.length) ok(l.length === 3 || l.length === 2, 'drill links to a topic');
  }
  ok(S.clean({ sessions: [], saved: ['dyno', 'dyno', 4, '<b>', 'slab'] }).saved.join() === 'dyno,slab' && S.clean({ sessions: [] }).saved.length === 0, 'saved topics are kept and cleaned');
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 12; k++) { let z = P.generatePlan({ ...mix, days: [[2, 4, 6], [1, 2, 4, 6], [2, 6]][k % 3] }, 'hz'); for (const { id, date } of structuredClone(z.items)) { const it = z.items.find(i => i.id === id); if (!it || it.status !== 'planned') continue; if (rnd() < [.1, .3, .7][k % 3]) z = P.missSession(z, id, it.date).plan; else it.status = 'done'; } check(z, 'hybrid season ' + k); }
}
{
  const q = P.generatePlan(base, 'sh'); q.items[0].status = 'done';
  ok(P.shiftProblem(q, '2026-12-25', 10, '2026-12-24') === '' && P.shiftProblem(q, q.items[11].date, -2, '2026-12-24').includes('one day') && P.shiftProblem(q, '2026-12-25', -5, '2026-12-24').includes('past') && P.shiftProblem(q, '2026-12-25', 0, '2026-12-24') && P.shiftProblem(q, '2030-01-01', 3, '2026-12-24').includes('No planned'), 'custom shift is checked');
}
{
  const limits = [undefined, 'female', 'male'].map(sex => JSON.stringify(R.limitsFor(base, { birth: '1996-06-01', sex }, '2026-12-24')));
  ok(limits.every(x => x === limits[0]), 'sex never changes the plan');
  const ids = (sex, birth) => PR.profileRules({ birth, sex }, 5, '2026-12-24').notes.map(n => n.id);
  ok(ids('female', '1996-06-01').join() === 'fuel,cycle,pregnancy' && ids('male', '1996-06-01').join() === 'fuel' && !ids(null, '1996-06-01').length && !ids('female', '2012-01-01').includes('pregnancy'), 'sex adds health notes only');
  for (const sex of ['female', 'male']) ok(PR.profileRules({ birth: '1996-06-01', sex }, 5, '2026-12-24').notes.every(n => /\w/.test(n.text) && !/undefined/.test(n.text) && n.s.every(x => x?.[1]?.startsWith('https'))), 'health notes have sources');
  ok(S.clean({ sessions: [], profile: { sex: 'female' } }).profile.sex === 'female' && S.clean({ sessions: [], profile: { sex: 'x' } }).profile.sex === null, 'sex is saved');
}
{
  const q = doneTo(P.generatePlan(base, 'm'), 1), i = q.items.findIndex((x, k) => k > 25 && x.kind === 'limit' && !x.deload), m = q.items[i];
  doneTo(q, i);
  const r = P.missSession(q, m.id, m.date), moved = r.plan.items.find(x => x.why);
  ok(q.items[i].status === 'planned', 'original plan is untouched');
  ok(moved?.kind === 'limit' && D.diffDays(m.date, moved.date) <= 7 && moved.week === m.week, 'a missed hard day takes an easier slot that week: ' + r.changes);
  check(r.plan, 'carry');
  const v = q.items.findIndex((x, k) => k > i && x.kind === 'volume'); doneTo(q, v);
  const e = P.missSession(q, q.items[v].id, q.items[v].date);
  ok(e.changes.length === 1 && e.plan.items.filter((x, k) => k !== v).every((x, k) => x.kind === q.items.filter((_, j) => j !== v)[k].kind), 'a missed easy day changes nothing else');
}
{
  const q = P.generatePlan(base, 'w'), wk = 9, ids = q.items.filter(i => i.week === wk); doneTo(q, q.items.indexOf(ids[0]));
  let r = { plan: q }, said = [];
  for (const i of ids) { r = P.missSession(r.plan, i.id, D.addDays(ids.at(-1).date, 1)); said.push(...r.changes); }
  const n = r.plan;
  ok(n.track[wk + 1] === wk && n.track.length === n.weeks && n.track.at(-1) === n.weeks - 1, 'a missed week is repeated: ' + n.track);
  ok(new Set(n.track).size === n.weeks - 1, 'exactly one training week is given up');
  ok(said.some(c => c.includes('is repeated')) && said.some(c => c.includes('one week shorter')), 'and it says so: ' + said);
  ok(n.items.find(i => i.date > ids.at(-1).date).ease, 'the first day back is lighter');
  check(n, 'repeat');
  const rb = P.rebuildPlan(n, { ...base, days: [1, 3, 5] }, D.addDays(ids.at(-1).date, 1));
  ok(rb.track.join() === n.track.join(), 'editing the plan keeps the repeated week'); check(rb, 'rebuild after repeat');
  const cl = S.clean({ sessions: [], plan: n }).plan;
  ok(JSON.stringify(cl.items) === JSON.stringify(n.items) && cl.track.join() === n.track.join(), 'missed state survives backup');
  ok((P.toICS(n).match(/BEGIN:VEVENT/g) || []).length === n.items.length - ids.length, 'missed sessions leave the calendar');
}
{
  const q = P.generatePlan(base, 'b'), first = q.items.slice(0, 4), r = P.missSessions(q, first.map(i => i.id), '2027-01-05');
  ok(r.plan.items.find(i => i.status === 'planned' && i.date >= '2027-01-05').kind === 'test' && r.changes.some(c => c.includes('repeated')) && r.changes.length <= 4, 'missing the opening week in one go: ' + r.changes.join(' / ')); check(r.plan, 'batch');
  const t = P.generatePlan(base, 'c'), two = t.items.filter(i => [9, 10].includes(i.week)); doneTo(t, t.items.indexOf(two[0]));
  const z = P.missSessions(t, two.map(i => i.id), D.addDays(two.at(-1).date, 1));
  ok(z.plan.track.slice(11, 14).join() === '9,10,11' && z.changes.some(c => c.includes('2 full weeks')), 'two lost weeks are repeated in order: ' + z.plan.track + ' ' + z.changes); check(z.plan, 'two weeks');
}
{
  let seed = 11, runs = 0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < combos.length; k += 7) {
    if ((k / 7) % parts !== part) continue;
    let q = P.generatePlan(combos[k], 'z'); const rate = [.15, .4, .8, 1][k % 4], ids = [];
    for (let day = q.input.start; day <= q.input.target; day = D.addDays(day, 1)) {
      const it = q.items.find(i => i.date === day && i.status === 'planned'); if (!it) continue;
      if (rnd() < .05) it.custom = true;
      if (rnd() < rate) { if (rnd() < .3) { ids.push(it.id); continue; } q = P.missSession(q, it.id, day).plan; } else it.status = 'done';
      while (ids.length && rnd() < .5) q = P.missSession(q, ids.pop(), D.addDays(day, 1)).plan;
    }
    runs++; check(q, 'season ' + k + ' miss rate ' + rate);
  }
  log(runs + ' simulated seasons with missed days');
}
{
  const q = P.generatePlan(base, 'u'); q.items[0].status = 'done';
  const now = D.addDays(q.items[5].date, 0), r1 = P.missSession(q, q.items[1].id, now);
  ok(!r1.plan.items.some(i => i.ease), 'no lighter day while earlier sessions are unanswered');
}
{
  const q = P.generatePlan(base, 'd'); for (const i of q.items.slice(0, 15)) i.status = D.weekday(i.date) === 4 ? 'missed' : 'done';
  ok(C.insights({ sessions: [], plan: q }, q.items[15].date).some(i => i.title.includes('Thursday')), 'notices a weekday that never works');
}
{ const { gradeHue } = await import('../js/grades.js'); for (const l of [BOULDER, SPORT]) ok(new Set(l.map(gradeHue)).size === l.length, 'every grade has its own color');
  for (const g of [...BOULDER, ...SPORT]) { const h = gradeHue(g); ok(Math.abs(h - 255) > 20 && Math.abs(h - 75) > 20, 'grade color clear of Flash and Redpoint: ' + g + ' ' + h); } }
// ---------- Researched content: shape, sources and safety ----------
const https = l => Array.isArray(l) && l.every(([n, u]) => n && /^https:\/\/\S+$/.test(u)), uniq = l => new Set(l).size === l.length;
const prose = t => typeof t === 'string' && t.trim().length > 0 && !/undefined|NaN|<[a-z]|—|!/.test(t);
const TAGS = Object.keys(P.LOADS);
ok(uniq(INJURIES.map(i => i.id)), 'injury ids are unique');
for (const i of INJURIES) ok([i.what, i.because, i.seek, ...i.ease].every(prose) && i.name && i.area && i.omit.length && i.omit.every(t => TAGS.includes(t)) && i.s.length && https(i.s) && (!i.first || i.omit.includes('climb')) && i.id !== 'custom', 'injury entry ' + i.id);
ok(uniq(L.TOPICS.map(t => t.id)), 'topic ids are unique');
for (const t of L.TOPICS) ok(L.CATEGORIES.includes(t.cat) && ['all', 'new', 'mid', 'adv'].includes(t.level) && t.b.length >= 3 && t.b.every(prose) && t.s.length && https(t.s) && https(t.v || []) && (t.v || []).every(([, u]) => u.includes('youtube.com/watch?v=')), 'topic entry ' + t.id);
for (const c of L.CATEGORIES) ok(L.TOPICS.some(t => t.cat === c), 'no empty category ' + c);
ok(uniq(W.EXERCISES.map(e => e.id)), 'exercise ids are unique');
for (const e of W.EXERCISES) ok(W.PHASES.some(p => p.key === e.phase) && prose(e.how) && prose(e.why) && e.min >= 1 && Number.isInteger(e.min) && e.omit.every(t => TAGS.includes(t)) && https(e.s), 'exercise entry ' + e.id);
const words = t => t.trim().split(/\s+/).length;
for (const kind of Object.keys(P.KINDS).filter(k => k !== 'hold')) for (const omit of [[], ...TAGS.map(t => [t]), TAGS, ...INJURIES.map(i => i.omit)]) for (const minutes of [30, 90, 240]) for (const youth of [false, true]) {
  const w = W.buildWarmup(kind, { minutes, omit, hangboard: true, sport: false, easy: 'V2 to V4', youth });
  ok(w.steps.length && words(w.intro) >= 50 && w.min === w.steps.reduce((a, x) => a + x.min, 0) && w.min <= Math.max(15, minutes * .5) && w.steps.every(x => !W.EXERCISES.find(e => e.id === x.id)?.omit.some(t => omit.includes(t)) && prose(x.how)), `warm-up ${kind} ${omit} ${minutes} ${youth}: ${w.min} min, ${words(w.intro)} words`);
}
for (const gapWeeks of [2, 3, 4]) for (const from of [1, 4, 9, 14]) {
  const q = P.generatePlan(base, 'cb'), k = q.items.findIndex(i => i.week === from); doneTo(q, k);
  const lostOnes = q.items.slice(k, k + gapWeeks * 3), now = D.addDays(lostOnes.at(-1).date, 1), r = P.missSessions(q, lostOnes.map(i => i.id), now).plan;
  const back = r.items.filter(i => i.status === 'planned' && i.date >= now);
  ok(back.filter(i => D.diffDays(back[0].date, i.date) < 14).every(i => !P.HARD.has(i.kind)), `no hard session or finger test in the two weeks after ${gapWeeks} weeks off, from week ${from}`);
}
{
  const unknown = R.withLimits({ ...base, years: 4 }, null, '2026-12-24'), t = P.generatePlan(unknown, 'na').items.map(i => P.sessionText(i, unknown)).join('\n');
  ok(!/deadlift|dumbbell|weighted|Max hangs|Repeaters|Finger test/.test(t), 'no birth date means no weights, hangs or finger test');
  const grown = P.generatePlan(base, 'ft').items.filter(i => i.kind === 'test').map(i => P.sessionText(i, base));
  ok(grown.length && grown.every(x => x.includes('Only if you have hung with weight')), 'every finger test carries the readiness check');
  ok(/not under 18/.test(T.PRESETS.max.hint) && T.timer.key === 'rest', 'timer warns about age and opens on rest');
}
const born = age => `${2026 - age}-06-01`;
{
  let n = 0;
  const people = [null, 9, 12, 15, 17, 25, 40, 55, 72], cases = [...INJURIES.map(i => ({ injuries: [i.id] })), ...TAGS.map(t => ({ injuries: ['custom'], customInjury: { name: 'x', omit: [t] } })), { injuries: ['custom'], customInjury: { name: 'x', omit: TAGS } }, { injuries: [] }];
  for (const type of ['boulder', 'sport']) for (const extra of cases) for (const cleared of [false, true]) for (const age of people) for (const days of [[2, 4, 6], [0, 1, 2, 4, 5, 6]]) for (const years of [0, 4]) {
    if (n++ % parts !== part) continue;
    const inp = R.withLimits({ ...base, type, ...(type === 'sport' && { goal: '5.13a', current: '5.11d' }), ...extra, cleared, days, years, target: '2027-03-24' }, age === null ? null : { birth: born(age) }, '2026-12-24');
    const q = P.generatePlan(inp, 's'), out = new Set(inp.load.omit); let bad = '', prev = null; const wk = {};
    for (const i of q.items) {
      if (inp.load.hold !== (i.kind === 'hold')) bad = 'hold ' + i.kind;
      if ((P.NEEDS[i.kind] || []).some(t => out.has(t))) bad = 'kind needs a removed load: ' + i.kind;
      if (i.kind !== 'hold') {
        const d = P.describe(i, inp), raw = P.content(i, inp).blocks;
        for (const [name, , tags = []] of raw) if (tags.some(t => out.has(t)) && d.blocks.some(([x]) => x === name)) bad = 'exercise uses a removed load: ' + name;
        if (raw.some(([, , t]) => t && t.some(x => !TAGS.includes(x)))) bad = 'unknown tag';
        if (!d.blocks.length) bad = 'empty session ' + i.kind;
        if (d.warmup?.steps.some(x => W.EXERCISES.find(e => e.id === x.id)?.omit.some(t => out.has(t)))) bad = 'warm-up uses a removed load';
      }
      if (P.HARD.has(i.kind)) { if (prev && D.diffDays(prev, i.date) <= (inp.load.gap || 1)) bad = 'hard days too close'; prev = i.date; wk[i.week] = (wk[i.week] || 0) + 1; }
    }
    if (inp.load.cap && Object.values(wk).some(x => x > inp.load.cap)) bad = 'over the weekly cap';
    if (/undefined|NaN/.test(P.toICS(q))) bad = 'calendar text';
    ok(!bad, `${bad} | ${type} ${JSON.stringify(extra)} age ${age} days ${days.length} years ${years}`);
  }
}
{
  ok(PR.ageFrom('2011-12-25', '2026-12-24') === 14 && PR.ageFrom('2011-12-24', '2026-12-24') === 15 && PR.ageFrom(null, '2026-12-24') === null && PR.ageFrom('2027-01-01', '2026-12-24') === null && PR.ageFrom('nope', '2026-12-24') === null, 'age counts whole birthdays');
  for (const a of [null, 5, 12, 15, 17, 18, 40, 65, 90]) { const x = PR.profileRules({ birth: a && born(a), heightCm: 170, weightKg: 60, apeCm: 3 }, 3, '2026-12-24'); ok(x.omit.every(t => TAGS.includes(t)) && x.notes.every(n => prose(n.title) && prose(n.text) && https(n.s)), 'profile rules at ' + a); }
  ok(PR.PROFILE_FACTS.every(f => f.field && prose(f.text) && https(f.s)), 'profile facts');
  const same = [45, 60, 90].map(kg => JSON.stringify(R.limitsFor(base, { birth: born(30), weightKg: kg, heightCm: 175 }, '2026-12-24')));
  ok(new Set(same).size === 1, 'body weight never changes the plan');
  const teen = R.withLimits(base, { birth: born(15) }, '2026-12-24'), q = P.generatePlan(teen, 't'), grown = R.withLimits(base, { birth: born(30) }, '2026-12-24');
  ok(!R.sameLimits(teen.load, grown.load), 'a teenager and an adult get different limits');
  q.items[0].status = 'done'; const f = R.refit(q, grown, '2027-01-10'); ok(f.items[0].status === 'done' && uniq(f.items.map(i => i.id)) && uniq(f.items.map(i => i.date)), 'new limits keep finished sessions');
  const old = R.upgradeInput({ ...base, injuries: undefined, injury: 'fingers' }); ok(old.injuries[0] === 'custom' && old.customInjury.omit.includes('hang') && !('injury' in old), 'old injury setting is carried over');
  const st = S.clean({ sessions: [], plan: { ...q, input: teen }, profile: { name: 'A', birth: born(15), heightCm: 170, spanCm: 175, weightKg: 60, units: 'metric', photo: 'p1' }, warmup: { name: 'W', on: true, steps: [{ id: 'a', ex: W.EXERCISES[0].id, min: 2 }, { id: 'b', name: 'Mine', how: 'x', min: 99 }, null] } });
  ok(st.profile.birth === born(15) && st.profile.photo === 'p1' && st.warmup.steps.length === 2 && st.warmup.steps[1].min === 30 && R.sameLimits(st.plan.input.load, teen.load), 'profile, warm-up and limits survive a backup');
  ok(S.clean({ sessions: [], profile: { birth: 'x', heightCm: '9', weightKg: -4, photo: '"><' }, warmup: { steps: 'x' } }).profile.photo === null, 'bad profile data is dropped');
}

p.items[0].status = 'done'; p.items[5].custom = true; p.items[20].custom = true;
const r = P.rebuildPlan(p, { ...base, days: [1, 3, 5] }, '2027-01-20');
ok(r.items.some(i => i.id === p.items[0].id && i.status === 'done') && r.items.some(i => i.id === p.items[20].id), 'rebuild keeps finished and custom');
ok(new Set(r.items.map(i => i.id)).size === r.items.length && new Set(r.items.map(i => i.date)).size === r.items.length, 'rebuild has no duplicates');
ok(r.items.filter(i => i.date >= '2027-01-20' && !i.custom).every(i => [1, 3, 5].includes(D.weekday(i.date))), 'rebuild uses new days');
const before = r.items.find(i => i.date > '2027-03-01' && i.status === 'planned'), d0 = before.date;
P.shiftPlan(r, '2027-03-01', 7); ok(before.date === D.addDays(d0, 7), 'shift moves');

{ const o = P.generatePlan(base, 'inj'); const h = o.items.find(i => i.kind === 'limit'); h.custom = true;
  ok(P.rebuildPlan(o, { ...base, injury: 'fingers', load: hurt('fingers') }, '2026-12-25').items.filter(i => i.date > '2026-12-24').every(i => !P.HARD.has(i.kind)), 'new injury softens custom sessions'); }
p.items[1].notes = 'Bring tape; brush, chalk\néè 山 '.repeat(10); p.items[2].status = 'skipped';
const cal = P.toICS(p), lines = cal.split('\r\n');
ok(lines.every(l => unescape(encodeURIComponent(l)).length <= 75), 'ics lines fold at 75 octets');
ok((cal.match(/BEGIN:VEVENT/g) || []).length === p.items.length - 1 && cal.startsWith('BEGIN:VCALENDAR') && cal.endsWith('END:VCALENDAR\r\n') && !/[^\r]\n/.test(cal), 'ics structure');
ok(cal.replace(/\r\n /g, '').includes('Bring tape\\; brush\\, chalk\\né'), 'ics escaping survives folding');
ok(/DTSTART:20261224T180000/.test(cal), 'ics start');

const ss = (await import('../js/samples.js')).sample('boulder', '2026-12-24', { minutes: 90, time: '18:00', injuries: [], weakness: 'none' }, x => x).sessions;
ss[0].climbs[0].notes = 'He said "go",\nthen fell'; ss.push({ ...ss[0], id: 'empty', climbs: [] });
const csv = S.toCSV(ss);
ok(csv.includes('"He said ""go"",\nthen fell"') && csv.split('\r\n').length === ss.flatMap(s => s.climbs.length || 1).reduce((a, b) => a + b, 0) + 2, 'csv quoting and row count');
const evil = S.clean({ sessions: [{ id: '"><img onerror=x>', date: '2026-01-01', type: 'x', rpe: 99, climbs: [{ grade: 'V99', status: 'flash' }, { grade: 'V3', status: 'flash', photos: ['a"b', 'ok1'] }] }, { date: 'nope' }, null], plan: { input: {} } });
ok(evil.sessions.length === 1 && /^[\w-]+$/.test(evil.sessions[0].id) && evil.sessions[0].climbs.length === 1 && evil.sessions[0].climbs[0].photos.join() === 'ok1' && evil.plan === null && evil.sessions[0].rpe === 10, 'import is sanitised');
const coverOf = c => S.clean({ sessions: [], cover: c }).cover;
ok(coverOf(undefined) === null && coverOf({ photo: '"><b>' }) === null && JSON.stringify(coverOf({ photo: 'p1', pos: 400 })) === '{"photo":"p1","pos":100}', 'Dashboard photo is kept and cleaned');
const withVideo = v => S.clean({ sessions: [{ date: '2026-01-01', climbs: [{ grade: 'V3', status: 'flash', videos: v }] }] }).sessions[0].climbs[0].videos;
ok(withVideo(undefined).length === 0 && withVideo('x').length === 0, 'old entries without videos still load');
ok(JSON.stringify(withVideo([{ id: 'v1', secs: 30, size: 5e7, still: 'p1' }])) === '[{"id":"v1","secs":30,"size":50000000,"still":"p1"}]', 'videos survive a reload');
ok(JSON.stringify(withVideo([{ id: '"><b>' }, null, { id: 'v2', secs: '<b>', size: -1, still: '"' }])) === '[{"id":"v2","secs":0,"size":0,"still":null}]', 'bad video entries are cleaned');
const round = S.clean(JSON.parse(JSON.stringify({ sessions: ss, plan: p, lastGrade: { boulder: 'V5' } })));
ok(JSON.stringify(round.plan.items) === JSON.stringify(p.items) && round.sessions.length === ss.length && round.lastGrade.boulder === 'V5', 'backup round trip');
localStorage.setItem('crux.v1', '{broken'); S.load();
ok(!S.loadedClean && Object.keys(localStorage.d ?? localStorage).some(k => k.includes('unreadable')), 'unreadable data is set aside');

const st = { sessions: ss, plan: p, activeId: null };
ok(C.insights(st, '2026-12-24').every(i => i.title && !/undefined|NaN/.test(i.text)), 'insights');
ok(C.insights({ sessions: [], plan: null }, '2026-12-24').length === 1, 'insights when empty');
ok(C.goalBase([], base).map(x => x.grade).join() === 'V9,V8,V7,V6', 'goal base');
ok(C.aiPrompt(st, '2026-12-24', 'hi').includes('My question: hi'), 'ai prompt');
if (T) {
  const s = T.segments(T.PRESETS.repeaters);
  ok(s.filter(x => x.k === 'Go').length === 18 && s.reduce((a, x) => a + x.s, 0) === 8 + 3 * (6 * 7 + 5 * 3) + 2 * 180, 'repeater timing');
  ok(T.locate(s, 8).seg.k === 'Go' && T.locate(s, 15.5).seg.k === 'Off' && T.locate(s, 1e6) === null, 'timer position');
}
// ---------- Imported climbs, review flags and weekday times ----------
if (part === 0) {
  const Ch = await import('../js/charts.js');
  const one = (climb, more = {}) => S.clean({ sessions: [{ date: '2026-12-20', ...more, climbs: [{ grade: 'V3', status: 'flash', ...climb }] }] }).sessions[0];
  const extra = { stars: 4, orig: 'V3+', url: 'https://www.mountainproject.com/route/1/x', tag: 'Onsight', src: 'ticks.csv row 2', review: true };
  const full = one(extra, { batch: 'imp1' }), again = S.clean(JSON.parse(JSON.stringify({ sessions: [full] }))).sessions[0];
  ok(JSON.stringify(again) === JSON.stringify(full) && again.batch === 'imp1' && Object.entries(extra).every(([k, v]) => again.climbs[0][k] === v), 'imported fields survive a reload');
  const bare = one({}), old = bare.climbs[0];
  ok(old.stars === null && ['orig', 'url', 'tag', 'src'].every(k => old[k] === '') && !('review' in old) && !('batch' in bare), 'old climbs load without the new fields');
  for (const v of [0, 6, 2.5, '3', '<b>', -1, true, {}]) ok(one({ stars: v }).climbs[0].stars === null, 'bad stars ' + v);
  for (const v of ['javascript:alert(1)', 'http://www.mountainproject.com/a', 'https://www.mountainproject.com.evil.test/a', 'https://evil.test/https://www.mountainproject.com/', 7, ['https://www.mountainproject.com/']]) ok(one({ url: v }).climbs[0].url === '', 'bad link ' + v);
  for (const v of ['yes', 1, 'true', false, null]) ok(!('review' in one({ review: v }).climbs[0]), 'only true flags a review: ' + v);
  const long = one({ orig: 'x'.repeat(99), tag: 'x'.repeat(99), src: 'x'.repeat(999), url: extra.url + 'x'.repeat(999) }, { batch: '"><b>' });
  ok(long.climbs[0].orig.length === 20 && long.climbs[0].tag.length === 80 && long.climbs[0].src.length === 160 && long.climbs[0].url.length === 200 && !('batch' in long), 'imported text is limited');

  const climb = (grade, status, more) => ({ grade, status, ...more });
  const log = S.clean({ sessions: [{ date: '2026-12-20', batch: 'imp1', climbs: [climb('V3', 'redpoint'), ...Array.from({ length: 12 }, () => climb('V9', 'flash', { review: true }))] }] }).sessions;
  ok(!isSend(log[0].climbs[1]) && isSend(log[0].climbs[0]), 'a climb to review is not a send');
  ok(Ch.hardest(log, 'boulder').grade === 'V3' && Ch.climbsOf(log, 'boulder').length === 1 && !Ch.pyramid(log, 'boulder').includes('V9'), 'nor the hardest, nor in the charts');
  ok(C.goalBase(log, base).every(r => r.grade === 'V3' || !r.have), 'nor in the goal base');
  const said = C.insights({ sessions: log, plan: P.generatePlan(base, 'rv') }, '2026-12-21');
  ok(!said.some(i => /V9|flash|mix/.test(i.title)), 'nor in insights: ' + said.map(i => i.title));
  ok(!C.aiPrompt({ sessions: log, plan: null }, '2026-12-21', '').includes('V9'), 'nor in the AI question');
  const imported = S.clean({ sessions: [1, 2, 3].map(n => ({ date: `2026-12-0${n}`, batch: 'imp1', climbs: [climb('V3', 'flash')] })) }).sessions;
  ok(!C.insights({ sessions: imported, plan: null }, '2026-12-21').some(i => /in a row|very hard/.test(i.title)), 'old imports are not read as current load');

  const [head, ...rows] = S.toCSV([full, bare]).slice(1).trim().split('\r\n');
  ok(head === 'date,location,discipline,grade,status,attempts,climb,climb_notes,photos,videos,session_effort,session_notes,session_id,stars,original_grade,route_link,style,needs_review,pitches', 'csv columns: ' + head);
  ok(rows[0].endsWith(`,4,V3+,${extra.url},Onsight,yes,`) && rows[1].endsWith(`,${bare.id},,,,,,`), 'csv imported values');

  const inp = { ...base, times: { 2: '07:30', 6: '10:00' } };
  ok(P.timeFor(inp, '2026-12-29') === '07:30' && P.timeFor(inp, '2026-12-31') === '18:00' && P.timeFor(base, '2026-12-29') === '18:00', 'weekday time beats the usual one');
  const q = P.generatePlan(inp, 'tm');
  ok(JSON.stringify(q.items) === JSON.stringify(P.generatePlan(base, 'tm').items), 'times never change the sessions');
  const [tue, thu, sat] = [2, 4, 6].map(d => q.items.find(i => D.weekday(i.date) === d)), own = { ...tue, id: 'own', time: '06:15' };
  const ics = P.toICS(q, [tue, thu, sat, own]);
  ok([[tue, '0730'], [thu, '1800'], [sat, '1000'], [own, '0615']].every(([i, t]) => ics.includes(`DTSTART:${i.date.replace(/-/g, '')}T${t}00`)), 'calendar uses each day, and a session time wins');
  const kept = x => JSON.stringify(x.input.times) === JSON.stringify(inp.times);
  ok(kept(q) && kept(P.rebuildPlan(q, inp, '2027-01-05')) && kept(R.refit(q, inp, '2027-01-05')) && kept(P.missSessions(q, q.items.slice(0, 6).map(i => i.id), '2027-01-10').plan) && P.joinDates(inp).times === inp.times, 'times survive re-planning');
  const saved = t => S.clean({ sessions: [], plan: { ...q, input: { ...base, times: t } } }).plan.input;
  ok(JSON.stringify(saved(inp.times).times) === JSON.stringify(inp.times), 'times survive a backup');
  for (const t of [undefined, null, 'x', ['07:00'], {}, { 7: '07:00', x: '07:00', '-1': '07:00', '02': '07:00' }, { 1: '25:00', 2: '12:60', 3: '7:00', 4: 700, 5: ['07:00'], 6: '18:00' }]) ok(!('times' in saved(t)), 'junk times are dropped: ' + JSON.stringify(t));
}

log(`part ${part + 1} of ${parts}: ${pass} passed, ${fail} failed. ${texts} sessions checked.`);
