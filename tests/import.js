// Run from the project folder: jsc -m tests/import.js
globalThis.localStorage ??= { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; } };
const { parseCSV, readGrade, importTicks } = await import('../js/import.js');
const log = globalThis.print ?? console.log;
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; log('FAIL ' + m); } };
const same = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)}`);

same(parseCSV('a,b\n1,2\n'), [['a', 'b'], ['1', '2']], 'plain, no trailing row');
same(parseCSV('\uFEFFa,b\r\n"x,y","say ""hi"""\r\n"two\nlines",\r\n\r\n'), [['a', 'b'], ['x,y', 'say "hi"'], ['two\nlines', '']], 'BOM, CRLF, quotes');
same(parseCSV('a,"open\nb,c'), [['a', 'open\nb,c']], 'unclosed quote keeps the text');
same(parseCSV('a,5" crack,"x"y\n'), [['a', '5" crack', 'xy']], 'stray quotes');
same(parseCSV('""'), [], 'only an empty field');
same(parseCSV(''), [], 'empty');

const g = (t, grade, sure = true) => same(readGrade(t), grade && { type: grade[0] === 'V' ? 'boulder' : 'sport', grade, sure }, `grade ${t}`);
g('5.5', '5.5'); g('5.9', '5.9'); g('5.14d', '5.14d'); g('V0', 'V0'); g('V17', 'V17'); g('5.11b', '5.11b');
g('5.9+', '5.9'); g('5.8-', '5.8'); g('V4+', 'V4'); g('V4-', 'V4');
g('5.10-', '5.10a', false); g('5.10', '5.10b', false); g('5.10+', '5.10c', false); g('5.10a/b', '5.10a', false); g('5.10b/c', '5.10b', false);
g('V3-4', 'V3', false); g('5.9 PG13', '5.9'); g('5.10a R', '5.10a'); g('5.7 X', '5.7'); g('V5 PG13', 'V5'); g('5.10 R', '5.10b', false);
g('5.9 C2', '5.9'); g('5.8 WI4 M5', '5.8'); g('5.7 Steep Snow', '5.7'); g('5.11a A0 PG13', '5.11a');
for (const t of ['V-easy', 'VB', '5.4', '5.15a', 'V18', 'WI4', 'C2', '3rd', '', 'C2 5.9', '5.9a', 'Easy 5th', undefined]) g(t, null);

const HEAD = ['Date', 'Route', 'Rating', 'Notes', 'URL', 'Pitches', 'Location', 'Avg Stars', 'Your Stars', 'Style', 'Lead Style', 'Route Type', 'Your Rating', 'Length', 'Rating Code'];
const cell = v => (/[",\r\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);
const csv = (rows, head = HEAD, eol = '\n') => [head, ...rows.map(r => head.map(h => r[h] ?? ''))].map(r => r.map(v => cell(String(v))).join(',')).join(eol) + eol;
const tick = o => ({ Date: '2025-06-01', Route: 'Test Route', Rating: '5.9', URL: 'https://www.mountainproject.com/route/111/test-route', Pitches: '1', Location: 'Stateland > Big Area > Some Wall', 'Your Stars': '-1', Style: 'Lead', 'Lead Style': 'Onsight', 'Route Type': 'Sport', ...o });
let next = 0;
const run = (rows, have = [], text = csv(rows)) => importTicks(text, have, { uid: () => `id${++next}`, batch: 'b1' });
const one = o => run([tick(o)]).sessions[0]?.climbs[0];

const first = run([tick({})]);
same([first.found, first.added, first.duplicates, first.review, first.skipped.length], [1, 1, 0, 0, 0], 'counts');
const { id, climbs, ...ses } = first.sessions[0];
same(ses, { date: '2025-06-01', type: 'sport', location: 'Some Wall, Big Area', notes: '', startedAt: null, endedAt: 1, rpe: null, planItemId: null, batch: 'b1' }, 'session');
const { id: cid, ...climb } = climbs[0];
ok(id && cid && id !== cid, 'ids');
same(climb, { grade: '5.9', status: 'onsight', attempts: 1, pitches: 1, name: 'Test Route', notes: '', at: null, photos: [], videos: [], stars: null, orig: '', url: 'https://www.mountainproject.com/route/111/test-route', tag: 'Sport, lead, onsight', src: 'mp:111|2025-06-01|Lead|Onsight' }, 'climb');

for (const [Style, lead, status, attempts, review] of [
  ['Lead', 'Onsight', 'onsight', 1], ['Lead', 'Flash', 'flash', 1], ['Lead', 'Redpoint', 'redpoint', 2], ['Lead', 'Pinkpoint', 'redpoint', 2],
  ['Lead', 'Fell/Hung', 'project', 1], ['Lead', '', 'project', 1, true], ['Lead', 'Huh', 'project', 1, true], ['Solo', '', 'flash', 1, true], ['Solo', 'Onsight', 'onsight', 1],
  ['TR', '', 'project', 1, true], ['Follow', '', 'project', 1, true], ['Flash', '', 'flash', 1], ['Send', '', 'redpoint', 2], ['Attempt', '', 'project', 1], ['', '', 'project', 1, true]]) {
  const c = one({ Style, 'Lead Style': lead });
  same([c.status, c.attempts, 'review' in c], [status, attempts, !!review], `status ${Style} ${lead}`);
}
const fuzzy = run([tick({ Rating: '5.10+' })]);
same([fuzzy.review, fuzzy.sessions[0].climbs[0].review, fuzzy.sessions[0].climbs[0].status, fuzzy.sessions[0].climbs[0].orig], [1, true, 'onsight', '5.10+'], 'unsure grade needs review');
same([one({ Rating: '5.9 PG13' }).orig, one({ Rating: '5.10a' }).orig], ['5.9 PG13', ''], 'orig');
same(['-1', '', '0', '1', '2', '3', '4', '9'].map(v => one({ 'Your Stars': v }).stars), [null, null, 1, 2, 3, 4, 5, null], 'stars');
same([one({ URL: 'http://www.mountainproject.com/route/1/a' }).url, one({ URL: 'https://evil.example/https://www.mountainproject.com/' }).url], ['', ''], 'url');
ok(one({ URL: `https://www.mountainproject.com/${'a'.repeat(300)}` }).url.length === 200, 'url length');
same(one({ 'Route Type': 'Trad, TR', Pitches: '4' }).tag, 'Trad, lead, onsight, 4 pitches', 'tag');
same(one({ 'Route Type': 'Trad', Style: 'TR', 'Lead Style': '' }).tag, 'Trad, top rope', 'tag top rope');
same(one({ Style: 'Follow', 'Lead Style': '' }).tag, 'Sport, followed', 'tag followed');
same(one({ 'Route Type': '' }).tag, 'Lead, onsight', 'tag without type');
same([one({ Notes: '  fun, "very"\nfun  ' }).notes, one({ Route: 'n'.repeat(200) }).name.length], ['fun, "very"\nfun', 120], 'notes and name');
same(one({ URL: '', Route: 'Big Crack' }).src, 'mp:big crack|2025-06-01|Lead|Onsight', 'src without URL');
const long = run([tick({ URL: '', Route: 'n'.repeat(300) }), tick({ URL: '', Route: 'n'.repeat(300) })]).sessions[0].climbs;
ok(long.every(c => c.src.length <= 160) && long[0].src !== long[1].src, 'long src');
ok(run([tick({ Location: `A > ${'w'.repeat(200)}` })]).sessions[0].location.length === 120, 'location length');
same(run([tick({ Location: 'Only' })]).sessions[0].location, 'Only', 'short location');

