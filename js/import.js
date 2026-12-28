// Reads a Mountain Project ticks export into new sessions. Pure: saving is up to the caller.
import { APP } from './name.js';
import { BOULDER, SPORT } from './grades.js';
import { isDate, today } from './dates.js';

export function parseCSV(text) {
  const s = String(text).replace(/^\uFEFF/, ''), rows = [];
  let row = [], field = '', quoted = false;
  const end = () => { row.push(field); rows.push(row); row = []; field = ''; };
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (s[i + 1] === '"') field += s[++i];
      else quoted = false;
    } else if (c === '"' && !field) quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || (c === '\r' && s[i + 1] === '\n')) { if (c === '\r') i++; end(); }
    else field += c;
  }
  if (field || row.length || quoted) end();
  while (rows.length && rows.at(-1).length === 1 && !rows.at(-1)[0]) rows.pop();
  return rows;
}

// What may follow a free grade: protection, risk, aid, ice, mixed and snow ratings.
const EXTRA = /(\s+(PG-?13|PG|R|X|[AC]\d[+-]?|(WI|AI)\d[+-]?|M\d{1,2}[+-]?|((easy|mod\.?|steep)\s+)?snow))+$/i;
const LETTER = { '-': 'a', '': 'b', '+': 'c' };

export function readGrade(text) {
  const g = String(text ?? '').trim().replace(EXTRA, '');
  let m = g.match(/^V(\d{1,2})(?:-(\d{1,2})|[+-])?$/i);
  if (m) {
    const grade = `V${+m[1]}`;
    return BOULDER.includes(grade) ? { type: 'boulder', grade, sure: !m[2] } : null;
  }
  m = g.match(/^5\.(\d{1,2})(?:([a-d])(\/[a-d])?)?([+-])?$/i);
  if (!m) return null;
  const [, n, letter, slash, sign = ''] = m;
  if (+n < 10 && letter) return null;
  const grade = +n < 10 ? `5.${n}` : `5.${n}${letter?.toLowerCase() ?? LETTER[sign]}`;
  return SPORT.includes(grade) ? { type: 'sport', grade, sure: +n < 10 || (!!letter && !slash) } : null;
}

function outcome(style, lead) {
  const is = (status, attempts = 1, review = false) => ({ status, attempts, review });
  if (style === 'lead') {
    if (lead === 'onsight' || lead === 'flash') return is(lead);
    if (lead === 'redpoint' || lead === 'pinkpoint') return is('redpoint', 2);
    return is('project', 1, lead !== 'fell/hung');
  }
  if (style === 'solo') return lead === 'onsight' ? is('onsight') : is('flash', 1, true);
  if (style === 'flash') return is('flash');
  if (style === 'send') return is('redpoint', 2);
  return is('project', 1, style !== 'attempt');
}

// Mountain Project rates 0-4 stars and Crux 1-5; -1 and empty mean not rated.
const stars = v => (/^[0-4](\.\d+)?$/.test(v.trim()) ? Math.round(+v) + 1 : null);

function tag(type, style, lead, pitches) {
  const how = { tr: 'top rope', follow: 'followed' }[style.toLowerCase()] ?? style;
  const parts = [type.split(',')[0], how, lead, +pitches > 1 ? `${+pitches} pitches` : ''].map(p => p.trim().toLowerCase()).filter(Boolean);
  const out = parts.join(', ');
  return (out.charAt(0).toUpperCase() + out.slice(1)).slice(0, 80);
}

const place = path => path.split('>').map(p => p.trim()).filter(Boolean).slice(-2).reverse().join(', ').slice(0, 120);

export function importTicks(text, sessions, { uid, batch }) {
  const [head = [], ...rows] = parseCSV(text), col = head.map(h => h.trim());
  if (!['Date', 'Route', 'Rating', 'Style', 'Location'].every(h => col.includes(h))) throw new Error('This is not a Mountain Project ticks file');
  const have = new Set(sessions.flatMap(s => s.climbs.map(c => c.src)).filter(Boolean));
  const seen = new Map(), made = new Map(), skipped = [];
  let found = 0, added = 0, duplicates = 0, review = 0;
  rows.forEach((row, i) => {
    if (row.every(f => !f.trim())) return;
    found++;
    const get = h => row[col.indexOf(h)] ?? '';
    const date = get('Date').trim(), name = get('Route').trim(), rating = get('Rating'), grade = readGrade(rating);
    const skip = why => skipped.push({ line: i + 2, route: name.slice(0, 120), why });
    if (!isDate(date)) return skip('The date is missing or wrong');
    if (date > today()) return skip('The date is in the future');
    if (!grade) return skip(rating.trim() ? `No matching grade in ${APP}: ${rating.trim().slice(0, 20)}` : 'No grade given');

    const style = get('Style').trim(), lead = get('Lead Style').trim(), url = get('URL').trim();
    const route = url.match(/\/route\/(\d+)/)?.[1] ?? name.toLowerCase();
    const key = `mp:${route}|${date}|${style}|${lead}`.slice(0, 150), n = (seen.get(key) ?? 0) + 1;
    seen.set(key, n);
    const src = n > 1 ? `${key}#${n}` : key;
    if (have.has(src)) return duplicates++;

    const out = outcome(style.toLowerCase(), lead.toLowerCase()), doubt = out.review || !grade.sure;
    // The first Route Type decides between trad and sport. A boulder grade stays a boulder.
    const type = grade.type === 'sport' && get('Route Type').split(',')[0].trim().toLowerCase() === 'trad' ? 'trad' : grade.type;
    const location = place(get('Location')), group = JSON.stringify([date, location, type]);
    if (!made.has(group)) made.set(group, { id: uid(), date, type, location, notes: '', startedAt: null, endedAt: 1, rpe: null, planItemId: null, batch, climbs: [] });
    made.get(group).climbs.push({
      id: uid(), grade: grade.grade, status: out.status, attempts: out.attempts, ...(type !== 'boulder' && { pitches: Math.min(100, Math.max(1, Math.round(+get('Pitches')) || 1)) }), name: name.slice(0, 120), notes: get('Notes').trim(),
      at: null, photos: [], videos: [], stars: stars(get('Your Stars')), orig: rating === grade.grade ? '' : rating.slice(0, 20),
      url: url.startsWith('https://www.mountainproject.com/') ? url.slice(0, 200) : '',
      tag: tag(get('Route Type'), style, lead, get('Pitches')), src, ...(doubt && { review: true }),
    });
    added++;
    if (doubt) review++;
  });
  return { found, added, duplicates, review, skipped, sessions: [...made.values()].sort((a, b) => a.date.localeCompare(b.date)) };
}
