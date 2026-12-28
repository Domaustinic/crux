// Run from the project folder: jsc -m tests/clips.js
globalThis.localStorage ??= { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; } };
globalThis.structuredClone ??= o => JSON.parse(JSON.stringify(o));
const S = await import('../js/store.js');
const C = await import('../js/coach.js');
const R = await import('../js/rules.js');
const { split, findTopics } = await import('../js/text.js');
const { APP, ABOUT, LOGO } = await import('../js/name.js');
const { TOPICS } = await import('../js/library.js');
const V = await import('../js/clips.js');
const log = globalThis.print ?? console.log;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; log('FAIL ' + m); } };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)}`);
const reload = raw => S.clean(JSON.parse(JSON.stringify(raw)));
const climb = (videos, o) => ({ id: 'c1', name: '', grade: 'V3', status: 'project', attempts: 2, photos: [], videos, ...o });
const ses = (climbs, o) => ({ id: 's1', date: '2026-01-02', type: 'boulder', climbs, ...o });
const one = c => reload({ sessions: [ses([c])] }).sessions[0].climbs[0];

// Saved clip notes
const full = { id: 'v1', secs: 12, size: 9, still: 'p1', first: 1.25, end: 9.5, result: 'fell', why: 'foot', next: 'Right foot first', diff: 'Hips closer' };
same(one(climb([full])).videos[0], full, 'clip notes survive a reload');
same(one(climb([{ id: 'v1', secs: 12, size: 9, still: null }])).videos[0], { id: 'v1', secs: 12, size: 9, still: null }, 'old clips are unchanged');
same(one(climb([{ id: 'v1', secs: 1, size: 1, still: null, first: -1, end: 'x', result: 'toString', why: 'constructor', next: 5 }])).videos[0], { id: 'v1', secs: 1, size: 1, still: null }, 'bad clip notes are dropped');
same(one(climb([{ ...full, next: 'x'.repeat(500) }])).videos[0].next.length, 200, 'long note is cut');
const beta = { photo: 'p1', holds: [{ x: .5, y: .25, limb: 'lh', note: 'Side pull' }] };
same(one(climb([], { beta })).beta, beta, 'beta survives a reload');
ok(!('beta' in one(climb([], { beta: { photo: '../x', holds: [] } }))) && !('beta' in one(climb([]))), 'no beta without a picture');
same(one(climb([], { beta: { photo: 'p1', holds: [{ x: 2, y: 0 }, { x: 0, y: 1, limb: 'toString', note: 3 }, null] } })).beta.holds, [{ x: 0, y: 1, limb: 'rh', note: '' }], 'bad holds are dropped');

// 18 or over
const inp = { years: 5, injuries: [] }, now = '2026-06-01';
same(R.limitsFor(inp, {}, now).omit, ['crimp', 'hang', 'dynamic'], 'unknown age stays careful');
same([R.limitsFor(inp, { adult: true }, now).omit, R.limitsFor(inp, { adult: true }, now).forAge], [[], false], 'confirmed adult has no age limits');
ok(R.limitsFor(inp, { adult: true, birth: '2012-01-01' }, now).youth && R.limitsFor(inp, { adult: true, birth: '2012-01-01' }, now).omit.length === 3, 'a birth date under 18 beats the tick');
same(R.limitsFor(inp, { adult: 'yes' }, now).omit.length, 3, 'only true counts');
same([reload({ sessions: [], profile: { adult: true } }).profile.adult, 'adult' in reload({ sessions: [], profile: { adult: 1 } }).profile], [true, false], 'adult is saved');

// Falls
const fell = (why, k) => ses([climb([{ ...full, id: `v${k}`, why }])], { id: `s${k}`, date: `2026-01-${String(k + 1).padStart(2, '0')}` });
const falls = ['hand', 'hand', 'foot', 'foot', 'foot', 'unsure', 'foot', 'foot', 'foot', 'hand', 'foot', 'foot'].map(fell);
same(C.fallStats(falls), { n: 10, count: [['foot', 8], ['hand', 1], ['unsure', 1]], top: 'foot' }, 'last ten falls');
same(C.fallStats([]), { n: 0, count: [], top: null }, 'no falls');
same(C.fallStats([fell('unsure', 1)]).top, null, 'not sure is never the top reason');
const tips = l => C.insights({ sessions: l, plan: null }, '2026-01-20').filter(i => i.act?.act === 'topic');
same([tips(falls).length, tips(falls)[0].title, tips(falls.slice(0, 4)).length], [1, '8 of your last 10 reviewed falls: a foot came off', 0], 'fall insight needs five');
for (const why of Object.keys(S.WHY).filter(k => k !== 'unsure')) ok(TOPICS.some(t => t.id === tips([1, 2, 3, 4, 5].map(k => fell(why, k)))[0]?.act.v), `topic for ${why}`);

// Choosing and lining up two clips
const v = id => ({ id, secs: 10, size: 1, still: null });
const lib = [ses([climb([v('a'), v('b')], { name: 'Arete' })]), ses([climb([v('c')], { id: 'c2', name: 'arete ' }), climb([v('d')], { id: 'c3' })], { id: 's2', date: '2026-02-01' })];
same(V.others(lib, 'a').map(x => x.v.id), ['b', 'c', 'd'], 'same climb first, then same name and grade');
same(V.others(lib, 'zz').map(x => x.v.id).length, 4, 'unknown clip lists all');
same(V.span([{ first: 2, dur: 10 }, { first: 0, dur: 5 }]), 8, 'span runs to the longer one');
same([V.at({ first: 2, dur: 10 }, 3), V.at({ first: 2, dur: 10 }, 99), V.at({ first: 0, dur: 5 }, -1)], [5, 10, 0], 'place in a clip');
same([V.stamp(0), V.stamp(4.26), V.stamp(59.97), V.stamp(75.5)], ['0:00.0', '0:04.3', '1:00.0', '1:15.5'], 'time text');
same(V.shots(2, 10, 5), [2, 4, 6, 8, 10], 'pictures spread evenly');

// Zoom keeps the point under the finger and never shows past the edge
const Z = await import('../js/zoom.js');
same(Z.about({ k: 1, x: 0, y: 0 }, 2, 100, 50, 200, 100), { k: 2, x: -100, y: -50 }, 'zoom about a point');
same(Z.about({ k: 2, x: -100, y: -50 }, .2, 100, 50, 200, 100), { k: 1, x: 0, y: 0 }, 'zoom out stops at the whole picture');
same(Z.about({ k: 1, x: 0, y: 0 }, 99, 0, 0, 200, 100).k, Z.MAX, 'zoom limit');
same(Z.fit({ k: 2, x: 50, y: -500 }, 200, 100), { k: 2, x: 0, y: -100 }, 'edges');
same(Z.middle({ k: 2, x: -200, y: 0 }, 200, 100), [.75, .25], 'middle of the view');

// Climbs still to send
const tried = (name, status, date, more = {}) => ses([climb([], { id: name + date, name, status, attempts: 3, ...more })], { id: `t${name}${date}`, date });
const undone = l => C.unfinished(l, '2026-01-20').map(x => [x.name, x.tries]);
same(undone([tried('A', 'project', '2026-01-02'), tried('a ', 'project', '2026-01-09'), tried('B', 'project', '2026-01-05')]), [['a', 6], ['B', 3]], 'same climb counted once, newest first');
same(undone([tried('A', 'project', '2026-01-02'), tried('A', 'redpoint', '2026-01-09')]), [], 'gone once sent');
same(undone([tried('A', 'project', '2025-01-02'), tried('', 'project', '2026-01-09'), tried('C', 'project', '2026-01-09', { review: true })]), [], 'old, unnamed and unclear climbs are left out');
const stuck = [tried('A', 'project', '2026-01-09')], about = p => C.insights({ sessions: stuck, plan: p }, '2026-01-20').some(i => i.climbs);
ok(about(null), 'still to send is listed');
for (const i of C.insights({ sessions: [...falls, ...stuck], plan: null }, '2026-01-20')) ok(i.icon && i.sub && (!i.topic || TOPICS.some(t => t.id === i.topic)), `parts of ${i.title}`);

// Sample climbers: every plan builds, survives a reload and differs from the others
const M = await import('../js/samples.js'), usual = { minutes: 90, time: '18:00', years: 0, weakness: 'none', weakText: '', weakFocus: 'technique', injuries: [], customInjury: { name: '', omit: [] }, cleared: false, hangboard: false, weights: false };
const all = M.SAMPLES.map(x => [x, M.sample(x.id, '2026-12-27', usual, i => R.withLimits(i, { adult: true }, '2026-12-27'))]);
for (const [x, m] of all) {
  const back = reload({ sessions: m.sessions, plan: m.plan });
  ok(back.plan.demo && back.plan.id === `demo-${x.id}` && back.plan.items.length === m.plan.items.length && back.sessions.length === m.sessions.length, `${x.name} reloads`);
  same(back.sessions.flatMap(s => s.climbs).length, m.sessions.flatMap(s => s.climbs).length, `${x.name}: every grade is real`);
  ok(m.sessions.every(s => s.demo && s.date < '2026-12-27'), `${x.name}: marked as sample, in the past`);
  ok(C.insights({ sessions: m.sessions, plan: m.plan }, '2026-12-27').every(i => i.icon && i.sub && !/undefined|NaN/.test(i.title + i.text + i.sub)), `${x.name}: coach`);
}
same(new Set(all.map(([, m]) => m.plan.items.map(i => i.kind + i.date).join())).size, M.SAMPLES.length, 'every sample plan is different');
const by = id => all.find(([x]) => x.id === id)[1].plan;
ok(by('hold').input.load.hold && by('elbow').input.load.omit.length && !by('elbow').input.load.hold && by('hybrid').input.early, 'injury, hold and two dates');
ok(R.refit(by('halfway'), { ...by('halfway').input, days: [2, 4] }, '2026-12-27').demo, 'an adjusted sample stays a sample');
ok(['done', 'missed', 'planned'].every(k => by('halfway').items.some(i => i.status === k)), 'a plan under way');

// An injury comes first, and nothing suggests harder climbing while limits are on
const held = id => { const m = all.find(([x]) => x.id === id)[1]; return C.insights({ sessions: m.sessions, plan: m.plan }, '2026-12-27'); };
ok(held('hold')[0].title === 'Your plan is on hold' && held('hold')[0].tone === 'warn', 'a hold is said first');
ok(held('elbow').some(i => i.title.startsWith('Your plan works around')), 'other injuries are named');
for (const id of ['hold', 'elbow']) ok(!held(id).some(i => /next step up|Aim for|Widen your base|still to send|first try$|You have sent/.test(i.title)), `${id}: no push past the injury`);
ok(held('halfway').some(i => /next step up|Aim for/.test(i.title)), 'without limits the next step is shown');

// Search: the topic named after the word comes first, and nothing is lost by sorting
const heel = findTopics(TOPICS, 'heel');
ok(heel[0].t === 'Heel hooks' && heel.length === TOPICS.filter(t => `${t.t} ${t.k} ${t.cat} ${t.b.join(' ')}`.toLowerCase().includes('heel')).length, 'search puts titles first');
same([findTopics(TOPICS, ' ').length, findTopics(TOPICS, 'zzqx').length], [0, 0], 'empty search and no match');

// Text pieces use only the source words
same(split('Common mistake: copying others. They rest more.'), ['Common mistake', 'Copying others. They rest more.'], 'label');
same(split('Go up to 5.10 first. Then stop.'), ['Go up to 5.10 first.', 'Then stop.'], 'grades do not end a sentence');
same(split('One sentence.'), ['One sentence.', ''], 'one sentence');
const words = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
ok(TOPICS.every(t => t.b.every(b => words(split(b).join(' ')) === words(b))), 'no word is lost in any topic');

// Dictionary
const { TERMS, findTerms } = await import('../js/dictionary.js');
ok(new Set(TERMS.map(t => t[0])).size === TERMS.length && TERMS.every(t => t.length === 4 && t.every(x => typeof x === 'string') && t[1].length > 10 && !/—|!|<[a-z]/.test(t[1])), 'dictionary entries');
for (const [t, , topic] of TERMS) ok(!topic || TOPICS.some(x => x.id === topic), `the topic for ${t} exists`);
const abc = TERMS.map(t => t[0].toLowerCase().replace(/[^a-z]/g, ''));
same(abc, [...abc].sort(), 'dictionary is in order');
if (globalThis.read) ok(TERMS.every(([t]) => read('docs/evidence/dictionary.md').includes(`| ${t} |`)), 'every word has an evidence row');
same([findTerms('fingerboard')[0][0], findTerms('gast')[0][0], findTerms('').length, findTerms('zzqx').length, findTerms('elevator', true).length], ['Hangboard', 'Gaston', TERMS.length, 0, 0], 'dictionary search');

// Backup setting
same([reload({ sessions: [], autoBackup: true }).autoBackup, reload({ sessions: [], autoBackup: 'yes' }).autoBackup, reload({ sessions: [] }).autoBackup], [true, false, false], 'backup after each session is remembered');

// The name
const file = globalThis.read ?? globalThis.readFile;
if (file) ok(file('index.html').includes(`<title>${APP}</title>`) && JSON.parse(file('manifest.webmanifest')).short_name === APP, 'the name matches everywhere');
if (file) ok(file('index.html').split(ABOUT).length === 3 && JSON.parse(file('manifest.webmanifest')).description === ABOUT, 'the description matches everywhere');
if (file) ok(file('icons/icon.svg').includes(LOGO.match(/<path.*(?=<\/svg>)/)[0]), 'the logo and the icon are the same drawing');
log(`clips: ${pass} passed, ${fail} failed.`);