const typed = o => run([tick(o)]).sessions[0];
same(['Trad', 'Trad, TR', ' trad , Sport', 'Sport', 'Sport, Trad', 'TR', ''].map(v => typed({ 'Route Type': v }).type), ['trad', 'trad', 'trad', 'sport', 'sport', 'sport', 'sport'], 'first route type decides');
const block = typed({ 'Route Type': 'Trad', Rating: 'V3', Pitches: '3' });
same([block.type, 'pitches' in block.climbs[0]], ['boulder', false], 'trad route with a boulder grade stays boulder');
same(['1', '4', '100', '101', '0', '-3', '', 'lots', '2.6'].map(v => one({ Pitches: v }).pitches), [1, 4, 100, 100, 1, 1, 1, 1, 3], 'pitches');
const split = run([tick({}), tick({ 'Route Type': 'Trad', URL: 'https://www.mountainproject.com/route/222/b' })]);
same(split.sessions.map(s => s.type).sort(), ['sport', 'trad'], 'trad and sport on one day are two sessions');
const old = split.sessions.map(s => ({ ...s, type: 'sport' }));
same(run([tick({}), tick({ 'Route Type': 'Trad', URL: 'https://www.mountainproject.com/route/222/b' })], old).duplicates, 2, 'earlier sport imports still count as duplicates');

