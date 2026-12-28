// Run from the project folder: jsc -m tests/log.js
globalThis.localStorage ??= { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; } };
globalThis.structuredClone ??= o => JSON.parse(JSON.stringify(o));
const G = await import('../js/grades.js');
const S = await import('../js/store.js');
const H = await import('../js/charts.js');
const log = globalThis.print ?? console.log;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; log('FAIL ' + m); } };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)}`);
const reload = raw => S.clean(JSON.parse(JSON.stringify(raw)));

same(G.TYPES, { boulder: 'Bouldering', sport: 'Sport', trad: 'Trad' }, 'types');
same(['boulder', 'sport', 'trad'].map(G.isRope), [false, true, true], 'isRope');
ok(G.gradesFor('trad') === G.SPORT && G.gradesFor('sport') === G.SPORT && G.gradesFor('boulder') === G.BOULDER, 'grade lists');
same([G.gradeIndex('trad', '5.9'), G.gradeAt('trad', 99), G.boulderLevel('trad', 24)], [4, '5.14d', 11], 'trad grades act like sport');
same(Object.keys(G.STATUS), ['onsight', 'flash', 'redpoint', 'project'], 'status order');
same(G.STATUS.onsight, { label: 'Onsight', tip: 'First try, no tips', send: true }, 'onsight');
same(Object.keys(G.STATUS).map(status => G.firstTry({ status })), [true, true, false, false], 'firstTry');
ok(G.isSend({ status: 'onsight' }) && !G.isSend({ status: 'onsight', review: true }), 'onsight is a send unless in review');
same([G.triesFor('onsight', 5), G.triesFor('flash', 5), G.triesFor('redpoint', 1), G.triesFor('redpoint', 6), G.triesFor('project', 1), G.triesFor('project', 9)], [1, 1, 2, 6, 1, 9], 'triesFor');

const climb = (grade, status, o) => ({ id: `c${grade}${status}`.replace(/\W/g, ''), grade, status, attempts: 1, photos: [], videos: [], ...o });
const ses = (type, climbs, o) => ({ id: `s-${type}`, date: '2025-06-01', type, climbs, ...o });
const load = (...sessions) => reload({ sessions }).sessions;

// Old saves
const old = load(ses('sport', [climb('5.9', 'flash')]), ses('boulder', [climb('V3', 'redpoint')]));
same(old.map(s => s.type), ['sport', 'boulder'], 'old types');
same([old[0].climbs[0].pitches, old[0].climbs[0].status, 'pitches' in old[1].climbs[0]], [1, 'flash', false], 'old save gets one pitch on ropes only');
same(load(...old), old, 'round trip is stable');

// Trad and onsight
const trad = load(ses('trad', [climb('5.9', 'onsight', { pitches: 4 }), climb('V3', 'flash'), climb('5.8', 'nope')]))[0];
same([trad.type, trad.climbs.map(c => [c.grade, c.status, c.pitches])], ['trad', [['5.9', 'onsight', 4]]], 'trad session');
same(load(ses('boulder', [climb('V3', 'onsight', { pitches: 5 })]))[0].climbs.map(c => [c.status, 'pitches' in c]), [['onsight', false]], 'boulder onsight, no pitches');
same(load(ses('ice', [climb('V3', 'flash')]), ses(undefined, [])).map(s => s.type), ['boulder', 'boulder'], 'unknown type');
for (const [v, want] of [[1, 1], [100, 100], [101, 100], [0, 1], [-7, 1], [2.6, 3], ['12', 12], ['', 1], [null, 1], [undefined, 1], ['lots', 1], [NaN, 1], [{}, 1]]) {
  same(load(ses('sport', [climb('5.9', 'flash', { pitches: v })]))[0].climbs[0].pitches, want, `pitches ${String(v)}`);
}
same(reload({ sessions: [], lastGrade: { trad: '5.10a', sport: '5.9', boulder: 'V2' } }).lastGrade, { boulder: 'V2', sport: '5.9', trad: '5.10a' }, 'lastGrade');
same(reload({ sessions: [], lastGrade: { trad: 'V2' } }).lastGrade, {}, 'bad trad lastGrade');

// Plans
const input = { type: 'trad', goal: '5.11a', current: '5.9', start: '2025-01-01', target: '2025-06-01', days: [2, 4], minutes: 90, time: '18:00', years: 3, weakness: 'none', injuries: [] };
const item = { id: 'i1', date: '2025-01-02', kind: 'technique', phase: 'base' };
const plan = (o, items = [item]) => reload({ sessions: [], plan: { id: 'p1', weeks: 4, phases: [], items, input: { ...input, ...o } } }).plan;
const tp = plan({});
same([tp.input.type, tp.input.goal, tp.input.current, 'rope' in tp.input], ['trad', '5.11a', '5.9', false], 'trad plan');
same(reload({ sessions: [], plan: tp }).plan, tp, 'trad plan round trip');
ok(plan({ goal: 'V5' }) === null, 'trad plan needs sport grades');
same([plan({ type: 'sport', rope: 'trad' }).input.type, 'rope' in plan({ type: 'sport', rope: 'trad' }).input], ['sport', false], 'rope only on hybrid');
const hy = { type: 'hybrid', goal: 'V6', current: 'V4', goal2: '5.12a', current2: '5.11a' };
same([undefined, 'sport', 'trad', 'both', 'ice', 3].map(rope => plan({ ...hy, rope }).input.rope), ['sport', 'sport', 'trad', 'both', 'sport', 'sport'], 'hybrid rope');
const both = plan({ ...hy, rope: 'both', early: { type: 'sport', date: '2025-03-01' } }, [{ ...item, disc: 'sport' }, { ...item, id: 'i2', disc: 'trad' }]);
same([both.input.early.type, both.items.map(i => i.disc)], ['sport', ['sport', undefined]], 'early and disc stay boulder or sport');
same(reload({ sessions: [], plan: both }).plan, both, 'hybrid plan round trip');

// CSV
const rows = S.toCSV([...load(ses('trad', [climb('5.9', 'onsight', { pitches: 3 })])), ...load(ses('boulder', [climb('V3', 'flash')], { date: '2025-06-02' })), ...load(ses('sport', [], { date: '2025-06-03' }))]).trim().split('\r\n').map(r => r.split(','));
same([rows[0].at(-1), rows[0].length], ['pitches', 19], 'pitches column is last');
ok(rows.every(r => r.length === 19), 'row widths');
same(rows.slice(1).map(r => [r[2], r[4], r.at(-1)]), [['Trad', 'Onsight', '3'], ['Bouldering', 'Flash', ''], ['Sport', '', '']], 'CSV rows');
same(S.toCSV([ses('sport', [climb('5.9', 'flash')])]).trim().split(',').at(-1), '1', 'rope climb not yet reloaded');

// Charts
const sends = load(ses('trad', [climb('5.9', 'onsight'), climb('5.9', 'flash'), climb('5.9', 'redpoint'), climb('5.8', 'flash')]), ses('sport', [climb('5.10a', 'flash')]));
const py = H.pyramid(sends, 'trad');
ok(py.includes('aria-label="5.9: 1 onsighted, 1 flashed, 1 redpointed"') && py.includes('aria-label="5.8: 1 flashed, 0 redpointed"'), 'pyramid aria');
ok(['onsight', 'flash', 'redpoint'].every(k => py.includes(`<i class="${k}" style="flex:1">`)) && py.includes('<span class="py-n">3</span>'), 'pyramid bars');
ok(py.includes('<i class="onsight"></i>Onsight') && py.includes('data-type="trad"') && !py.includes('5.10a'), 'legend and trad only');
ok(!H.pyramid(sends, 'sport').includes('onsight'), 'no onsight legend without one');
for (const [statuses, want] of [[['redpoint', 'flash', 'onsight'], 'onsight'], [['onsight', 'redpoint', 'flash'], 'onsight'], [['redpoint', 'flash'], 'flash'], [['flash', 'redpoint'], 'flash']]) {
  same(H.hardest(load(ses('trad', statuses.map(s => climb('5.9', s)))), 'trad').status, want, `hardest ${statuses}`);
}
same(H.hardest(load(ses('trad', [climb('5.9', 'onsight'), climb('5.10a', 'redpoint')])), 'trad').grade, '5.10a', 'grade beats style');
same([H.hardest(sends, 'trad').grade, H.hardest(sends, 'sport').grade], ['5.9', '5.10a'], 'trad is separate from sport');

// Demo data still loads unchanged
const { sample } = await import('../js/samples.js');
const demo = sample('boulder', '2026-01-01', { minutes: 90, time: '18:00', injuries: [], weakness: 'none' }, x => x).sessions;
const kept = load(...demo);
same([kept.length, kept.flatMap(s => s.climbs).length], [26, demo.flatMap(s => s.climbs).length], 'demo data');
log(`log: ${pass} passed, ${fail} failed.`);
