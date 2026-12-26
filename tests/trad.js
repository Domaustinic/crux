// Trad plans are sport plans with other words. Run from the project folder: jsc -m tests/trad.js
globalThis.localStorage ??= { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; } };
globalThis.structuredClone ??= o => JSON.parse(JSON.stringify(o));
globalThis.document ??= { addEventListener() {} };
globalThis.TextEncoder ??= class { encode(s) { return { length: unescape(encodeURIComponent(s)).length }; } };
const D = await import('../js/dates.js');
const P = await import('../js/plan.js');
const C = await import('../js/coach.js');
const R = await import('../js/rules.js');
const S = await import('../js/store.js');
const log = globalThis.print ?? console.log;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; log('FAIL ' + m); } };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), m);

const none = { omit: [], hold: false, cap: null, gap: null, youth: false, names: [], forAge: false };
const base = { type: 'sport', goal: '5.12a', current: '5.11a', start: '2026-12-24', target: '2027-06-24', days: [2, 4, 6], minutes: 90, time: '18:00', years: 4, weakness: 'none', injuries: [], customInjury: { name: '', omit: [] }, cleared: false, load: none, weakText: '', weakFocus: 'technique', hangboard: true, weights: true };

// ---------- A trad plan is a sport plan ----------
const DAYS = [[1], [2, 6], [2, 4, 6], [1, 2, 3], [1, 2, 4, 6], [1, 2, 3, 4, 5], [0, 1, 2, 4, 5, 6]];
const SPANS = [6, 13, 45, 90, 182, 365, 731];
const HURT = [[], ['maxgrip', 'crimp', 'pocket', 'hang', 'dynamic', 'pump'], ['fall'], ['pump'], ['climb']];
const WEAK = ['none', 'fingers', 'power', 'endurance', 'head', 'custom', 'body', 'technique'];
const WHO = [['5.5', '5.9', 0], ['5.8', '5.10a', 1], ['5.11a', '5.12a', 4], ['5.14d', '5.14d', 8]];
// The bolts or top rope line is the only thing a trad session adds.
const text = P.GEAR.join(': ') + '\n', plain = (i, inp) => { const d = P.describe(i, inp); return { ...d, blocks: d.blocks.filter(b => b[0] !== P.GEAR[0]) }; };
let n = 0;
for (let k = 0; k < 60; k++) {
  const [current, goal, years] = WHO[k % WHO.length];
  let inp = { ...base, days: DAYS[k % DAYS.length], target: D.addDays(base.start, SPANS[(k * 3) % SPANS.length]), minutes: [45, 90, 180][k % 3], weakness: WEAK[k % WEAK.length], current, goal, years, hangboard: k % 4 !== 1, load: { ...none, omit: HURT[(k * 7) % HURT.length], hold: k % 29 === 28, youth: k % 6 === 5 } };
  if (k % 2) inp = R.withLimits({ ...inp, injuries: k % 10 === 1 ? ['custom'] : [], customInjury: { name: 'knee', omit: ['knee'] } }, { birth: ['2015-05-01', '2011-05-01', '1990-05-01', ''][(k >> 1) % 4] }, base.start);
  const s = P.generatePlan(inp, 'p'), t = P.generatePlan({ ...inp, type: 'trad' }, 'p'), tag = 'input ' + k;
  ok(t.input.type === 'trad', 'stays trad ' + tag);
  eq([t.weeks, t.phases, t.track, t.items, { ...t.input, type: 'sport' }], [s.weeks, s.phases, s.track, s.items, s.input], 'same plan ' + tag);
  for (let i = 0; i < t.items.length; i += k % 5 ? 3 : 1) { n++; eq(plain(t.items[i], t.input), P.describe(s.items[i], s.input), `same session ${tag} ${t.items[i].date}`); }
  eq(P.assess(t.input), P.assess(s.input), 'same verdict ' + tag);
  // Missing a fortnight and editing limits go the same way too.
  if (t.items.length > 14 && k % 3 === 0) {
    const gone = t.items.slice(3, 10).map(i => i.id), at = t.items[10].date;
    const a = P.missSessions(t, gone, at), b = P.missSessions(s, gone, at);
    eq([a.plan.items, a.changes], [b.plan.items, b.changes], 'same after missed ' + tag);
    const hurt = { ...t.input, load: { ...none, omit: ['fall', 'maxgrip'] } };
    eq(R.refit(t, hurt, at).items, R.refit(s, { ...hurt, type: 'sport' }, at).items, 'same refit ' + tag);
  }
}
ok(n > 300, 'sessions compared: ' + n);

