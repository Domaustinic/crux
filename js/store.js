import { gradesFor, isRope, STATUS, TYPES } from './grades.js';
import { isDate, today } from './dates.js';
import { KINDS, PHASES, LOADS } from './plan.js';
import { upgradeInput } from './rules.js';
import { APP } from './name.js';

const KEY = 'crux.v1';
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const empty = () => ({ v: 1, sessions: [], plan: null, profile: null, warmup: null, saved: [], activeId: null, lastGrade: {}, lastBackup: null, cover: null });

const str = (v, max = 4000) => (typeof v === 'string' ? v.slice(0, max) : '');
const isId = v => typeof v === 'string' && /^[\w-]{1,80}$/.test(v);
const id = v => (isId(v) ? v : uid());
const int = (v, lo, hi, dflt) => (Number.isFinite(+v) && v !== null && v !== '' ? Math.min(hi, Math.max(lo, Math.round(+v))) : dflt);

// What a climber noted about a clip. first and end are seconds into it.
export const RESULTS = { sent: 'Sent', fell: 'Fell', off: 'Stepped off' };
export const WHY = { foot: 'Foot', hand: 'Hand', swing: 'Swing', pump: 'Pumped', nerves: 'Nerves', unsure: 'Not sure' };
export const LIMBS = { lh: 'Left hand', rh: 'Right hand', lf: 'Left foot', rf: 'Right foot' };
const secs = v => (typeof v === 'number' && v >= 0 && v <= 3600 ? v : null);
const cleanClip = v => ({
  id: v.id, secs: int(v.secs, 0, 3600, 0), size: int(v.size, 0, 1e11, 0), still: isId(v.still) ? v.still : null,
  ...(secs(v.first) !== null && { first: v.first }), ...(secs(v.end) !== null && { end: v.end }),
  ...(Object.hasOwn(RESULTS, v.result) && { result: v.result }), ...(Object.hasOwn(WHY, v.why) && { why: v.why }),
  ...(str(v.next, 200) && { next: str(v.next, 200) }), ...(str(v.diff, 200) && { diff: str(v.diff, 200) }),
});
// Holds marked on a picture. x and y run from 0 to 1 across it, so any screen size works.
const part = v => typeof v === 'number' && v >= 0 && v <= 1;
const cleanBeta = b => (isId(b?.photo) ? { beta: { photo: b.photo, holds: (Array.isArray(b.holds) ? b.holds : []).filter(h => part(h?.x) && part(h?.y)).slice(0, 60).map(h => ({ x: h.x, y: h.y, limb: Object.hasOwn(LIMBS, h.limb) ? h.limb : 'rh', note: str(h.note, 80) })) } } : {});

const routeLink = v => (str(v, 200).startsWith('https://www.mountainproject.com/') ? str(v, 200) : '');

function cleanSession(s) {
  if (!s || typeof s !== 'object' || !isDate(s.date)) return null;
  const type = isRope(s.type) ? s.type : 'boulder';
  return {
    id: id(s.id), date: s.date, type, location: str(s.location, 120), notes: str(s.notes),
    startedAt: int(s.startedAt, 0, 1e14, null), endedAt: int(s.endedAt, 0, 1e14, null),
    rpe: int(s.rpe, 1, 10, null), planItemId: s.planItemId ? id(s.planItemId) : null,
    ...(s.demo && { demo: true }), ...(isId(s.batch) && { batch: s.batch }),
    climbs: (Array.isArray(s.climbs) ? s.climbs : [])
      .filter(c => c && gradesFor(type).includes(c.grade) && STATUS[c.status])
      .map(c => ({
        id: id(c.id), grade: c.grade, status: c.status, attempts: int(c.attempts, 1, 999, 1), ...(isRope(type) && { pitches: int(c.pitches, 1, 100, 1) }),
        name: str(c.name, 120), notes: str(c.notes), at: int(c.at, 0, 1e14, null),
        stars: Number.isInteger(c.stars) && c.stars >= 1 && c.stars <= 5 ? c.stars : null, orig: str(c.orig, 20), url: routeLink(c.url), tag: str(c.tag, 80), src: str(c.src, 160), ...(c.review === true && { review: true }),
        photos: (Array.isArray(c.photos) ? c.photos : []).filter(isId),
        videos: (Array.isArray(c.videos) ? c.videos : []).filter(v => isId(v?.id)).map(cleanClip), ...cleanBeta(c.beta),
      })),
  };
}