const mixed = [
  tick({}), tick({}), tick({ Rating: 'V3', Style: 'Send', 'Lead Style': '', 'Route Type': 'Boulder' }),
  tick({ Date: '2024-01-05' }), tick({ Location: 'Stateland > Other Wall' }),
  tick({ Rating: 'WI4', Route: 'Ice' }), tick({ Date: '2025-02-30' }), tick({ Date: '' }), tick({ Date: '2999-01-01' }), tick({ Rating: '' }),
];
const m = run(mixed);
same([m.found, m.added, m.duplicates, m.review, m.sessions.length], [10, 5, 0, 0, 4], 'mixed counts');
same(m.sessions.map(s => s.date), ['2024-01-05', '2025-06-01', '2025-06-01', '2025-06-01'], 'sorted by date');
same(m.sessions.map(s => s.type).sort(), ['boulder', 'sport', 'sport', 'sport'], 'split by type');
same(m.skipped[0], { line: 7, route: 'Ice', why: 'No matching grade in Crux: WI4' }, 'skip grade');
same(m.skipped.slice(1).map(s => s.why), ['The date is missing or wrong', 'The date is missing or wrong', 'The date is in the future', 'No grade given'], 'skip reasons');
same(m.sessions.flatMap(s => s.climbs).filter(c => c.src.startsWith('mp:111|2025-06-01|Lead|Onsight')).map(c => c.src.split('Onsight')[1]).sort(), ['', '#2', '#3'], 'repeats');

const frozen = JSON.stringify(m.sessions), again = run(mixed, m.sessions);
same([again.found, again.added, again.duplicates, again.review, again.sessions.length, again.skipped.length], [10, 0, 5, 0, 0, 5], 'second import adds nothing');
ok(JSON.stringify(m.sessions) === frozen, 'input not mutated');
const more = run([tick({}), tick({}), tick({}), tick({})], m.sessions);
same([more.added, more.duplicates, more.sessions[0].climbs[0].src], [1, 3, 'mp:111|2025-06-01|Lead|Onsight#4'], 'one new repeat');

same(run([], [], csv(mixed, HEAD, '\r\n')).added, 5, 'CRLF file');
same(run([], [], '\uFEFF' + csv(mixed)).added, 5, 'BOM file');
same(run([], m.sessions, csv(mixed, [...HEAD].reverse())).duplicates, 5, 'reordered headers');
const bare = run([], [], csv([tick({ Style: 'Send' })], ['Date', 'Route', 'Rating', 'Style', 'Location']));
same([bare.added, bare.sessions[0].climbs[0].url, bare.sessions[0].climbs[0].stars, bare.sessions[0].climbs[0].notes], [1, '', null, ''], 'optional columns missing');
same(run([], [], csv([tick({})]) + '\n' + 'x\n\n').found, 2, 'blank lines ignored, short row counted');
same(run([]).found, 0, 'header only');
for (const bad of ['', 'hello', 'a,b\n1,2', ...['Date', 'Route', 'Rating', 'Style', 'Location'].map(h => csv([], HEAD.filter(x => x !== h)))]) {
  let why = '';
  try { run([], [], bad); } catch (e) { why = e.message; }
  same(why, 'This is not a Mountain Project ticks file', 'not a ticks file');
}
log(`import: ${pass} passed, ${fail} failed.`);