// ---------- Hybrid: the rope choice only changes words ----------
const mix = { ...base, type: 'hybrid', goal: 'V8', current: 'V6', goal2: '5.13a', current2: '5.12a' };
const words = t => t.replace(/Sport\/trad|Trad/g, 'Sport').replace(/sport\/trad/g, 'sport');
for (const more of [{}, { load: { ...none, omit: ['fall'] } }, { early: { type: 'sport', date: '2027-03-24' } }, { days: [1, 2, 3, 4, 5], weakness: 'head' }]) {
  const plans = [undefined, 'sport', 'trad', 'both'].map(rope => P.generatePlan({ ...mix, ...more, ...(rope && { rope }) }, 'h'));
  for (const q of plans.slice(1)) {
    eq([q.weeks, q.phases, q.items], [plans[0].weeks, plans[0].phases, plans[0].items], 'hybrid items ' + q.input.rope);
    eq(q.items.map(i => plain(i, q.input)), plans[0].items.map(i => P.describe(i, plans[0].input)), 'hybrid sessions ' + q.input.rope);
    ok(q.items.map(i => words(P.sessionText(i, q.input).replace(text, ''))).join() === plans[0].items.map(i => P.sessionText(i, plans[0].input)).join(), 'hybrid text ' + q.input.rope);
  }
  eq(plans.map(q => [...new Set(q.items.map(i => P.discLabel(i, q.input)))].filter(Boolean).sort()), [['Bouldering', 'Sport'], ['Bouldering', 'Sport'], ['Bouldering', 'Trad'], ['Bouldering', 'Sport/trad']].map(l => l.sort()), 'hybrid labels');
}

// ---------- Hard tries, laps and falls never sit on placed gear without the warning ----------
for (const input of [{ ...base, type: 'trad' }, { ...base, type: 'trad', weakness: 'head' }, { ...mix, rope: 'trad' }, { ...mix, rope: 'both', weakness: 'head' }]) {
  const p = P.generatePlan(input, 'g');
  let seen = 0;
  for (const i of p.items) {
    const d = P.describe(i, p.input), has = d.blocks.some(b => b[0] === P.GEAR[0]), rope = P.discOf(i, p.input) === 'sport';
    const need = rope && (['project', 'pe', 'test', 'endurance'].includes(i.kind) || d.blocks.some(b => b[0] === 'Falling practice'));
    if (has) seen++;
    ok(has === need, `gear line ${input.type} ${i.kind} ${i.date}`);
  }
  ok(seen > 0, 'gear line shows');
}
{ const p = P.generatePlan(base, 'g'); ok(!p.items.some(i => P.describe(i, p.input).blocks.some(b => b[0] === P.GEAR[0])), 'no gear line in sport plans'); }

// ---------- What the screens use ----------
const of = rope => ({ ...mix, ...(rope && { rope }) });
const tradIn = { ...base, type: 'trad' };
eq([base, tradIn, of(), of('sport'), of('trad'), of('both'), { ...base, rope: 'trad' }].map(P.ropeName), ['Sport', 'Trad', 'Sport', 'Sport', 'Trad', 'Sport/trad', 'Sport'], 'rope names');
const item = (kind, disc) => ({ kind, disc });
for (const [inp, want] of [[base, 'sport'], [tradIn, 'trad'], [of(), 'sport'], [of('trad'), 'trad'], [of('both'), 'sport']]) {
  for (const k of ['limit', 'power', 'fingers', 'easyfingers']) ok(P.logTypeOf(item(k), inp) === 'boulder', `${k} is logged as bouldering`);
  for (const k of ['pe', 'endurance']) ok(P.logTypeOf(item(k), inp) === want, `${k} is logged as ${want}`);
  ok(P.logTypeOf(item('volume', 'sport'), inp) === want && P.discOf(item('volume', 'sport'), inp) === 'sport', 'rope volume ' + want);
  ok(inp.type !== 'hybrid' || P.logTypeOf(item('volume', 'boulder'), inp) === 'boulder', 'boulder volume');
}
ok(P.logTypeOf(item('volume'), { ...base, type: 'boulder' }) === 'boulder', 'boulder plan');
ok(P.discOf(item('volume'), tradIn) === 'sport' && P.discLabel(item('volume'), tradIn) === '', 'trad counts as sport');
eq([[base, 'sport'], [tradIn, 'trad'], [of(), 'sport'], [of('trad'), 'sport'], [of('both'), 'sport'], [of('both'), 'boulder']].map(([i, t]) => P.logTypesOf(i, t)), [['sport'], ['trad'], ['sport'], ['trad'], ['sport', 'trad'], ['boulder']], 'types toward a goal');
eq(P.goalsOf(of('both')).map(g => [g.type, P.logTypesOf(g, g.type)]), [['boulder', ['boulder']], ['sport', ['sport', 'trad']]], 'types from a hybrid goal entry');
eq(P.goalsOf(tradIn).map(g => g.type), ['trad'], 'a trad goal is trad');
ok(P.goalText(tradIn) === '5.12a' && P.goalText(of('trad')) === 'V8 and 5.13a', 'goal text');
ok(!/sport/i.test(P.toICS(P.generatePlan(of('trad'), 'c')).replace(/\r\n /g, '').match(/SUMMARY:.*|X-WR.*/g).join()), 'trad hybrid calendar titles');