const loads = l => (Array.isArray(l) ? l : []).filter(t => LOADS[t]);
function cleanInjuries(raw) {
  const n = upgradeInput(raw), l = n.load;
  return {
    injuries: [...new Set(n.injuries.filter(x => typeof x === 'string' && /^[\w-]{1,60}$/.test(x)))].slice(0, 20),
    customInjury: { name: str(n.customInjury?.name, 80), omit: loads(n.customInjury?.omit) }, cleared: !!n.cleared,
    weakText: str(n.weakText, 80), weakFocus: str(n.weakFocus, 20) || 'technique',
    ...(l && typeof l === 'object' && { load: { omit: loads(l.omit), hold: !!l.hold, cap: int(l.cap, 1, 7, null), gap: int(l.gap, 1, 7, null), youth: !!l.youth, names: (Array.isArray(l.names) ? l.names : []).map(x => str(x, 80)), forAge: !!l.forAge } }),
  };
}
const num = (v, lo, hi) => (typeof v === 'number' && v >= lo && v <= hi ? v : null);
const cleanProfile = p => (p && typeof p === 'object' ? {
  name: str(p.name, 60), ...(p.adult === true && { adult: true }), birth: isDate(p.birth) ? p.birth : null, sex: ['female', 'male'].includes(p.sex) ? p.sex : null, heightCm: num(p.heightCm, 60, 260), weightKg: num(p.weightKg, 10, 300), spanCm: num(p.spanCm, 60, 280),
  photo: typeof p.photo === 'string' && /^[\w-]{1,80}$/.test(p.photo) ? p.photo : null, units: p.units === 'metric' ? 'metric' : 'imperial',
} : null);
const cleanWarmup = w => (w && Array.isArray(w.steps) ? {
  name: str(w.name, 60), on: w.on !== false,
  steps: w.steps.filter(x => x && (typeof x.ex === 'string' || typeof x.name === 'string')).slice(0, 30).map(x => ({ id: id(x.id), min: int(x.min, 1, 30, 2), ...(typeof x.ex === 'string' && /^[\w-]{1,60}$/.test(x.ex) ? { ex: x.ex } : { name: str(x.name, 80) || 'Exercise', how: str(x.how, 600) }) })),
} : null);

// Start times for the weekdays that differ from the usual one, keyed like weekday(): 0 is Sunday.
function cleanTimes(raw, usual) {
  const l = Object.entries(raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}).filter(([d, t]) => /^[0-6]$/.test(d) && typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t) && t !== usual);
  return l.length ? { times: Object.fromEntries(l) } : {};
}

function cleanPlan(p) {
  const n = p?.input;
  if (!n || !Array.isArray(p.items) || !isDate(n.start) || !isDate(n.target)) return null;
  const hybrid = n.type === 'hybrid', type = isRope(n.type) ? n.type : 'boulder';
  if (hybrid && !(gradesFor('sport').includes(n.goal2) && gradesFor('sport').includes(n.current2))) return null;
  if (!gradesFor(type).includes(n.goal) || !gradesFor(type).includes(n.current)) return null;
  const time = (t, d) => (/^\d{2}:\d{2}$/.test(t) ? t : d);
  return {
    id: id(p.id), phases: (Array.isArray(p.phases) ? p.phases : []).filter(x => PHASES[x?.key]).map(x => ({ key: str(x.key, 20), from: int(x.from, 0, 500, 0), to: int(x.to, 0, 500, 0) })),
    weeks: int(p.weeks, 1, 500, 1), ...(p.demo === true && { demo: true }),
    ...(Array.isArray(p.track) && { track: p.track.map(t => int(t, 0, 500, 0)) }),
    input: {
      type: hybrid ? 'hybrid' : type, goal: n.goal, current: n.current, ...(hybrid && { goal2: n.goal2, current2: n.current2, rope: ['sport', 'trad', 'both'].includes(n.rope) ? n.rope : 'sport', ...(['boulder', 'sport'].includes(n.early?.type) && isDate(n.early.date) && n.early.date < n.target && { early: { type: n.early.type, date: n.early.date } }) }), start: n.start, target: n.target,
      days: (Array.isArray(n.days) ? n.days : []).map(Number).filter(d => d >= 0 && d <= 6),
      minutes: int(n.minutes, 30, 240, 90), time: time(n.time, '18:00'), ...cleanTimes(n.times, time(n.time, '18:00')), years: int(n.years, 0, 60, 2),
      weakness: str(n.weakness, 20), hangboard: !!n.hangboard, weights: !!n.weights, ...cleanInjuries(n),
    },
    items: p.items.filter(i => i && isDate(i.date)).map(i => ({
      id: id(i.id), date: i.date, kind: KINDS[i.kind] ? i.kind : 'technique', phase: PHASES[i.phase] ? i.phase : 'base', week: int(i.week, 0, 500, 0),
      step: int(i.step, 0, 500, 0), p: Math.min(1, Math.max(0, +i.p || 0)), deload: !!i.deload,
      minutes: int(i.minutes, 10, 300, 60), time: time(i.time, null), title: str(i.title, 120), notes: str(i.notes),
      status: ['done', 'skipped', 'missed'].includes(i.status) ? i.status : 'planned', seq: int(i.seq, 0, 1e6, 0),
      custom: !!i.custom, ease: !!i.ease, why: str(i.why, 300), sessionId: i.sessionId ? id(i.sessionId) : null, rpe: int(i.rpe, 1, 10, null),
      ...(['boulder', 'sport'].includes(i.disc) && { disc: i.disc }),
    })),
  };
}