// ---------- Switching keeps what you did ----------
const was = P.generatePlan(base, 'sw');
for (const i of was.items.slice(0, 8)) i.status = 'done';
const kept = was.items.slice(0, 8), now = D.addDays(kept.at(-1).date, 1);
const toTrad = R.refit(was, tradIn, now), toMix = R.refit(toTrad, of('trad'), now);
eq(toTrad.items.slice(0, 8), kept, 'sport to trad keeps done sessions');
ok(toTrad.input.type === 'trad' && toTrad.items.length === was.items.length, 'trad after switching');
eq(toMix.items.slice(0, 8), kept.map(i => ({ ...i, disc: 'sport' })), 'trad to hybrid keeps done sessions as rope');
ok(toMix.items.some(i => i.disc === 'boulder'), 'hybrid has bouldering ahead');
const back = S.clean(JSON.parse(JSON.stringify({ sessions: [], plan: toTrad }))).plan;
ok(back?.input.type === 'trad', 'a trad plan survives a backup');

// ---------- Coach ----------
const climb = (status, grade = '5.9', more = {}) => ({ grade, status, attempts: status === 'redpoint' ? 2 : 1, photos: [], videos: [], ...more });
const session = (date, type, climbs) => ({ id: type + date, date, type, climbs, notes: '', rpe: null });
const sessions = [session('2026-12-20', 'trad', [...Array.from({ length: 6 }, () => climb('onsight')), ...Array.from({ length: 5 }, () => climb('flash')), climb('redpoint', '5.11b', { pitches: 4 })])];
const plan = P.generatePlan({ ...tradIn, start: '2026-12-01' }, 'co'), said = C.insights({ sessions, plan }, '2026-12-21');
ok(said.some(i => i.title === 'You send 92% of your trad routes first try'), 'onsights are first try: ' + said.map(i => i.title));
ok(said.some(i => i.title.startsWith('You have sent 5.11b')), 'trad sends count toward a trad plan');
ok(!C.insights({ sessions, plan: P.generatePlan(base, 'co2') }, '2026-12-21').some(i => i.title.startsWith('You have sent')), 'not toward a sport plan');
ok(C.insights({ sessions, plan: P.generatePlan(of('both'), 'co3') }, '2026-12-21').every(i => !/undefined|NaN/.test(i.title + i.text)), 'hybrid coach');
ok(C.goalBase(sessions, tradIn).find(r => r.grade === '5.11b').have === 1 && C.goalBase(sessions, { ...tradIn, goal: '5.10a' })[0].have === 11, 'trad goal base');
ok(C.goalBase(sessions, base).every(r => !r.have) && C.goalBase(sessions, P.goalsOf({ ...of('both'), goal2: '5.10a' })[1])[0].have === 11, 'goal base by rope');
const both = C.insights({ sessions: [...sessions, session('2026-12-19', 'sport', Array.from({ length: 12 }, () => climb('project')))], plan: null }, '2026-12-21').map(i => i.title);
ok(both.includes('100% of your route log is unsent') && both.some(t => t.includes('trad routes')), 'sport and trad are read apart: ' + both);
const ask = C.aiPrompt({ sessions, plan }, '2026-12-21', '');
ok(ask.includes('5.12a trad (current best 5.11a)') && ask.includes('2026-12-20 trad') && ask.includes('5.9 onsight') && ask.includes('5.11b redpoint x2 (4 pitches)') && !/sport/i.test(ask.replace('sports', '')), 'ai prompt for trad: ' + ask);
ok(C.aiPrompt({ sessions: [], plan: P.generatePlan(of('both'), 'x') }, '2026-12-24', '').includes('5.13a sport/trad'), 'ai prompt for both');

log(`trad: ${pass} passed, ${fail} failed.`);