export function clean(raw) {
  if (!raw || typeof raw !== 'object' || !Array.isArray(raw.sessions)) throw new Error(`Not a backup from ${APP}`);
  const sessions = raw.sessions.map(cleanSession).filter(Boolean);
  const lastGrade = {};
  for (const t of Object.keys(TYPES)) if (gradesFor(t).includes(raw.lastGrade?.[t])) lastGrade[t] = raw.lastGrade[t];
  return {
    ...empty(), sessions, plan: cleanPlan(raw.plan), profile: cleanProfile(raw.profile), warmup: cleanWarmup(raw.warmup), lastGrade,
    saved: [...new Set((Array.isArray(raw.saved) ? raw.saved : []).filter(x => typeof x === 'string' && /^[\w-]{1,60}$/.test(x)))].slice(0, 200),
    lastBackup: isDate(raw.lastBackup) ? raw.lastBackup : null,
    cover: isId(raw.cover?.photo) ? { photo: raw.cover.photo, pos: int(raw.cover.pos, 0, 100, 50) } : null,
    activeId: sessions.some(s => s.id === raw.activeId) ? raw.activeId : null,
  };
}

export let state = empty();
export let loadedClean = true;

export function load() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
    state = raw ? clean(JSON.parse(raw)) : empty();
  } catch (e) {
    // Never overwrite data we could not read: park it under its own key.
    loadedClean = false;
    try { if (raw) localStorage.setItem(`${KEY}.unreadable.${Date.now()}`, raw); } catch { /* storage unavailable */ }
    state = empty();
  }
  return state;
}
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}
export function replaceState(next) { state = next; return save(); }

export const sessionById = i => state.sessions.find(s => s.id === i);
export const sortedSessions = () => [...state.sessions].sort((a, b) => b.date.localeCompare(a.date) || (b.startedAt || 0) - (a.startedAt || 0));

const cell = v => {
  const s = String(v ?? '');
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
export function toCSV(sessions) {
  const head = ['date', 'location', 'discipline', 'grade', 'status', 'attempts', 'climb', 'climb_notes', 'photos', 'videos', 'session_effort', 'session_notes', 'session_id', 'stars', 'original_grade', 'route_link', 'style', 'needs_review', 'pitches'];
  const rows = [...sessions].sort((a, b) => a.date.localeCompare(b.date)).flatMap(s => {
    const mk = c => [s.date, s.location, TYPES[s.type], c?.grade, c && STATUS[c.status].label, c?.attempts, c?.name, c?.notes, c ? c.photos.length : '', c ? c.videos.length : '', s.rpe, s.notes, s.id, c?.stars, c?.orig, c?.url, c?.tag, c?.review ? 'yes' : '', c && isRope(s.type) ? c.pitches ?? 1 : ''];
    return s.climbs.length ? s.climbs.map(mk) : [mk(null)];
  });
  return '\uFEFF' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n') + '\r\n';
}

export function demoSessions(now = today(), add) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const names = ['Slab with the volume', 'Blue compression', 'Cave roof', 'Crimp ladder', 'Corner dyno', 'Arete'];
  const out = [];
  for (let i = 0; i < 26; i++) {
    const sport = i % 5 === 3, top = sport ? 10 + Math.floor(i / 6) : 4 + Math.floor(i / 9);
    const s = { id: uid(), date: add(now, -(26 - i) * 6 - 1), type: sport ? 'sport' : 'boulder', location: i % 4 ? 'Main gym' : 'Board room', notes: '', startedAt: null, endedAt: 1, rpe: 5 + Math.floor(rnd() * 4), planItemId: null, demo: true, climbs: [] };
    const n = 5 + Math.floor(rnd() * 4);
    for (let k = 0; k < n; k++) {
      const drop = k === n - 1 ? 0 : Math.min(top, Math.floor(rnd() * 4) + 1);
      const status = drop >= 3 ? (rnd() < .75 ? 'flash' : 'redpoint') : drop === 0 ? (rnd() < .5 ? 'redpoint' : 'project') : rnd() < .3 ? 'flash' : 'redpoint';
      s.climbs.push({ id: uid(), grade: gradesFor(s.type)[top - drop], status, attempts: status === 'flash' ? 1 : 2 + Math.floor(rnd() * 5), name: rnd() < .3 ? names[Math.floor(rnd() * names.length)] : '', notes: '', photos: [], videos: [], at: null });
    }
    out.push(s);
  }
  return out;
}
