import { gradesFor, gradeIndex, STATUS, TYPES, isRope, triesFor, firstTry, isSend, hue } from './grades.js';
import { importTicks, readGrade } from './import.js';
import { today, addDays, addMonths, diffDays, fmt, relative, isDate, weekday } from './dates.js';
import { state, load, save, replaceState, clean, uid, sessionById, sortedSessions, toCSV, loadedClean } from './store.js';
import { SAMPLES, sample } from './samples.js';
import * as photos from './photos.js';
import { generatePlan, shiftPlan, missSessions, neighbours, describe, itemTitle, assess, toICS, PHASES, KINDS, HARD, LOADS, setOwnWarmup, timeFor, goalsOf, goalText, discOf, discLabel, ropeName, logTypeOf, logTypesOf, shiftProblem, joinDates, drillName } from './plan.js';
import { INJURIES } from './injuries.js';
import { profileRules, PROFILE_FACTS, ageFrom } from './profile.js';
import { injuryById, mustSeeFirst, withLimits, sameLimits, upgradeInput, refit } from './rules.js';
import { PHASES as WARM_PHASES, EXERCISES, buildWarmup, WARMUP_SOURCES } from './warmup.js';
import { insights, goalBase, SOURCES, aiPrompt } from './coach.js';
import { TOPICS, CATEGORIES, topicsFor } from './library.js';
import { TERMS, findTerms } from './dictionary.js';
import { pyramid, trend, hardest, climbsOf } from './charts.js';
import * as T from './timer.js';
import * as clipTools from './clips.js';
import { split, findTopics } from './text.js';
import { APP, SLOGAN } from './name.js';

// The same number is in sw.js and the git tag.
const VERSION = '1.3.0';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const view = $('#view'), sheet = $('#sheet');
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : w === 'pitch' ? 'es' : 's'}`;

const PATHS = {
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  tools: '<path d="M3.500 9.500h17v10h-17zM8.500 9.500V6.500a1.500 1.500 0 0 1 1.500-1.500h4a1.500 1.500 0 0 1 1.500 1.500v3M3.500 13.500h6M14.500 13.500h6M9.500 12h5v3.500h-5z"/>',
  stats: '<path d="M4 20h16M8 16h8M6 20v-4M18 20v-4M10 12h4M8 16v-4h8v4M12 12V6"/>',
  plan: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  log: '<path d="M12 5v14M5 12h14"/>',
  coach: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  letters: '<path d="M3 18L7.500 6 12 18M4.600 14h5.800M20.500 11v7"/><circle cx="17" cy="14.500" r="3.500"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>',
  gear: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>', moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
  image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M4 18l6-5 3 2 3-3 5 4"/>',
  play: '<path d="M8 5l11 7-11 7z"/>', star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.9z"/>', share: '<path d="M12 15V4M8 7l4-4 4 4M6 11H5v9h14v-9h-1"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  note: '<path d="M5 4h14v16H5zM9 9h6M9 13h6"/>',
  peak: '<path d="M3 20l7-13 4 7 2-3 5 9z"/><path d="M10 7V3l4 1.5L10 6"/>', finger: '<path d="M2.500 13.500h19v5h-19z"/><path d="M4.600 13.500V8.300a1.850 1.850 0 0 1 3.700 0v5.200M8.300 13.500V6.200a1.850 1.850 0 0 1 3.700 0v7.300M12 13.500V5.600a1.850 1.850 0 0 1 3.700 0v7.900M15.700 13.500V7.600a1.850 1.850 0 0 1 3.700 0v5.900"/>',
  stack: '<rect x="4" y="15" width="16" height="5" rx="1"/><rect x="6" y="9.5" width="12" height="5" rx="1"/><rect x="8" y="4" width="8" height="5" rx="1"/>', bell: '<path d="M8 12h8M5 7v10M8 5v14M16 5v14M19 7v10M2.5 10v4M21.5 10v4"/>',
  shoe: '<path d="M4.500 4.500c-.9 3-1.500 6.500-.9 9.100.5 2.100 2.500 2.900 4.500 2.200 2.900-1 4.900.3 7 1.900 2.300 1.800 5.200 2.400 7 1.300.4-2.300-1.400-4.200-3.900-5.500-3.100-1.700-4.800-4.200-5.500-7.900"/><path d="M4.500 4.500c2.600 1.500 5.400 1.700 8.200 1.100M13.600 9.200l-4.500 2.100M15.900 12.300L12 15.100"/>', flame: '<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.500 2C10.500 8.500 10.500 6 12 3z"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', loop: '<path d="M5 11a7 7 0 0 1 12-4l2 2M19 13a7 7 0 0 1-12 4l-2-2M19 4.500V9h-4.500M5 19.500V15h4.500"/>', gauge: '<path d="M4 18a8.500 8.500 0 1 1 16 0M12 15l4-5"/><circle cx="12" cy="15" r="1"/>',
  move: '<path d="M5 19c0-8 14-4 14-13M15 8l4-3 2 4"/><circle cx="5" cy="19" r="1.500"/>', hold: '<path d="M4 14c0-6 5-9 9-8s8 4 7 8-6 5-9 5-7-1-7-5z"/><circle cx="12" cy="12" r="1.500"/>', wall: '<path d="M3.500 21h17M6 21L9.500 3H19v18"/><circle cx="12.500" cy="7" r="1.300"/><circle cx="16" cy="10.500" r="1.300"/><circle cx="11.500" cy="13" r="1.300"/><circle cx="15.500" cy="16.500" r="1.300"/>', trophy: '<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H4c0 3 1 5 3.500 5M17 6h3c0 3-1 5-3.500 5M12 15v4M8 20h8"/>',
  flag: '<path d="M6 21V4M6 5h12l-3 4 3 4H6"/>', head: '<path d="M9 21v-3H6v-4l-2-1 2-4c0-4 3-6 7-6s7 3 7 7c0 3-2 4-2 6v5"/>', compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.2"/>',
  pause: '<path d="M9 6v12M15 6v12"/>', compare: '<rect x="3" y="5" width="8" height="14" rx="1.500"/><rect x="13" y="5" width="8" height="14" rx="1.500"/>', beta: '<path d="M7 19l3-6 5-2 2-6" stroke-dasharray="1 3"/><circle cx="7" cy="19" r="2"/><circle cx="17" cy="5" r="2"/><circle cx="12" cy="12" r="2"/>', grid: '<path d="M4 5h16v14H4zM4 12h16M9.300 5v14M14.700 5v14"/>',
  rope: '<path d="M8 3v11a4 4 0 0 0 8 0V9"/><circle cx="16" cy="6" r="3"/>', cam: '<path d="M12 21v-9M5 10a7 5 0 0 1 14 0c0 2-3 3-7 2-4 1-7 0-7-2z"/>', book: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>', warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.2"/>', bars: '<path d="M4 20h16M7 20v-6M12 20V9M17 20V4"/>',
  check: '<path d="M5 12l5 5 9-10"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${PATHS[n]}</svg>`;
// One icon for each kind of training, always shown with its name.
const KIND_ICON = { limit: 'peak', project: 'peak', fingers: 'finger', easyfingers: 'finger', power: 'bolt', pe: 'flame', endurance: 'loop', test: 'gauge', volume: 'stack', technique: 'shoe', strength: 'bell', recovery: 'moon', hold: 'pause' };
// Icons are plain lines. Color belongs to the plan phases, so a colored box always means a phase.
const HUE = { stack: 'green', bell: 'pink', bolt: 'yellow', flame: 'red', peak: 'violet', trophy: 'cyan' };
const chip = (ic, cls = '') => `<span class="kind ${cls}">${icon(ic)}</span>`;
const phaseIcon = key => chip(PHASE_ICON[key], `fill h-${HUE[PHASE_ICON[key]]}`);
const kindIcon = (i, cls = '') => chip(KIND_ICON[i.kind] || 'peak', cls);
const PHASE_ICON = { base: 'stack', strength: 'bell', power: 'bolt', pe: 'flame', perform: 'peak', taper: 'trophy' };
const tape = (g, cls = '') => `<span class="tape ${cls}"${hue(g)}>${esc(g)}</span>`;
const seg = (act, opts, val, label) => `<div class="seg" role="group" aria-label="${label}">${opts.map(([v, t]) => `<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${v === val}">${t}</button>`).join('')}</div>`;
const field = (label, html, hint = '') => `<label class="field"><span>${label}</span>${html}${hint ? `<small>${hint}</small>` : ''}</label>`;
const select = (name, opts, val) => `<select name="${name}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
// Five stars in a row. Tapping the current value clears it, and the hidden input carries it into a form.
const starPicker = (v, draft) => `<div class="field"><span>Stars</span><div class="stars" role="group" aria-label="Stars"${draft ? ' data-for="draft"' : ''}>${[1, 2, 3, 4, 5].map(k => `<button type="button" data-act="star" data-v="${k}" aria-label="${plural(k, 'star')}" aria-pressed="${k === v}">${icon('star')}</button>`).join('')}<input type="hidden" name="stars" value="${v || ''}"></div></div>`;
// Pitches: a row that opens a wheel of 1 to 100 under it. Whatever stops in the middle is the value.
const ROW = 44; // the same height as a wheel number in the stylesheet
const clampPitches = v => Math.min(100, Math.max(1, Math.round(+v) || 1));
const PITCH_LIST = Array.from({ length: 100 }, (_, i) => `<div data-act="spin" data-v="${i + 1}" aria-hidden="true">${i + 1}</div>`).join('');
const pitchPicker = (v, open, draft) => `<div class="pitches"${draft ? ' data-for="draft"' : ''}><button type="button" class="row" data-act="wheel" aria-expanded="${open}"><span class="grow">Pitches</span><output>${v}</output></button><div class="wheel"${open ? '' : ' hidden'}><div class="reel" data-act="reel" role="spinbutton" tabindex="0" aria-label="Pitches" aria-valuemin="1" aria-valuemax="100" aria-valuenow="${v}" aria-valuetext="${plural(v, 'pitch')}">${PITCH_LIST}</div></div><input type="hidden" name="pitches" value="${v}"></div>`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function showPitches(reel, v) {
  const box = reel.closest('.pitches');
  reel.setAttribute('aria-valuenow', v); reel.setAttribute('aria-valuetext', plural(v, 'pitch'));
  $('output', box).textContent = v; $('input', box).value = v;
  if (box.dataset.for === 'draft') ui.draft.pitches = v;
}
// Puts open wheels at their value. A hidden one cannot scroll, so this runs after it shows.
const placeWheels = root => $$('.wheel:not([hidden]) .reel', root).forEach(r => { r.scrollTop = (r.getAttribute('aria-valuenow') - 1) * ROW; });
// One line of a grouped list: label on the left, value on the right. foot() is the note under the list.
const cell = (label, html) => `<label><span>${label}</span>${html}</label>`;
const toggle = (label, attrs, on) => `<label class="sw"><span>${label}</span><input type="checkbox" switch ${attrs} ${on ? 'checked' : ''}></label>`;
const foot = t => `<p class="fine foot">${t}</p>`;
// A compact bar that stays put, and a large title that scrolls away under it.
const bar = (title, right = '', back = '') => `<div class="bar">${back ? `<a class="iconbtn" data-back href="${back}" aria-label="Back">${icon('back')}</a>` : '<span></span>'}<b aria-hidden="true">${title}</b><span class="tools">${right}</span></div>`;
const head = (title, right = '', back = '') => `${bar(title, right, back)}<header class="top"><h1>${title}</h1></header>`;

// A block of text as a titled chunk: its first sentence leads and the rest sits under it.
const chunk = (text, title) => { const [a, b] = title ? [title, text] : split(text); return `<div class="insight">${b ? `<b>${esc(a)}</b><p>${esc(b)}</p>` : `<p class="solo">${esc(a)}</p>`}</div>`; };
const chunks = l => `<div class="list">${l.map(x => chunk(x)).join('')}</div>`;
// A tile opens its layer in a sheet. The text waits here until it is asked for.
const layers = new Map();
const layer = (key, ic, title, sub, html, cls = '') => { layers.set(key, [title, html]); return `<button type="button" class="tile wide ${cls}" data-act="layer" data-v="${key}">${chip(ic)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`; };
const tileLink = (href, ic, title, sub) => `<a class="tile wide" href="${href}">${chip(ic)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></a>`;
const tileAct = (act, id, ic, title, sub) => `<button type="button" class="tile wide" data-act="${act}" data-id="${id}">${chip(ic)}<span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
const tiles = l => (l.filter(Boolean).length ? `<div class="tiles two">${l.filter(Boolean).join('')}</div>` : '');

const newDraft = () => ({ attempts: 1, pitches: 1, wheel: false, name: '', notes: '', stars: null, photos: [], videos: [], open: false });
const ui = { type: null, range: 'all', draft: newDraft(), start: null, folds: new Set(), setup: null, question: '', prof: null, level: '', q: '', term: '', pairs: {}, rest: 180 };

/* ---------- Plumbing ---------- */
function commit(rerender = true) {
  if (!save()) toast('Storage is full or blocked. Export a backup now.');
  if (rerender) render();
}
let toastTimer;
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button type="button">Undo</button>' : ''}`;
  // A modal dialog hides everything outside it, so show the message inside while one is open.
  (sheet.open ? sheet : document.body).append(t);
  t.classList.add('on');
  if (undo) $('button', t).onclick = () => { undo(); t.classList.remove('on'); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), undo ? 6000 : 3500);
}
function openSheet(title, html) {
  document.body.append($('#toast'));
  sheet.innerHTML = `<div class="sheet-in" tabindex="-1" autofocus><i class="grab"></i><header><h2 id="sheet-title">${title}</h2><button type="button" class="iconbtn" data-act="close" aria-label="Close">${icon('close')}</button></header>${html}</div>`;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  hydrate(sheet);
}
const closeSheet = () => { document.body.append($('#toast')); if (sheet.open) sheet.close(); };
sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });

// A cover photo that is gone falls back to the rock.
const lost = el => { el.closest('.thumb')?.classList.add('missing'); el.closest('.own')?.classList.remove('own'); };
async function hydrate(root) {
  for (const el of $$('img[data-photo]', root)) {
    try { const u = await photos.photoURL(el.dataset.photo); if (u) el.src = u; else lost(el); } catch { lost(el); }
  }
}
const thumb = (id, extra = '') => `<span class="thumb"><button type="button" data-act="photo" data-id="${esc(id)}" aria-label="View photo"><img data-photo="${esc(id)}" alt="Route photo"></button>${extra}</span>`;
const mb = n => (n >= 1e9 ? `${(n / 1e9).toFixed(1)} GB` : `${Math.max(1, Math.round(n / 1e6))} MB`);
const length = v => `0:${String(v.secs).padStart(2, '0')}`.replace('0:60', '1:00');
const still = v => (v.still ? `<img data-photo="${esc(v.still)}" alt="">` : '');
const clip = (v, extra = '') => `<span class="thumb"><button type="button" data-act="video" data-id="${esc(v.id)}" aria-label="Play video, ${v.secs} seconds">${still(v)}<span class="len">${icon('play')}${length(v)}</span></button>${extra}</span>`;
const cross = (act, v, what, more = '') => `<button type="button" class="x" data-act="${act}" data-id="${v}"${more} aria-label="Remove ${what}">${icon('close')}</button>`;
const pickMedia = kind => `<input type="file" accept="image/*,video/*" multiple data-file="${kind}" class="vh">`;

let pendingFile = null;
async function deliver(name, type, text) {
  const file = new File([text], name, { type });
  const touch = matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return true; } catch (e) {
      if (e.name === 'AbortError') return false;
      if (e.name === 'NotAllowedError' && pendingFile?.name !== name) { // preparing took longer than Safari allows after a tap
        pendingFile = { name, type, text };
        openSheet('File ready', `<p class="muted">${esc(name)}</p><button class="btn primary" data-act="save-pending">Save or share</button>`);
        return false;
      }
    }
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return true;
}

/* ---------- Shared bits ---------- */
const sendsIn = s => s.climbs.filter(isSend).length;
const topOf = s => s.climbs.filter(isSend).reduce((m, c) => (m === null || gradeIndex(s.type, c.grade) > gradeIndex(s.type, m) ? c.grade : m), null);
const sessionRow = s => `<a class="row" href="#session/${s.id}"><span class="grow"><b>${relative(s.date)}</b><small>${esc(s.location || 'No location')} · ${TYPES[s.type]} · ${plural(sendsIn(s), 'send')} of ${s.climbs.length}</small></span>${topOf(s) ? tape(topOf(s), 'sm') : ''}</a>`;
const itemRow = i => `<a class="row item ${i.status}${i.date === today() && i.status === 'planned' ? ' now' : ''}" href="#item/${i.id}"><span class="day"><b>${fmt(i.date, { day: 'numeric' })}</b><small>${fmt(i.date, { weekday: 'short' })}</small></span>${kindIcon(i)}<span class="grow"><b>${esc(itemTitle(i))}</b><small>${discLabel(i, state.plan.input) ? `${discLabel(i, state.plan.input)} · ` : ''}${i.status === 'done' ? `Done${i.rpe ? `, effort ${i.rpe}/10` : ''}` : i.status === 'skipped' ? 'Skipped' : i.status === 'missed' ? (i.date > today() ? 'Can’t make it' : 'Missed') : i.date < today() ? 'Not logged yet' : `${esc(describe(i, state.plan.input).target)} · ${i.minutes} min`}</small></span>${i.status === 'done' ? icon('check') : HARD.has(i.kind) && i.status === 'planned' ? '<span class="hard">Hard</span>' : ''}</a>`;
const clockTime = t => { const [h, m] = t.split(':'); return new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(new Date(2000, 0, 1, +h, +m)); };
const nextItem = () => state.plan?.items.find(i => i.status === 'planned' && i.date >= today());
// Planned days that went by without a log: ask, and let the plan adapt to the answer.
const unanswered = () => (state.plan?.items || []).filter(i => i.status === 'planned' && i.date < today() && i.date >= addDays(today(), -28));
const checkIn = () => {
  const l = unanswered();
  if (!l.length) return '';
  return `<section class="card checkin"><h2>Did you train?</h2><p class="muted">Your plan adapts to what really happened.</p>${l.slice(0, 3).map(i => `<div class="ask"><a class="grow" href="#item/${i.id}"><b>${esc(itemTitle(i))}</b><small>${relative(i.date)}</small></a><button class="btn small" data-act="done-item" data-id="${i.id}">Done</button><button class="btn small" data-act="miss-item" data-id="${i.id}">Missed</button></div>`).join('')}${l.length > 3 ? `<p class="fine">${l.length - 3} more after these</p>` : ''}${l.length > 1 ? `<button class="link" data-act="miss-all">I missed all ${l.length}</button>` : ''}</section>`;
};
const recents = () => [...new Set(sortedSessions().map(s => s.location).filter(Boolean))].slice(0, 4);

// Imported climbs that were unsure, newest session first.
const toReview = () => sortedSessions().flatMap(s => s.climbs.filter(c => c.review).map(c => ({ s, c })));
const reviewNote = () => { const n = toReview().length; return n ? `<a class="note" href="#review"><span>${plural(n, 'climb')} to review</span><b>Review</b></a>` : ''; };

/* ---------- Welcome ---------- */
// Shown once, on an empty app: no profile, plan or climbs yet.
const isNew = () => !state.sessions.length && !state.plan && !state.profile;
const isAdult = () => (state.profile?.birth ? ageFrom(state.profile.birth, today()) >= 18 : !!state.profile?.adult);
const vWelcome = () => `<section class="welcome"><div class="wall"><svg class="topo" viewBox="0 0 200 400" aria-hidden="true"><path d="M118 390C104 344 146 318 136 270S84 206 96 158s48-50 40-92S112 26 116 10"/>${[[118, 390], [136, 270], [96, 158], [136, 66], [116, 10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</svg></div>
  <div class="intro"><h1 class="brand">${APP}</h1><p class="slogan">${SLOGAN}</p><p>Your climbing log, plan and coach.</p>
  <a class="btn primary" href="#start">Get started</a><label class="btn glass">I have a backup<input type="file" accept=".json,application/json" data-file="restore" class="vh"></label></div></section>`;

/* ---------- Getting started ---------- */
// First what you came for, then only the questions a plan cannot do without. One question group a screen.
// Without a birth date the plan stays on the careful side, so say where to add one.
const ageRow = () => (state.profile?.birth || state.profile?.adult ? '' : `<div class="list"><a class="row wrap" href="#profile"><span class="grow"><b>Add your birth date</b><small>Until you do, the plan leaves out hangboard, small crimps, explosive moves and added weights.</small></span>${icon('next')}</a></div>`);
const newInput = () => ({ type: null, goal: null, current: null, start: today(), target: addMonths(today(), 6), days: [], minutes: 90, time: '18:00', years: null, weakness: 'none', weakText: '', weakFocus: 'technique', injuries: [], customInjury: { name: '', omit: [] }, cleared: false, hangboard: false, weights: false });
const pick = (k, opts, val, cls = '') => `<div class="pick ${cls}" role="group">${opts.map(([v, t, ic]) => `<button type="button" data-act="answer" data-k="${k}" data-v="${v}" aria-pressed="${String(v) === String(val)}">${ic ? chip(ic) : ''}${t}</button>`).join('')}</div>`;
const gradeStrip = (k, list, val, label) => `<div class="strip loose" role="group" aria-label="${label}">${list.map(g => `<button type="button" data-act="answer" data-k="${k}" data-v="${g}" aria-pressed="${g === val}"${hue(g)}>${g}</button>`).join('')}</div>`;
const START = {
  climb: { title: 'What do you climb?', ok: n => !!n.type || 'Pick what you climb', html: n => pick('type', [['boulder', 'Bouldering', 'hold'], ['sport', 'Sport', 'rope'], ['trad', 'Trad', 'cam'], ['hybrid', 'Hybrid<small>Boulders and ropes</small>', 'compare']], n.type, 'two tall') },
  boulder: { title: 'Your bouldering', ok: n => !!n.current || 'Pick your hardest boulder', html: n => gradesHTML('boulder', 'current', 'goal', n) },
  rope: { title: 'Your rope climbing', ok: n => !!n[n.type === 'hybrid' ? 'current2' : 'current'] || 'Pick your hardest route', html: n => (n.type === 'hybrid' ? gradesHTML('sport', 'current2', 'goal2', n) : gradesHTML('sport', 'current', 'goal', n)) },
  when: { title: 'When can you train?', ok: n => (!n.days.length ? 'Pick at least one day' : n.days.length > 6 ? 'Leave at least one full rest day' : !isDate(n.target) || diffDays(n.start, n.target) < 6 ? 'Pick a goal date at least a week away' : true),
    html: n => `<section><h2>Days</h2><div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-act="day" data-v="${d}" aria-pressed="${n.days.includes(d)}">${DAYS[d]}</button>`).join('')}</div><p class="fine">Three or four suits most people.</p></section>
    <section><h2>Time per session</h2>${pick('minutes', [[60, '1 h'], [90, '1½ h'], [120, '2 h']], n.minutes, 'three')}</section>
    <section><h2>Goal date</h2>${pick('months', [[3, '3 months'], [6, '6 months'], [12, '1 year']], [3, 6, 12].find(m => addMonths(n.start, m) === n.target), 'three')}<div class="list form">${cell('Or pick a day', `<input type="date" name="target" min="${addDays(n.start, 7)}" value="${n.target}" required>`)}</div></section>` },
  you: { title: 'What are you used to?', ok: n => n.years !== null || 'Pick how long you have climbed', html: n => `<section><h2>Years of climbing</h2>${pick('years', [[0, 'Under 1'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 or more']], n.years, 'three')}<p class="fine">Under two years, the plan keeps finger training light.</p></section>
    <section><h2>What can you use?</h2><div class="list form">${toggle('Hangboard', 'name="hangboard"', n.hangboard)}${toggle('Weights', 'name="weights"', n.weights)}</div></section>${ageRow()}` },
  hurt: { title: 'Any injury right now?', ok: n => n.hurt !== undefined || 'Pick yes or no', html: n => `${pick('hurt', [[0, 'No'], [1, 'Yes']], n.hurt, 'two')}${n.hurt ? injuryFields(n) : n.hurt === 0 ? '<p class="muted">If that changes, tell the plan. It takes out what loads the sore spot.</p>' : ''}` },
};
const startSteps = n => ['climb', ...(n.type === 'hybrid' ? ['boulder', 'rope'] : isRope(n.type) ? ['rope'] : ['boulder']), 'when', 'you', 'hurt'];
function gradesHTML(type, cur, goal, n) {
  const list = gradesFor(type), from = gradeIndex(type, n[cur]);
  return `<section><h2>Hardest ${type === 'boulder' ? 'boulder' : 'route'} you have sent</h2>${gradeStrip(cur, list, n[cur], 'Hardest send')}<p class="fine">${type === 'boulder' ? 'New to this? Pick V0.' : 'New to this? Pick 5.5.'}</p></section>
  ${n[cur] ? `<section><h2>Grade you want next</h2>${gradeStrip(goal, list.slice(from, from + 8), n[goal], 'Goal grade')}</section>` : ''}`;
}
// Answers are kept on the phone until the plan is made, so a reload or a detour loses nothing.
const DRAFT = 'crux.draft';
const keepDraft = () => { if (route()[0] === 'start' && route()[1] && ui.setup) try { localStorage.setItem(DRAFT, JSON.stringify(ui.setup)); } catch { /* storage unavailable */ } };
const dropDraft = () => { try { localStorage.removeItem(DRAFT); } catch { /* storage unavailable */ } };
const readDraft = () => {
  try { const d = JSON.parse(localStorage.getItem(DRAFT)); return Array.isArray(d?.days) && Array.isArray(d.injuries) && Array.isArray(d.customInjury?.omit) ? { ...newInput(), ...d, start: today() } : null; } catch { return null; }
};
// Edit plan: base is what the form held when it opened.
const setupKey = n => JSON.stringify({ ...n, days: [...n.days].sort() });
const dirty = () => !!(ui.base && ui.setup) && setupKey(ui.setup) !== ui.base;
const markDirty = () => $('[data-form=plan]')?.classList.toggle('dirty', dirty());
const noSetup = () => { ui.setup = null; ui.base = null; };
function vStart(step) {
  if (!step) {
    const card = (act, ic, t, sub) => `<button type="button" class="choice" data-act="begin" data-v="${act}">${chip(ic)}<span class="grow"><b>${t}</b><small>${sub}</small></span>${icon('next')}</button>`;
    return `${head('What brings you here?', '', isNew() ? '#stats' : '#settings')}<div class="stack">
    ${card('plan', 'plan', 'Build a plan', 'A few quick questions, then your first week')}${card('log', 'log', 'Log climbs', 'Start a session now, no setup')}${card('look', 'compass', 'Explore the app', 'Look around with sample data')}</div>
    <p class="fine foot">Climbing is dangerous. ${APP} gives general information and cannot replace an instructor or a doctor. You can change your mind about any of this later.</p>`;
  }
  if (ui.base) noSetup();
  const n = (ui.setup ??= readDraft() || newInput()), l = startSteps(n), open = l.findIndex(x => START[x].ok(n) !== true), k = Math.min(open < 0 ? l.length : open + 1, Math.max(1, +step || 1)), q = START[l[k - 1]];
  return `${head(q.title, '', k > 1 ? `#start/${k - 1}` : '#start')}<div class="progress" role="img" aria-label="Step ${k} of ${l.length}">${l.map((_, i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</div>
  <form class="stack roomy" data-form="answers" data-step="${k}">${q.html(n)}<button class="btn primary">${k === l.length ? 'Make my plan' : 'Continue'}</button></form>`;
}
function vReady() {
  const p = state.plan;
  if (!p) return vStart();
  const l = p.items.filter(i => i.status === 'planned' && i.date >= today()), first = l.filter(i => diffDays(l[0].date, i.date) < 7);
  return `${head(l[0]?.kind === 'hold' ? 'Your plan is on hold' : 'Your first week')}<p class="muted lead">${esc(goalText(p.input))} by ${fmt(p.input.target, { month: 'long', day: 'numeric', year: 'numeric' })}. Tap a session to see it.</p>
  <div class="list">${first.map(itemRow).join('')}</div>${limitsCard(p)}
  <a class="btn primary" href="#plan">Open my plan</a><a class="btn" href="#log">Log a climb</a>
  <p class="fine foot">Edit plan also has a weak spot to work on, a start time for each day and more.</p>`;
}
// Where things are, in one screen. It is also in Settings.
const vGuide = () => `${head('Find your way', '', '#stats')}<div class="list">${[['stats', 'stats', 'Dashboard', 'Today, your week, your progress'], ['plan', 'plan', 'Plan', 'What to do on each day'], ['log', 'log', 'Log', 'Pick a grade, then tap how it went'], ['coach', 'coach', 'Coach', 'Advice, a dictionary and what your log shows'], ['timer', 'timer', 'Timer', 'Rests, hangs and circuits'], ['videos', 'camera', 'Videos', 'Review and compare your tries']].map(([h, ic, t, x]) => `<a class="row" href="#${h}">${chip(ic)}<span class="grow"><b>${t}</b><small>${x}</small></span>${icon('next')}</a>`).join('')}</div>
  ${sampleNote()}
  ${state.plan && !state.plan.demo ? '' : '<a class="btn primary" href="#start/1">Build my plan</a>'}`;

/* ---------- Dashboard ---------- */
const statsTools = `<button class="iconbtn" data-act="cover" aria-label="Change Dashboard photo">${icon('image')}</button><a class="iconbtn" href="#settings" aria-label="Settings">${icon('gear')}</a>`;
const coverPhoto = () => (state.cover ? `<img class="bg" data-photo="${esc(state.cover.photo)}" alt="" style="object-position:${state.cover.pos}% ${state.cover.pos}%">` : '');
const updateNote = () => (ui.update ? '<div class="note"><span>New version ready</span><button class="btn small" data-act="update">Reload</button></div>' : '');
const cover = html => `<section class="cover${state.cover ? ' own' : ''}">${coverPhoto()}${bar('Dashboard', statsTools)}<h1>Dashboard</h1>${html}</section>${updateNote()}`;
// Monday to Sunday: what was logged and what the plan asked for.
function thisWeek() {
  const now = today(), from = addDays(now, -((weekday(now) + 6) % 7)), to = addDays(from, 6), logged = state.sessions.filter(s => s.date >= from && s.date <= to);
  const items = (state.plan?.items || []).filter(i => i.date >= from && i.date <= to);
  const cells = Array.from({ length: 7 }, (_, k) => {
    const d = addDays(from, k), did = logged.some(s => s.date === d) || items.some(i => i.date === d && i.status === 'done'), due = items.some(i => i.date === d && i.status === 'planned');
    const item = items.find(i => i.date === d && ['planned', 'done'].includes(i.status));
    return `<li class="${did ? 'did' : due ? 'due' : ''}${d === now ? ' now' : ''}"><i>${did ? icon('check') : item ? icon(KIND_ICON[item.kind]) : ''}</i><span aria-hidden="true">${fmt(d, { weekday: 'narrow' })}</span><span class="vh">${fmt(d, { weekday: 'long' })}: ${did ? 'trained' : due ? 'planned' : 'rest'}</span></li>`;
  });
  const n = logged.length, climbs = logged.reduce((a, s) => a + s.climbs.length, 0), planned = items.filter(i => ['planned', 'done'].includes(i.status)).length;
  return `<section class="card week"><div class="cardhead"><h2>This week</h2><span class="fine">${planned ? `${items.filter(i => i.status === 'done').length} of ${planned} planned` : plural(n, 'session')}${climbs ? `, ${plural(climbs, 'climb')}` : ''}</span></div><ul>${cells.join('')}</ul></section>`;
}
// The one thing to do next, with its button.
const nextCard = i => {
  if (state.activeId) return `<section class="card next"><div class="hrow">${chip('log')}<div class="grow"><p class="fine">Now</p><h2>Session in progress</h2></div></div><a class="btn primary" href="#log">Keep logging</a></section>`;
  if (!i) return state.plan ? '' : `<a class="note" href="#start/1"><span>No plan yet</span><b>Build one</b></a>`;
  const now = i.date === today();
  return `<section class="card next"><a class="hrow" href="#item/${i.id}">${kindIcon(i)}<div class="grow"><p class="fine">${relative(i.date)}</p><h2>${esc(itemTitle(i))}</h2></div><span class="muted">${i.minutes} min</span></a>${now && i.kind !== 'hold' ? `<button class="btn primary" data-act="start-item" data-id="${i.id}">Start</button>` : `<div class="btns"><a class="btn" href="#item/${i.id}">See it</a><a class="btn" href="#log">Log a climb</a></div>`}</section>`;
};
const sampleNote = () => (state.plan?.demo || state.sessions.some(s => s.demo) ? `<div class="note sample"><span>Sample: ${SAMPLES.find(x => state.plan?.id === `demo-${x.id}`)?.name || 'climbs'}</span><button class="link" data-act="samples">Change</button><button class="link" data-act="undemo">Remove</button></div>` : '');
// The Dashboard opens on what the plan trains, or else on what you log most. One session of something else changes nothing.
function usualType() {
  const n = t => state.sessions.filter(s => s.type === t).length, p = state.plan?.input.type, want = p === 'hybrid' ? 'boulder' : p;
  return n(want) ? want : Object.keys(TYPES).sort((a, b) => n(b) - n(a))[0];
}
function vStats() {
  if (isNew()) return vWelcome();
  const ss = state.sessions, nxt = nextItem(), next = nextCard(nxt);
  if (!ss.length) {
    return `${cover('<p>Your hardest send will show here</p>')}${checkIn()}${next}${state.plan ? thisWeek() : ''}
    <section class="empty"><div class="ghost" aria-hidden="true">${[1, 2, 4, 7].map(n => `<i style="width:${n * 13}%"></i>`).join('')}</div>
    <h2>Your grade pyramid starts here</h2><p>Log a session and your sends stack up by grade.</p>
    <a class="btn primary" href="#log">Log a session</a></section>`;
  }
  const type = (ui.type ??= usualType()), now = today();
  const from = { all: '0', year: addDays(now, -365), q: addDays(now, -90) }[ui.range];
  const inRange = ss.filter(s => s.date >= from), climbs = climbsOf(inRange, type), sends = climbs.filter(isSend), top = hardest(inRange, type);
  const first = climbs.length ? Math.round((climbs.filter(firstTry).length / climbs.length) * 100) : 0, kind = type === 'boulder' ? 'boulder' : TYPES[type].toLowerCase();
  const goal = state.plan ? goalsOf(state.plan.input).find(g => logTypesOf(state.plan.input, g.type).includes(type)) : null, left = goal ? diffDays(now, goal.target) : 0;
  const tr = trend(inRange, type);
  const nag = ss.filter(s => !s.demo).length >= 5 && (!state.lastBackup || diffDays(state.lastBackup, now) > 30);
  return `${cover(top ? `<div class="hero"><div class="grow"><p>Hardest ${kind} send</p>${tape(top.grade, 'xl')}<p>${top.name ? `<b>${esc(top.name)}</b><br>` : ''}${top.status === 'onsight' ? 'Onsighted' : top.status === 'flash' ? 'Flashed' : `Sent in ${plural(top.attempts, 'try').replace('trys', 'tries')}`}, ${relative(top.date)}</p></div>${top.photos[0] ? thumb(top.photos[0]) : ''}</div>` : `<p>No ${kind} sends in this period</p>`)}
  ${sampleNote()}
  ${reviewNote()}<div class="cols"><div>${checkIn()}${next}${thisWeek()}</div>
  <div><section><h2>Progress</h2><div class="filters">${seg('type', [['boulder', 'Boulder'], ['sport', 'Sport'], ['trad', 'Trad']], type, 'Discipline')}${seg('range', [['q', '90 d'], ['year', 'Year'], ['all', 'All']], ui.range, 'Period')}</div>
  <dl class="nums"><div><dt>Sends</dt><dd>${sends.length}</dd></div><div><dt>First try</dt><dd>${first}%</dd></div><div><dt>Sessions</dt><dd>${inRange.filter(s => s.type === type).length}</dd></div></dl></section>
  ${sends.length ? `<section class="card"><div class="cardhead"><h2>Grade pyramid</h2>${goal && left >= 0 ? `<span class="fine">${plural(left, 'day')} to ${goal.goal}</span>` : ''}</div>${pyramid(inRange, type, goal?.goal)}</section>` : ''}
  ${tr ? `<section class="card"><h2>Hardest send by month</h2>${tr}</section>` : ''}
  <section><div class="cardhead"><h2>Recent sessions</h2>${ss.length > 4 ? '<a class="link" href="#history">See all</a>' : ''}</div><div class="list">${sortedSessions().slice(0, 4).map(sessionRow).join('')}</div></section></div></div>
  ${nag ? '<p class="fine center">It has been a while since your last backup. <a class="link" href="#settings">Back up</a></p>' : ''}`;
}
const vHistory = () => {
  const by = new Map();
  for (const s of sortedSessions()) { const m = s.date.slice(0, 7); by.set(m, [...(by.get(m) || []), s]); }
  return `${head('All sessions', '', '#stats')}${[...by.values()].map(l => `<section><div class="cardhead"><h2>${fmt(l[0].date, { month: 'long', year: 'numeric' })}</h2><span class="fine">${plural(l.length, 'session')}</span></div><div class="list">${l.map(sessionRow).join('')}</div></section>`).join('') || '<p class="muted">Nothing logged yet</p>'}`;
};

function vReview(from) {
  const by = new Map();
  for (const x of toReview()) { const m = x.s.date.slice(0, 7); by.set(m, [...(by.get(m) || []), x]); }
  return `${head('To review', '', from === 'settings' ? '#settings' : '#stats')}${[...by.values()].map(l => `<section><div class="cardhead"><h2>${fmt(l[0].s.date, { month: 'long', year: 'numeric' })}</h2><span class="fine">${plural(l.length, 'climb')}</span></div><div class="list">${l.map(({ s, c }) => `<button class="row" data-act="edit-climb" data-id="${c.id}" data-sid="${s.id}">${tape(c.grade, 'sm open')}<span class="grow"><b>${esc(c.name || 'No route name')}</b><small>${relative(s.date)} · ${esc(s.location || 'No location')}</small></span>${icon('next')}</button>`).join('')}</div></section>`).join('') || '<p class="muted">Nothing to review</p>'}`;
}

/* ---------- Log ---------- */
function vLog() {
  if (state.activeId && sessionById(state.activeId)) return vSession(state.activeId);
  const s = (ui.start ??= { date: today(), type: sortedSessions()[0]?.type || (isRope(state.plan?.input.type) ? state.plan.input.type : 'boulder'), location: recents()[0] || '' });
  const planned = state.plan?.items.filter(i => i.date === today() && i.status === 'planned') || [];
  return `${head('New session')}
  ${planned.map(i => `<section class="card today"><p class="label">Planned for today</p><h2>${esc(itemTitle(i))}</h2><p class="muted">${discLabel(i, state.plan.input) ? `${discLabel(i, state.plan.input)} · ` : ''}${esc(describe(i, state.plan.input).target)} · ${i.minutes} min</p><div class="btns"><button class="btn primary" data-act="start-item" data-id="${i.id}">Start this session</button><a class="btn" href="#item/${i.id}">Details</a></div></section>`).join('')}
  <form class="stack" data-form="start">${seg('start-type', Object.entries(TYPES), s.type, 'Discipline')}
  <div class="list form"><label><span>Location</span><input name="location" value="${esc(s.location)}" placeholder="Gym or crag" autocomplete="off" maxlength="120" enterkeyhint="done"></label><label><span>Date</span><input type="date" name="date" value="${s.date}" max="${today()}" required></label></div>
  ${recents().length > 1 ? `<div class="chips">${recents().map(r => `<button type="button" data-act="loc" data-v="${esc(r)}" aria-pressed="${r === s.location}">${esc(r)}</button>`).join('')}</div>` : ''}
  <button class="btn ${planned.length ? '' : 'primary'}">Start session</button></form>
  ${state.sessions.length ? `<section><div class="cardhead"><h2>Earlier</h2><a class="link" href="#history">See all</a></div><div class="list">${sortedSessions().slice(0, 3).map(sessionRow).join('')}</div></section>` : ''}`;
}

function vSession(id) {
  const s = sessionById(id);
  if (!s) return `${head('Session', '', '#stats')}<p class="muted">This session was deleted</p>`;
  const live = state.activeId === id, done = ui.finished === id, adding = live || ui.adding === id, top = hardest([s], s.type), after = done && nextItem(), d = ui.draft, sel = state.lastGrade[s.type] || (isRope(s.type) ? '5.10a' : 'V3');
  const rope = isRope(s.type), pitches = rope ? s.climbs.reduce((n, c) => n + (c.pitches || 1), 0) : 0;
  const item = s.planItemId && state.plan?.items.find(i => i.id === s.planItemId);
  const mins = s.startedAt && s.endedAt ? Math.round((s.endedAt - s.startedAt) / 6e4) : 0;
  return `${head(live ? 'Logging' : done ? 'Session done' : relative(s.date), live ? '<button class="btn small primary" data-act="finish">Finish</button>' : '', live ? '' : '#history')}
  <button class="meta" data-act="edit-session" data-id="${id}"><span>${live || done ? `${relative(s.date)} · ` : ''}${esc(s.location || 'Add a location')} · ${TYPES[s.type]}${pitches > s.climbs.length ? ` · ${plural(pitches, 'pitch')}` : ''}${mins > 0 && mins < 720 ? ` · ${mins} min` : ''}${s.rpe ? ` · effort ${s.rpe}/10` : ''}</span><b>Edit</b></button>
  ${item ? `<a class="note" href="#item/${item.id}"><span>${esc(itemTitle(item))}: ${esc(describe(item, state.plan.input).target)}</span><b>See session</b></a>` : ''}
  ${live ? '' : `<dl class="nums"><div><dt>Climbs</dt><dd>${s.climbs.length}</dd></div><div><dt>Sends</dt><dd>${sendsIn(s)}</dd></div><div><dt>Hardest</dt><dd>${top ? tape(top.grade) : 'None yet'}</dd></div></dl>`}
  ${adding ? `<section class="quick" data-sid="${id}"><div class="strip" role="group" aria-label="Grade">${gradesFor(s.type).map(g => `<button type="button" data-act="pick" data-v="${g}" data-type="${s.type}" aria-pressed="${g === sel}"${hue(g)}>${g}</button>`).join('')}</div>
    <div class="tries"><span>Tries</span><div class="stepper"><button type="button" data-act="tries" data-v="-1" aria-label="Fewer tries">−</button><output>${d.attempts}</output><button type="button" data-act="tries" data-v="1" aria-label="More tries">+</button></div>
      <label class="iconbtn" aria-label="Add photo or video">${icon('camera')}${pickMedia('draft')}</label>
      <button type="button" class="iconbtn" data-act="draft-notes" aria-label="Add name or note" aria-expanded="${d.open}">${icon('note')}</button></div>
    ${rope ? `<div class="list">${pitchPicker(d.pitches, d.wheel, true)}</div>` : ''}
    ${d.photos.length || d.videos.length ? `<div class="thumbs">${d.videos.map(v => clip(v, cross('draft-unvideo', v.id, 'video'))).join('')}${d.photos.map(p => thumb(p, cross('draft-unphoto', p, 'photo'))).join('')}</div>` : ''}
    ${d.open ? `<div class="stack"><input data-draft="name" aria-label="Climb name" placeholder="Name (optional)" maxlength="120" value="${esc(d.name)}"><textarea data-draft="notes" aria-label="Notes" placeholder="Beta, conditions, what to fix" rows="2" maxlength="4000">${esc(d.notes)}</textarea>${starPicker(d.stars, true)}</div>` : ''}
    <div class="status">${Object.entries(STATUS).map(([k, v]) => `<button type="button" class="${k}" data-act="add" data-v="${k}" data-id="${id}"><i class="${k}"></i>${v.label}<small>${v.tip}</small></button>`).join('')}</div>
    <p class="fine center">Pick a grade, then tap how it went to log it</p>${live ? restHTML() : ''}</section>` : ''}
  ${s.climbs.length ? `<section><div class="cardhead"><h2>${plural(s.climbs.length, 'climb')}</h2><span class="fine">${plural(sendsIn(s), 'send')}</span></div><div class="list">${[...s.climbs].reverse().map(c => climbRow(c, id)).join('')}</div></section>` : ''}
  ${s.notes ? `<section><h2>Session notes</h2><p class="pre">${esc(s.notes)}</p></section>` : ''}
  ${after ? `<section><h2>Next up</h2><div class="list">${itemRow(after)}</div></section>` : ''}
  ${adding ? '' : `<div class="stack">${done ? '<a class="btn primary" href="#stats">Done</a>' : ''}<button class="btn" data-act="add-more" data-id="${id}">Add a climb</button></div>`}`;
}
// One tap rest between attempts. It shares the clock with the Timer tab.
const restText = at => `${T.timer.pausedAt ? 'Paused' : at?.seg.k || 'Rest'} ${clock(at?.left || 0)}`;
const restHTML = () => (T.timer.segs
  ? `<div class="resting on" id="rest"><b id="restleft">${restText(T.locate(T.timer.segs, T.now()))}</b>${T.timer.key === 'rest' ? '<button type="button" class="btn small" data-act="rest-start">Restart</button>' : ''}<button type="button" class="btn small" data-act="rest-stop">Stop</button></div>`
  : `<div class="resting" id="rest"><span>Rest</span><div class="stepper"><button type="button" data-act="rest-len" data-v="-1" aria-label="Shorter rest">−</button><output>${clock(ui.rest)}</output><button type="button" data-act="rest-len" data-v="1" aria-label="Longer rest">+</button></div><button type="button" class="btn small" data-act="rest-start">Start rest</button></div>`);
// Swap only this row, so a note being typed keeps its place and the keyboard stays up.
const drawRest = () => { if ($('#rest')) $('#rest').outerHTML = restHTML(); };
const climbRow = (c, sid) => `<button class="row climb" data-act="edit-climb" data-id="${c.id}" data-sid="${sid}">${tape(c.grade, `sm ${isSend(c) ? '' : 'open'}`)}<span class="grow"><b>${c.review ? '<span class="hard">To review</span>' : `<i class="dot ${c.status}"></i>${STATUS[c.status].label}`}${c.attempts > 1 ? `<em>${c.attempts} tries</em>` : ''}${c.pitches > 1 ? `<em>${plural(c.pitches, 'pitch')}</em>` : ''}${c.stars ? `<em role="img" aria-label="${plural(c.stars, 'star')}">★ ${c.stars}</em>` : ''}</b>${c.name || c.notes ? `<small>${esc([c.name, c.notes].filter(Boolean).join(': '))}</small>` : ''}</span>${c.videos[0] ? `<span class="thumb mini" role="img" aria-label="Has a video">${still(c.videos[0])}<span class="len">${icon('play')}</span></span>` : c.photos[0] ? `<span class="thumb mini"><img data-photo="${esc(c.photos[0])}" alt="Has a photo"></span>` : ''}</button>`;

// Why an imported climb is waiting: a grade that could mean two things, or a style that might not count.
const reviewWhy = c => [readGrade(c.orig)?.sure === false && 'Pick the closest grade.', /top rope|followed/i.test(c.tag) && 'Choose how this should count.'].filter(Boolean).join(' ') || 'Check this climb.';

function climbSheet(sid, cid) {
  const s = sessionById(sid), c = s.climbs.find(x => x.id === cid);
  openSheet('Edit climb', `<form class="stack" data-form="climb" data-sid="${sid}" data-id="${cid}">
  ${c.review ? `<p class="note warn"><span>${reviewWhy(c)}</span></p>` : ''}
  <div class="list form">${cell('Grade', select('grade', gradesFor(s.type).map(g => [g, g]), c.grade))}${cell('Result', select('status', Object.entries(STATUS).map(([k, v]) => [k, v.label]), c.status))}${cell('Tries', `<input type="number" inputmode="numeric" name="attempts" min="1" max="999" value="${c.attempts}">`)}${cell('Name', `<input name="name" maxlength="120" value="${esc(c.name)}" placeholder="Optional" autocomplete="off">`)}${isRope(s.type) ? pitchPicker(c.pitches || 1, false) : ''}</div>
  ${c.tag || c.orig ? `<p class="fine">${[c.tag && esc(c.tag), c.orig && `Mountain Project grade: ${esc(c.orig)}`].filter(Boolean).join('<br>')}</p>` : ''}
  ${c.url ? `<div class="list"><a class="row" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer"><span class="grow">Open on Mountain Project</span>${icon('next')}</a></div>` : ''}
  ${starPicker(c.stars)}
  ${field('Notes', `<textarea name="notes" rows="3" maxlength="4000">${esc(c.notes)}</textarea>`)}
  <div class="thumbs">${c.videos.map(v => clip(v, cross('unvideo', v.id, 'video', ` data-sid="${sid}" data-cid="${cid}"`))).join('')}${c.photos.map(p => thumb(p, cross('unphoto', p, 'photo', ` data-sid="${sid}" data-cid="${cid}"`))).join('')}<label class="addphoto">${icon('camera')}<span>Photo or<br>video</span>${pickMedia('climb')}</label></div>
  <div class="list"><button type="button" class="row" data-act="beta" data-id="${cid}">${icon('beta')}<span class="grow"><b>Beta card</b><small>${c.beta ? plural(c.beta.holds.length, 'move') : 'Mark the holds on a picture'}</small></span>${icon('next')}</button></div>
  <button class="btn primary">${c.review ? 'Confirm' : 'Save'}</button><button type="button" class="btn danger" data-act="del-climb" data-id="${cid}" data-sid="${sid}">Delete climb</button></form>`);
}
// A video added from the Videos page still belongs to a climb: a new one today, or one already in the log.
function clipSheet() {
  const { v, type } = ui.newClip, past = sortedSessions().flatMap(s => [...s.climbs].reverse().map(c => ({ s, c }))).slice(0, 8), last = state.lastGrade[type] || (isRope(type) ? '5.10a' : 'V3');
  openSheet('Which climb is this?', `<div class="stack"><div class="thumbs"><span class="thumb"><img data-photo="${esc(v.still)}" alt=""></span></div>
  <form class="stack" data-form="newclip"><h3>A climb from today</h3>${seg('clip-type', Object.entries(TYPES), type, 'Discipline')}<div class="list form">${cell('Grade', select('grade', gradesFor(type).map(g => [g, g]), last))}${cell('Result', select('status', Object.entries(STATUS).map(([k, x]) => [k, x.label]), 'project'))}${cell('Name', '<input name="name" maxlength="120" placeholder="Optional" autocomplete="off">')}</div><button class="btn primary">Log climb and add video</button></form>
  ${past.length ? `<section><h3>Or one you logged</h3><div class="list">${past.map(({ s, c }) => `<button type="button" class="row" data-act="clip-to" data-id="${c.id}">${tape(c.grade, `sm ${isSend(c) ? '' : 'open'}`)}<span class="grow"><b>${esc(c.name || STATUS[c.status].label)}</b><small>${relative(s.date)}${s.location ? `, ${esc(s.location)}` : ''}</small></span>${icon('next')}</button>`).join('')}</div></section>` : ''}</div>`);
}
const placeClip = c => { const { v } = ui.newClip; ui.newClip = null; c.videos.push(v); closeSheet(); commit(); go(`clip/${v.id}`); toast('Video added'); };
const readClimb = f => {
  const c = sessionById(f.dataset.sid)?.climbs.find(x => x.id === f.dataset.id), d = new FormData(f);
  if (!c) return null;
  const status = d.get('status'), n = Math.min(999, Math.max(1, parseInt(d.get('attempts'), 10) || 1));
  Object.assign(c, { grade: d.get('grade'), status, attempts: triesFor(status, n), name: d.get('name').trim(), notes: d.get('notes').trim(), stars: +d.get('stars') || null });
  if (d.has('pitches')) c.pitches = clampPitches(d.get('pitches'));
  return c;
};

/* ---------- Plan ---------- */
const TRAD_NOTE = 'Trad plans use the same training as sport plans. They do not teach gear placement, anchors or rope systems. Learn those from a qualified guide or instructor.';
// Hardest send in your own log across the session types that count toward a goal.
const bestOf = types => { const real = state.sessions.filter(s => !s.demo); return types.map(t => hardest(real, t)?.grade).filter(Boolean).sort((a, b) => gradeIndex(types[0], b) - gradeIndex(types[0], a))[0]; };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEAK = [['none', 'Nothing in particular'], ['fingers', 'Finger strength'], ['power', 'Power'], ['endurance', 'Endurance'], ['technique', 'Technique'], ['body', 'Body and core strength'], ['head', 'Fear and commitment'], ['custom', 'Custom']];
const links = l => l.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('');
const loadList = l => l.map(t => LOADS[t]).join(', ');
// Sample climbers are adults, unless your own birth date says you are not.
const planFor = (inp, demo) => withLimits(inp, demo ? { ...state.profile, adult: true } : state.profile && { ...state.profile, apeCm: apeOf(state.profile) }, today());
const apeOf = p => (p?.spanCm && p?.heightCm ? Math.round((p.spanCm - p.heightCm) * 10) / 10 : null);
const rulesNow = () => profileRules({ ...state.profile, apeCm: apeOf(state.profile) }, state.plan?.input.years ?? null, today());
// Injury and profile limits changed: rebuild what is ahead, keep what is done.
function refreshLimits() {
  const p = state.plan;
  if (!p) return false;
  const input = planFor(upgradeInput(p.input), p.demo);
  if (p.input.load && sameLimits(input.load, p.input.load)) return false;
  try { state.plan = refit(p, input, today()); } catch { state.plan = { ...p, input }; }
  return true;
}

/* ---------- Injuries ---------- */
function injuryFields(n) {
  const areas = [...new Set(INJURIES.map(i => i.area))], chosen = n.injuries.filter(x => x !== 'custom').map(injuryById).filter(Boolean), c = n.customInjury;
  return `<fieldset class="stack"><legend>Injuries and sore spots</legend>
  ${chosen.map(i => `<div class="card inj ${i.first ? 'first' : ''}"><div class="cardhead"><h3>${esc(i.name)}</h3><button type="button" class="link" data-act="inj-del" data-v="${i.id}" aria-label="Remove ${esc(i.name)}">Remove</button></div>${i.first ? '<p><b>See a clinician before you train</b></p>' : `<p class="fine">Taken out: ${esc(loadList(i.omit))}</p>${i.ease[0] ? `<p>${esc(i.ease[0])}</p>` : ''}`}<a class="link" href="#injury/${i.id}">What this means</a></div>`).join('')}
  ${n.injuries.includes('custom') ? `<div class="card stack inj"><div class="cardhead"><h3>Your own entry</h3><button type="button" class="link" data-act="inj-del" data-v="custom">Remove</button></div>${field('What is it', `<input name="customName" maxlength="80" value="${esc(c.name)}" placeholder="For example, sore left wrist">`)}<fieldset><legend>What does it hurt to do</legend>${`<div class="list form">${Object.entries(LOADS).map(([k, l]) => toggle(l[0].toUpperCase() + l.slice(1), `data-load="${k}"`, c.omit.includes(k))).join('')}</div>`}<small>Everything you turn on is taken out of your plan. ${APP} cannot judge an injury it has no research for, so get it checked if it is not settling.</small></fieldset></div>` : ''}
  <label class="field"><span class="vh">Add an injury</span><select name="addinj"><option value="">Add an injury</option>${areas.map(a => `<optgroup label="${esc(a)}">${INJURIES.filter(i => i.area === a && !n.injuries.includes(i.id)).map(i => `<option value="${i.id}">${esc(i.name)}</option>`).join('')}</optgroup>`).join('')}${n.injuries.includes('custom') ? '' : '<option value="custom">Custom</option>'}</select><small>This does not replace a diagnosis. It takes loads out of the plan.</small></label>
  ${mustSeeFirst(n).length ? `<div class="list form">${toggle('A clinician has cleared me to climb easily again', 'name="cleared"', n.cleared)}</div><small>Until this is on, every session is on hold. After that, heavier loads stay out until you remove the injury here.</small>` : ''}</fieldset>`;
}
function vInjury(id) {
  const i = injuryById(id);
  if (!i) return `${head('Injury', '', '#plan')}<p class="muted">Not found</p>`;
  return `${head(esc(i.name), '', ui.setup ? (state.plan ? '#setup' : `#start/${startSteps(ui.setup).length}`) : '#plan')}
  ${i.first ? '<p class="note warn"><span>See a clinician before you climb or train with this.</span></p>' : ''}
  ${chunks([i.what])}
  <section><h2>What your plan leaves out</h2><div class="tags">${i.omit.map(t => `<span>${LOADS[t][0].toUpperCase() + LOADS[t].slice(1)}</span>`).join('')}</div>${chunks([i.because])}</section>
  ${i.ease.length ? `<section><h2>What tends to help</h2>${chunks(i.ease)}</section>` : ''}
  <section class="card seek"><h2>When to get it seen</h2><p>${esc(i.seek)}</p></section>
  <div class="list"><details><summary><span>Sources</span>${icon('next')}</summary><div class="more">${links(i.s)}</div></details></div><p class="fine foot">General information, not a diagnosis or a rehab plan.</p>`;
}

/* ---------- Profile ---------- */
const CM = 2.54, LB = .45359237, r1 = n => Math.round(n * 10) / 10;
const avatar = (cls = '') => `<span class="avatar ${cls}">${state.profile?.photo ? `<img data-photo="${esc(state.profile.photo)}" alt="">` : icon('user')}</span>`;
function vProfile() {
  const p = (ui.prof ??= { name: '', birth: null, sex: null, heightCm: null, weightKg: null, spanCm: null, photo: null, units: 'imperial', ...state.profile });
  const imp = p.units === 'imperial', num = (k, v, unit, lo, hi, step = 'any', label = '') => `<span class="unit"><input type="number" inputmode="decimal" name="${k}"${label ? ` aria-label="${label}"` : ''} placeholder="0" value="${v ?? ''}" min="${lo}" max="${hi}" step="${step}"><i>${unit}</i></span>`;
  const inches = p.heightCm && Math.round(p.heightCm / CM), ape = apeOf(p), rules = rulesNow();
  return `${head('Profile', '', isNew() ? '#stats' : '#settings')}<form class="stack" data-form="profile">
  <div class="who">${p.photo ? `<span class="avatar big"><img data-photo="${esc(p.photo)}" alt="Your photo"></span>` : `<span class="avatar big">${icon('user')}</span>`}<div class="stack"><label class="btn small">${p.photo ? 'Change photo' : 'Add a photo'}<input type="file" accept="image/*" data-file="profile" class="vh"></label>${p.photo ? '<button type="button" class="link" data-act="prof-unphoto">Remove photo</button>' : ''}</div></div>
  <div class="list form">${cell('Name', `<input name="name" maxlength="60" autocomplete="given-name" placeholder="Optional" value="${esc(p.name)}">`)}${cell('Date of birth', `<input type="date" name="birth" max="${today()}" value="${p.birth || ''}"${p.birth ? '' : ' data-empty'}>`)}${cell('Sex', select('sex', [['', 'Prefer not to say'], ['female', 'Female'], ['male', 'Male']], p.sex || ''))}</div>
  ${foot('Under 18, or with no birth date, the plan leaves out hangboard, small crimps, explosive moves and added weights. Sex adds health advice only.')}
  ${seg('units', [['imperial', 'Feet and pounds'], ['metric', 'Metric']], p.units, 'Units')}
  <div class="list form">${imp ? `<div class="line"><span>Height</span>${num('ft', inches ? Math.floor(inches / 12) : '', 'ft', 2, 8, 1, 'Height, feet')}${num('in', inches ? inches % 12 : '', 'in', 0, 11, 1, 'Height, inches')}</div>` : cell('Height', num('heightCm', p.heightCm && r1(p.heightCm), 'cm', 80, 250))}${cell('Arm span', imp ? num('spanIn', p.spanCm && r1(p.spanCm / CM), 'in', 31, 106) : num('spanCm', p.spanCm && r1(p.spanCm), 'cm', 80, 270))}${cell('Weight', imp ? num('lb', p.weightKg && Math.round(p.weightKg / LB), 'lb', 33, 550) : num('weightKg', p.weightKg && r1(p.weightKg), 'kg', 15, 250))}</div>
  <p class="fine foot" id="ape">${apeText(p)}</p>
  <button class="btn primary">Save profile</button><p class="fine center">Stored on this device only. Every field is optional.</p></form>
  ${rules.notes.length ? `<section><h2>What it changes</h2><div class="list">${rules.notes.map(noteHTML).join('')}</div></section>` : ''}
  <section><h2>How each detail is used</h2><div class="list">${PROFILE_FACTS.map(f => `<details><summary><span>${esc(f.field)}<small>${f.used ? 'Changes your plan' : 'Does not change your plan'}</small></span>${icon('next')}</summary><p>${esc(f.text)}</p>${f.s?.length ? `<div class="more">${links(f.s)}</div>` : ''}</details>`).join('')}</div></section>`;
}
const apeText = p => { const a = apeOf(p); return a === null ? 'Add height and arm span to see your ape index' : `Ape index ${a > 0 ? '+' : a < 0 ? '−' : ''}${p.units === 'imperial' ? `${r1(Math.abs(a) / CM)} in` : `${Math.abs(a)} cm`}, ratio ${(p.spanCm / p.heightCm).toFixed(2)}`; };
const noteHTML = n => `<details><summary><span>${esc(n.title)}</span>${icon('next')}</summary><p>${esc(n.text)}</p>${n.s?.length ? `<div class="more">${links(n.s)}</div>` : ''}</details>`;

/* ---------- Warm-up ---------- */
const exercise = id => EXERCISES.find(e => e.id === id);
const clashOf = (e, l) => [...(e.omit || []).filter(t => l?.omit?.includes(t)).map(t => LOADS[t]), ...(e.adult && l?.youth ? ['finger loading that is left out under 18'] : [])];
const steps = () => (state.warmup?.steps || []).filter(x => !x.ex || exercise(x.ex)).map(x => { const e = exercise(x.ex); return e ? { ...x, name: e.name, how: e.how, why: e.why, omit: e.omit, adult: !!e.adult } : { ...x, omit: [], mine: true }; });
const useOwn = () => setOwnWarmup(state.warmup?.on && state.warmup.steps.length ? { name: state.warmup.name, steps: steps() } : null);
const warmSteps = w => `${w.own ? `<p>${esc(w.name || 'My warm-up')}</p>` : ''}<div class="warm">${w.steps.map(x => `<details ${x.clash?.length ? 'class="clash"' : ''}><summary><span>${esc(x.name)}${x.clash?.length ? '<small>Skip this one for now</small>' : ''}</span><em>${x.min} min</em>${icon('next')}</summary>${x.clash?.length ? `<p><b>Skip this for now.</b> It uses ${esc(x.clash.join(', '))}, which your plan leaves out.</p>` : ''}${x.how ? `<p>${esc(x.how)}</p>` : ''}${x.why ? `<p class="fine">${esc(x.why)}</p>` : ''}</details>`).join('')}</div>${w.intro ? `<p class="fine">${esc(w.intro)}</p>` : ''}
  <div class="pad links"><a class="link" href="#warmup">${state.warmup?.steps.length ? 'Edit my warm-up' : 'Build my own'}</a>${state.warmup?.steps.length ? `<button class="link" data-act="warm-toggle">${w.own ? 'Use the suggested one' : 'Use my own'}</button>` : ''}</div>`;
function vWarmup() {
  const w = state.warmup || { name: '', steps: [], on: true }, l = steps(), min = l.reduce((a, x) => a + x.min, 0), lim = state.plan?.input.load || planFor({ years: 0, injuries: [] }).load;
  return `${head('Warm-up', '', state.plan ? '#plan' : '#coach')}
  <p class="muted">Pick exercises, set the minutes and put them in order. It shows in every session of your plan and in the calendar export.</p>
  <div class="list form">${cell('Name', `<input id="warmname" maxlength="60" value="${esc(w.name)}" placeholder="My warm-up" autocomplete="off">`)}</div>
  ${l.length ? `<section><div class="cardhead"><h2>${min} min</h2><span class="fine">${plural(l.length, 'exercise')}</span></div><div class="list">${l.map((x, k) => { const clash = clashOf(x, lim); return `<div class="wstep"><div><b>${esc(x.name)}</b>${clash.length ? `<small>Your plan leaves out ${esc(clash.join(', '))}</small>` : ''}</div><div class="wtools"><div class="stepper"><button data-act="w-min" data-k="${k}" data-v="-1" aria-label="Less time for ${esc(x.name)}">−</button><output>${x.min} min</output><button data-act="w-min" data-k="${k}" data-v="1" aria-label="More time for ${esc(x.name)}">+</button></div><span class="grow"></span><button class="iconbtn" data-act="w-move" data-k="${k}" data-v="-1" ${k ? '' : 'disabled'} aria-label="Move ${esc(x.name)} up">${icon('up')}</button><button class="iconbtn" data-act="w-move" data-k="${k}" data-v="1" ${k < l.length - 1 ? '' : 'disabled'} aria-label="Move ${esc(x.name)} down">${icon('down')}</button><button class="iconbtn" data-act="w-del" data-k="${k}" aria-label="Remove ${esc(x.name)}">${icon('close')}</button></div></div>`; }).join('')}</div></section>` : '<button class="btn primary" data-act="w-copy">Start from the suggested one</button>'}
  <button class="btn" data-act="w-own">Add my own exercise</button>
  <section><h2>Exercises</h2>${WARM_PHASES.map(p => `<details class="weekfold toolbox" data-fold="warm-${p.key}"${ui.folds.has(`warm-${p.key}`) ? ' open' : ''}><summary><span class="grow"><b>${esc(p.name)}</b><small>${plural(EXERCISES.filter(e => e.phase === p.key).length, 'exercise')}</small></span>${icon('next')}</summary><div class="list"><details><summary><span>Why this part</span>${icon('next')}</summary><p>${esc(p.why)}</p></details>${EXERCISES.filter(e => e.phase === p.key).map(e => { const clash = clashOf(e, lim); return `<details><summary><span>${esc(e.name)}<small>${e.min} min${e.gear && e.gear !== 'none' ? `, needs ${esc([].concat(e.gear).join(', '))}` : ''}${clash.length ? ', not for you right now' : ''}</small></span>${icon('next')}</summary><p>${esc(e.how)}</p>${e.easy ? `<p><b>Easier</b> ${esc(e.easy)}</p>` : ''}<p class="fine">${esc(e.why)}</p>${e.s?.length ? `<div class="more">${links(e.s)}</div>` : ''}<div class="pad"><button class="btn" data-act="w-add" data-v="${e.id}">Add to my warm-up</button></div></details>`; }).join('')}</div></details>`).join('')}</section>
  ${l.length ? '<button class="btn danger" data-act="w-clear">Remove my warm-up</button>' : ''}
  <div class="list"><details><summary><span>Sources</span>${icon('next')}</summary><div class="more">${links(WARMUP_SOURCES)}</div></details></div>`;
}
const editWarm = fn => { state.warmup ??= { name: '', steps: [], on: true }; fn(state.warmup); commit(); };

function vPlan() {
  const p = state.plan;
  if (!p) {
    return `${head('Plan')}<section class="empty"><div class="steps" aria-hidden="true"><i></i><i></i><i></i><i></i></div><h2>Pick a grade and a date</h2><p>You get a week by week plan with exact sessions, coaching for each one, and a calendar file for your phone.</p><a class="btn primary" href="#start/1">Build a plan</a></section>`;
  }
  const n = p.input, now = today(), left = diffDays(now, n.target);
  const w0 = addDays(n.target, -6 - 7 * (p.weeks - 1)), wk = d => Math.floor(diffDays(w0, d) / 7), cur = Math.max(0, wk(now));
  const groups = {};
  for (const i of p.items) (groups[wk(i.date)] ??= []).push(i);
  const keys = Object.keys(groups).map(Number).sort((a, b) => a - b);
  // The top list goes Monday to Sunday like the Dashboard. Training weeks count back from the goal date, so they can start on any day.
  const monday = d => addDays(d, -((weekday(d) + 6) % 7)), due = nextItem(), mon = due && monday(due.date), soon = due ? p.items.filter(i => i.date >= mon && i.date <= addDays(mon, 6)) : [];
  const day = d => fmt(d, { month: 'short', day: 'numeric' });
  const phaseAt = k => p.phases.find(f => k >= f.from && k <= f.to), curPhase = phaseAt(cur), soonPhase = due && phaseAt(wk(due.date));
  const done = p.items.filter(i => i.status === 'done').length;
  const nameOf = k => (k >= p.weeks ? 'After the goal date' : `Week ${k + 1}`), from = k => fmt([addDays(w0, k * 7), n.start].sort().at(-1), { month: 'short', day: 'numeric' });
  const lighter = k => (groups[k].some(i => i.deload) ? 'Lighter week, ' : ''), rows = k => `<div class="list">${groups[k].map(itemRow).join('')}</div>`, fold = k => `data-fold="${k}"${ui.folds.has(k) ? ' open' : ''}`;
  const after = keys.filter(k => !phaseAt(k)), parts = [...p.phases, ...(after.length ? [{ key: '', from: after[0], to: after.at(-1) }] : [])];
  return `${head('Plan', `<button class="btn small" data-act="plan-menu">Edit plan</button>`)}
  <section class="card goalcard">${n.early ? `<div class="pairs">${goalsOf(n).sort((a, b) => a.target.localeCompare(b.target)).map(g => { const d = diffDays(now, g.target); return `<div>${tape(g.goal, 'xl pair')}<p><b>${d >= 0 ? `${plural(d, 'day')} left` : 'Goal date passed'}</b><span class="muted">${fmt(g.target, { month: 'long', day: 'numeric', year: 'numeric' })}</span></p></div>`; }).join('')}</div>`
    : `<div class="hero"><div class="goals">${goalsOf(n).map(g => tape(g.goal, n.type === 'hybrid' ? 'xl pair' : 'xl')).join('')}</div><div class="grow"><b>${left >= 0 ? `${plural(left, 'day')} left` : 'Goal date passed'}</b><p class="muted">${fmt(n.target, { month: 'long', day: 'numeric', year: 'numeric' })}</p></div></div>`}
  <div class="phases" role="img" aria-label="Phases: ${p.phases.map(f => PHASES[f.key]?.name).join(', ')}">${p.phases.map(f => `<i style="flex:${f.to - f.from + 1}" class="h-${HUE[PHASE_ICON[f.key]]}${cur > f.to ? ' past' : cur >= f.from ? ' now' : ''}"></i>`).join('')}</div>
  <div class="phaseline">${curPhase ? phaseIcon(curPhase.key) : ''}<b>${curPhase ? PHASES[curPhase.key]?.name : 'Finished'}</b><span class="fine">${curPhase ? `Week ${cur + 1} of ${p.weeks}, ` : ''}${done} of ${p.items.length} done</span></div>
  </section>
  ${sampleNote()}
  ${limitsCard(p)}
  ${checkIn()}
  ${!due ? '<p class="muted">No sessions ahead. Build a new plan when you are ready.</p>' : `<section><div class="phaseline">${soonPhase && soonPhase !== curPhase ? phaseIcon(soonPhase.key) : ''}<h2>${mon === monday(now) ? 'This week' : mon === addDays(monday(now), 7) ? 'Next week' : 'Coming up'}</h2><span class="fine">${soon.some(i => i.deload) ? 'Lighter, ' : ''}${day(mon)} to ${day(addDays(mon, 6))}</span></div><div class="list">${soon.map(itemRow).join('')}</div></section>`}
  <section><h2>The whole plan</h2>${parts.map(f => {
    const ks = keys.filter(k => k >= f.from && k <= f.to), l = ks.flatMap(k => groups[k]), n = l.filter(i => i.status === 'done').length, ph = PHASES[f.key];
    return !ks.length ? '' : `<details class="weekfold phase${cur > f.to ? ' past' : ''}" ${fold(`p${f.from}`)}><summary>${ph ? phaseIcon(f.key) : chip('plan')}<span><b>${ph?.name || 'After the goal date'}</b><small>${ph ? `${f.from === f.to ? `Week ${f.from + 1}` : `Weeks ${f.from + 1} to ${f.to + 1}`}, from ${from(f.from)}` : `From ${from(ks[0])}`}</small></span><em>${cur >= f.from && cur <= f.to ? 'Now' : cur > f.to ? `${n} of ${l.length}` : ''}</em>${icon('next')}</summary>
    ${ph ? `<p class="why">${esc(ph.why)}</p>` : ''}${ks.map(k => `<details class="week1" ${fold(`w${k}`)}><summary><span><b>${nameOf(k)}</b><small>${lighter(k)}${from(k)}</small></span><em>${k === cur ? 'Now' : plural(groups[k].length, 'session')}</em>${icon('next')}</summary>${rows(k)}</details>`).join('')}</details>`;
  }).join('')}</section>
  <section><h2>About this plan</h2>${tiles([
    layer('goal', 'target', goalsOf(n).length > 1 ? 'Your goals' : 'Your goal', verdictName(n), `<div class="stack">${verdicts(n)}</div>`),
    layer('numbers', 'info', 'The numbers', 'Their sources', chunks(['Set, rest and grade numbers in this plan are starting points. Some come from small studies of adult climbers, others from coaching practice.', 'Do less if you are sore or tired, and stop if anything hurts.', 'The order of the phases follows common coaching practice, and the length of each one is a starting point.'])),
    tileAct('ics-menu', '', 'plan', 'Calendar', 'With reminders')])}</section>`;
}

const limitsCard = p => {
  const l = p.input.load, ids = p.input.injuries || [];
  if (!l || !(l.omit.length || l.hold || l.cap || l.gap)) return ''; // nothing is left out
  const why = [...l.names, ...(l.forAge ? [state.profile?.birth ? 'your age' : 'your age, not known yet'] : [])];
  return `<section class="card ${l.hold ? 'inj first' : ''}"><h2>${l.hold ? 'Training is on hold' : 'Adjusted for you'}</h2>${l.hold ? `<p>See a clinician about ${esc(mustSeeFirst(p.input).map(i => i.name).join(' and '))} first. When they clear you, turn on the switch in Edit plan.</p>` : ''}${l.omit.length && !l.hold ? `<p><b>For</b> ${esc(why.join(', '))}. <b>Left out</b> ${esc(loadList(l.omit))}.</p>` : ''}${l.cap && !l.hold ? `<p class="muted">At most ${plural(l.cap, 'hard session')} a week for your age.</p>` : ''}<div class="more flat">${ids.map(injuryById).filter(Boolean).map(i => `<a href="#injury/${i.id}">${esc(i.name)}</a>`).join('')}${l.forAge || l.cap || l.gap ? `${state.profile?.birth ? '<a href="#profile">What your age changes</a>' : '<a href="#profile">Add your birth date</a>'}` : ''}<a href="#setup">Change injuries</a></div></section>`;
};
// One start time per training day, Monday first. A day left alone follows the usual start.
const dayTimes = n => [1, 2, 3, 4, 5, 6, 0].filter(d => n.days.includes(d)).map(d => cell(DAYS[d], `<input type="time" name="time-${d}" data-day="${d}" value="${n.times?.[d] || n.time}">`)).join('');
function vSetup() {
  const p = state.plan;
  if (!p) return vStart(1);
  if (!ui.base) ui.setup = null; // answers to the first questions are not edits
  // Start from the hardest send in the log when it beats the grade in the plan.
  const upTo = (types, was) => { const up = bestOf(types); return up && gradeIndex(types[0], up) > gradeIndex(types[0], was) ? up : was; };
  const n = (ui.setup ??= p ? { ...structuredClone(p.input), current: upTo(logTypesOf(p.input, p.input.type === 'hybrid' ? 'boulder' : p.input.type), p.input.current), ...(p.input.type === 'hybrid' && { current2: upTo(logTypesOf(p.input, 'sport'), p.input.current2), target: goalsOf(p.input)[0].target, target2: goalsOf(p.input)[1].target }) } : { type: 'boulder', goal: 'V10', current: bestOf(['boulder']) || 'V6', start: today(), target: addMonths(today(), 6), days: [2, 4, 6], minutes: 90, time: '18:00', years: 3, weakness: 'none', weakText: '', weakFocus: 'technique', injuries: [], customInjury: { name: '', omit: [] }, cleared: false, hangboard: true, weights: true });
  n.vary ??= !!n.times;
  const both = n.type === 'hybrid', opts = t => gradesFor(t).map(g => [g, g]);
  if (both) n.rope ??= 'sport';
  ui.base ??= setupKey(n);
  const rope = both ? ropeName(n) : '';
  return `${head(p ? 'Edit plan' : 'Build a plan', '', '#plan')}<form class="stack" data-form="plan">
  ${seg('setup-type', [...Object.entries(TYPES), ['hybrid', 'Hybrid']], n.type, 'Discipline')}
  <div class="list form">${cell(both ? 'Boulder goal' : 'Goal grade', select('goal', opts(both ? 'boulder' : n.type), n.goal))}${cell(both ? 'Hardest boulder' : 'Hardest send so far', select('current', opts(both ? 'boulder' : n.type), n.current))}${both ? cell('Rope goal', select('rope', [['sport', 'Sport'], ['trad', 'Trad'], ['both', 'Sport and trad']], n.rope)) + cell(`${rope} goal`, select('goal2', opts('sport'), n.goal2)) + cell('Hardest route', select('current2', opts('sport'), n.current2)) : ''}</div>
  <div class="list form">${p ? '' : cell('Start', `<input type="date" name="start" value="${n.start}" required>`)}${cell(both ? 'Boulder goal date' : 'Goal date', `<input type="date" name="target" value="${n.target}" required>`)}${both ? cell(`${rope} goal date`, `<input type="date" name="target2" value="${n.target2 || n.target}" required>`) : ''}</div>
  ${both ? foot('Use one date for both, or put them at least a week apart to peak twice.') : ''}
  <div class="stack" id="verdict">${verdictHTML(n)}</div>
  <fieldset><legend>Training days</legend><div class="days">${[1, 2, 3, 4, 5, 6, 0].map(d => `<button type="button" data-act="day" data-v="${d}" aria-pressed="${n.days.includes(d)}">${DAYS[d]}</button>`).join('')}</div><small>Three or four suits most people. At most six.${both ? ' With two goals, three or more days gives each one a turn most weeks.' : ''}</small></fieldset>
  <div class="list form">${cell('Session length', select('minutes', [60, 75, 90, 120, 150].map(m => [m, `${m} min`]), n.minutes))}${cell('Usual start', `<input type="time" name="time" value="${n.time}" required>`)}${toggle('Different times on some days', 'name="vary"', n.vary)}<div id="daytimes"${n.vary ? '' : ' hidden'}>${dayTimes(n)}</div>${cell('Years climbing', select('years', [[0, 'Under 1'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 or more']], Math.min(5, n.years)))}${cell('Weak spot', select('weakness', WEAK, n.weakness))}</div>
  ${n.weakness === 'custom' ? `<div class="card stack">${field('Your weak spot', `<input name="weakText" maxlength="80" value="${esc(n.weakText)}" placeholder="For example, slab footwork">`)}${field('Closest kind of training', select('weakFocus', WEAK.slice(1, -1), n.weakFocus), 'The plan gives this kind of session a regular slot')}</div>` : ''}
  ${ageRow()}
  ${injuryFields(n)}
  <div class="list form">${toggle('I can use a hangboard', 'name="hangboard"', n.hangboard)}${toggle('I can use weights', 'name="weights"', n.weights)}</div>
  <button class="btn primary save">${p ? 'Update from today' : 'Build my plan'}</button>
  ${p ? '<p class="fine center">Finished and past sessions stay. Upcoming ones are rebuilt, except any you added yourself.</p>' : ''}${n.type === 'trad' || (both && n.rope !== 'sport') ? foot(TRAD_NOTE) : ''}</form>`;
}
const verdictName = n => { const l = goalsOf(n).map(g => assess(g).level); return l.includes('far') ? 'Long-range' : l.includes('next') ? 'One step up' : 'Repeat it'; };
const verdicts = n => {
  const each = goalsOf(n).map(g => ({ g, v: assess(g), up: gradeIndex(g.type, g.goal) - gradeIndex(g.type, g.current) })), line = (k, t) => { const [a, b] = split(t); return `<details class="card fold"><summary><span>${k}<small>${esc(a)}</small></span>${icon('next')}</summary><p>${esc(b)}</p></details>`; };
  const name = { next: 'Next step', far: 'Long-range goal', hold: 'Consolidation' };
  // Two far goals say the same thing twice, so say it once.
  const html = each.length > 1 && each.every(x => x.v.level === 'far')
    ? line('Long-range goals', `${each[0].g.goal} is ${each[0].up} steps above your hardest boulder and ${each[1].g.goal} is ${each[1].up} steps above your hardest route. There is no good research on how long that takes. Work toward ${each.map(x => x.v.milestone).join(' and ')} first and update the plan as you send them. Do not add sessions to catch up with a date.`)
    : each.map(x => line(name[x.v.level], x.v.text)).join('');
  return html + (each.length > 1 ? `<p class="fine">${n.early ? `Until ${fmt(n.early.date, { month: 'long', day: 'numeric' })} both goals share your training days. After that, the plan is built for ${esc(n.early.type === 'sport' ? n.goal : n.goal2)} alone.` : 'Both goals share your training days, so each gets less time than it would alone.'}</p>` : '');
};
const verdictHTML = raw => {
  const n = joinDates(raw), dates = goalsOf(n).map(g => g.target), no = t => `<p class="verdict">${t}</p>`;
  if (!isDate(n.start) || dates.some(d => !isDate(d) || diffDays(n.start, d) < 6)) return no('Pick a goal date at least a week after the start.');
  if (n.early && diffDays(n.early.date, n.target) < 7) return no('Set both goals for the same day, or at least a week apart.');
  return verdicts(n);
};

function vItem(id) {
  const p = state.plan, i = p?.items.find(x => x.id === id);
  if (!i) return `${head('Session', '', '#plan')}<p class="muted">This session is no longer in your plan</p>`;
  const d = describe(i, p.input), hold = i.kind === 'hold', near = i.status === 'planned' && HARD.has(i.kind) ? neighbours(p, i) : [];
  const step = (n, title, text, body = '') => { const [a, b] = text; return b || body ? `<details class="step"><summary><i class="num">${n}</i><span>${esc(title)}<small>${esc(a)}</small></span>${icon('next')}</summary>${b ? `<p>${esc(b)}</p>` : ''}${body}</details>` : `<div class="step flat"><i class="num">${n}</i><span>${esc(title)}<small>${esc(a)}</small></span></div>`; };
  const w = d.warmup, first = w ? 2 : 1, cool = d.cool && split(d.cool.text), stop = d.advice && (isAdult() ? d.advice.stop.replace(/ Under 18,.*$/, '') : d.advice.stop);
  const related = hold ? [] : topicsFor(i, { omit: p.input.load?.omit || [], sport: discOf(i, p.input) === 'sport', drill: drillName(i) });
  return `${bar(esc(itemTitle(i)), '', '#plan')}<header class="top hrow">${kindIcon(i, 'big')}<div class="grow"><h1>${esc(itemTitle(i))}</h1><p class="muted">${discLabel(i, p.input) ? `${discLabel(i, p.input)}, ` : ''}${i.minutes} min${hold ? '' : `, ${esc(d.target)}`}${HARD.has(i.kind) ? ', hard' : ''}</p></div></header>
  <p class="fine when">${relative(i.date)} at ${clockTime(i.time || timeFor(p.input, i.date))} · ${PHASES[i.phase]?.name || 'Extra'}${i.deload ? ', lighter week' : ''}</p>
  ${near.length ? `<p class="note warn"><span>${esc(itemTitle(near[0]))} is right next to this on ${relative(near[0].date)}. Move one so your fingers get a day off.</span></p>` : ''}
  ${i.status === 'planned' && hold ? '<a class="btn primary" href="#setup">Open Edit plan</a>' : i.status === 'planned' ? `<div class="btns"><button class="btn primary" data-act="start-item" data-id="${id}">Start and log</button><button class="btn" data-act="done-item" data-id="${id}">Mark done</button></div>` : `<div class="note"><span>${{ done: 'Done', skipped: 'Skipped', missed: i.date > today() ? 'You can’t make this one' : 'You missed this one' }[i.status]}${i.rpe ? `, effort ${i.rpe}/10` : ''}</span>${i.sessionId && sessionById(i.sessionId) ? `<a class="link" href="#session/${i.sessionId}">Open log</a>` : ''}<button class="link" data-act="reset-item" data-id="${id}">Set back to planned</button></div>`}
  ${i.why && i.status === 'planned' ? `<p class="note"><span>${esc(i.why)}</span></p>` : ''}
  ${d.leave ? `<p class="note warn"><span><b>Leave out</b> ${esc(d.leave)}</span></p>` : ''}
  <div class="cols"><div><div class="list steps-list">${w ? step(1, 'Warm up', [`${w.min} min, ${plural(w.steps.length, 'step')}`, ''], warmSteps(w)) : ''}${d.blocks.map(([a, b], k) => (hold ? `<div class="insight"><b>${esc(a)}</b><p>${esc(b)}</p></div>` : step(first + k, a, split(b)))).join('')}${cool ? step(first + d.blocks.length, 'Cool down, optional', cool, d.cool.s?.length ? `<div class="more">${links(d.cool.s)}</div>` : '') : ''}</div>
  ${stop ? `<p class="note warn stop">${icon('warn')}<span>${esc(stop)}</span></p>` : ''}${i.notes ? `<section><h2>Your notes</h2><p class="pre">${esc(i.notes)}</p></section>` : ''}</div>
  <div>${tiles([
    d.advice && layer('focus', 'compass', 'Focus on', plural(d.advice.cues.length, 'cue'), chunks(d.advice.cues)),
    d.advice && layer('why', 'info', 'Why this', 'And what to avoid', `<div class="list">${chunk(d.advice.why)}${chunk(d.advice.avoid, 'Avoid')}</div>`),
    related.length && layer('learn', 'book', 'Related advice', plural(related.length, 'topic'), `<div class="list">${related.map(t => `<a class="row" href="#topic/${t.id}/${i.id}"><span class="grow"><b>${esc(t.t)}</b><small>${esc(t.cat)}</small></span>${icon('next')}</a>`).join('')}</div>`),
    !hold && tileLink('#timer', 'timer', 'Timer', 'Rests and hangs'),
    layer('change', 'plan', 'Change session', i.status === 'planned' ? 'Move, miss or add to calendar' : 'Edit or add to calendar', `<div class="list">${[['edit-item', 'Change day, time or type', ''], ...(i.status === 'planned' ? [['miss-item', i.date > today() ? 'I can’t make it' : 'I missed it', 'The plan adapts']] : []), ['ics-one', 'Add to calendar', 'Only this session']].map(([a, t, x]) => `<button type="button" class="row" data-act="${a}" data-id="${id}"><span class="grow"><b>${t}</b>${x ? `<small>${x}</small>` : ''}</span>${icon('next')}</button>`).join('')}</div>`)])}</div></div>`;
}
function itemSheet(i) {
  const p = state.plan, x = i || { id: '', date: today(), kind: 'technique', minutes: p.input.minutes, time: '', title: '', notes: '' };
  openSheet(i ? 'Change session' : 'Add a session', `<form class="stack" data-form="item" data-id="${x.id}">
  <div class="list form">${cell('Type', select('kind', Object.entries(KINDS).filter(([k]) => k !== 'hold' || x.kind === 'hold'), x.kind))}${p.input.type === 'hybrid' ? cell('Discipline', select('disc', [['boulder', 'Bouldering'], ['sport', ropeName(p.input)]], x.kind ? discOf(x, p.input) : 'boulder')) : ''}</div>
  ${i || p.input.type === 'hybrid' ? foot([i && 'Changing the type rewrites the exercises and advice.', p.input.type === 'hybrid' && 'Discipline is used for volume, technique, projecting and test sessions.'].filter(Boolean).join(' ')) : ''}
  <div class="list form">${cell('Date', `<input type="date" name="date" value="${x.date}" required>`)}${cell('Time', `<input type="time" name="time" value="${x.time || timeFor(p.input, x.date)}"${x.time ? '' : ' data-auto'} required>`)}${cell('Minutes', `<input type="number" inputmode="numeric" name="minutes" min="10" max="300" value="${x.minutes}" required>`)}${cell('Own title', `<input name="title" maxlength="120" value="${esc(x.title)}" placeholder="Optional">`)}</div>
  ${field('Your notes', `<textarea name="notes" rows="3" maxlength="4000">${esc(x.notes)}</textarea>`)}
  <button class="btn primary">Save</button>${i ? `<button type="button" class="btn danger" data-act="del-item" data-id="${x.id}">Remove from plan</button>` : ''}</form>`);
}

/* ---------- Coach ---------- */
const LEVELS = { all: 'All levels', new: 'New climbers', mid: 'Intermediate', adv: 'Advanced' };
const CAT_ICON = { 'Start here': 'compass', Footwork: 'shoe', Movement: 'move', 'Holds and grips': 'hold', 'Walls and styles': 'wall', Training: 'bell', Tactics: 'flag', 'Head game': 'head', 'Body and recovery': 'moon', Saved: 'star' };
const CAT_SHORT = { 'Holds and grips': 'Holds', 'Walls and styles': 'Walls', 'Body and recovery': 'Recovery' };
const topicById = id => TOPICS.find(t => t.id === id);
function vTopic(id, from) {
  const t = topicById(id), back = !from ? '#coach' : from === 'dict' ? '#dictionary' : from.startsWith('in-') ? `#library/${from.slice(3)}` : `#item/${from}`;
  if (!t) return `${head('Advice', '', back)}<p class="muted">This topic is no longer in the library</p>`;
  const on = state.saved.includes(t.id);
  return `${head(esc(t.t), `<button class="iconbtn save" data-act="save-topic" data-id="${t.id}" aria-pressed="${on}" aria-label="Save this topic">${icon('star')}</button>`, back)}<p class="muted lead">${esc(t.cat)} · ${LEVELS[t.level]}</p>${chunks(t.b)}
  <div class="list">${t.v?.length ? `<details><summary><span>Watch on YouTube<small>${plural(t.v.length, 'video')}</small></span>${icon('next')}</summary><div class="more">${links(t.v)}</div></details>` : ''}<details><summary><span>Read more<small>${plural(t.s.length, 'source')}</small></span>${icon('next')}</summary><div class="more">${links(t.s)}</div></details></div>`;
}
const topicRow = (t, sub, from = '') => `<a class="row" href="#topic/${t.id}${from && `/in-${from}`}"><span class="grow"><b>${esc(t.t)}</b>${sub ? `<small>${sub}</small>` : ''}</span>${icon('next')}</a>`;
const levelPick = () => `<select id="topiclevel" aria-label="Level">${[['', 'Any level'], ...Object.entries(LEVELS).slice(1)].map(([v, t]) => `<option value="${v}" ${v === ui.level ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
const fits = t => !ui.level || t.level === 'all' || t.level === ui.level;
const savedTopics = () => state.saved.map(topicById).filter(Boolean);
const topicsHTML = () => {
  if (ui.q.trim().length > 1) {
    const hits = findTopics(TOPICS.filter(fits), ui.q), words = findTerms(ui.q, true).slice(0, 3);
    return levelPick() + (words.length ? `<div class="list">${words.map(termRow).join('')}</div>` : '') + (hits.length ? `<div class="list">${hits.map(t => topicRow(t, `${t.cat}${t.level === 'all' ? '' : `, ${LEVELS[t.level].toLowerCase()}`}`)).join('')}</div>` : words.length ? '' : '<p class="muted">Nothing matches. Try another word or any level.</p>');
  }
  return `<div class="tiles cats">${[...CATEGORIES, ...(savedTopics().length ? ['Saved'] : [])].map(c => `<a class="tile" href="#library/${c === 'Saved' ? 'saved' : CATEGORIES.indexOf(c)}">${chip(CAT_ICON[c])}<span>${CAT_SHORT[c] || c}</span></a>`).join('')}</div><div class="list"><a class="row" href="#dictionary">${chip('letters')}<span class="grow"><b>Dictionary</b><small>${TERMS.length} climbing words</small></span>${icon('next')}</a></div>`;
};
// A word and its meaning. It leads to the topic that goes deeper, when there is one.
const termRow = ([t, d, topic]) => { const at = topic ? 'a' : 'div'; return `<${at} class="row wrap"${topic ? ` href="#topic/${topic}/dict"` : ''}><span class="grow"><b>${esc(t)}</b><small>${esc(d)}</small></span>${topic ? icon('next') : ''}</${at}>`; };
const termsHTML = () => {
  const l = findTerms(ui.term);
  if (ui.term.trim()) return l.length ? `<div class="list">${l.map(termRow).join('')}</div>` : '<p class="muted">Nothing matches. Try another word.</p>';
  return [...new Set(l.map(([t]) => t[0]))].map(a => `<section><h2>${a}</h2><div class="list">${l.filter(([t]) => t[0] === a).map(termRow).join('')}</div></section>`).join('');
};
const search = (id, val, label) => `<div class="search"><input type="search" id="${id}" value="${esc(val)}" placeholder="${label}" aria-label="${label}"><button type="button" class="iconbtn" data-act="q-clear" aria-label="Clear search"${val ? '' : ' hidden'}>${icon('close')}</button></div>`;
const vDictionary = () => `${head('Dictionary', '', '#coach')}${search('termq', ui.term, 'Search words')}<div id="terms" class="stack">${termsHTML()}</div>`;
// One tile of the library, opened: every topic in it.
function vLibrary(k) {
  const cat = CATEGORIES[k], all = cat ? TOPICS.filter(t => t.cat === cat) : savedTopics(), l = all.filter(fits);
  return `${head(cat || 'Saved', '', '#coach')}${all.length ? levelPick() : ''}${Object.entries(LEVELS).map(([v, name]) => [name, l.filter(t => t.level === v)]).filter(([, x]) => x.length).map(([name, x]) => `<section><h2>${name}</h2><div class="list">${x.map(t => topicRow(t, '', cat ? k : 'saved')).join('')}</div></section>`).join('') || `<div class="list"><p class="solo muted">${all.length ? 'Nothing at this level here.' : 'Nothing saved yet. Open a topic and tap the star.'}</p></div>`}`;
}
const barsHTML = l => l.map(r => `<div class="meter"><span class="py-g"${hue(r.grade)}>${r.grade}</span><span class="py-track"><i style="width:${Math.min(100, (r.have / r.need) * 100)}%"></i></span><span class="py-n">${r.have} of ${r.need}</span></div>`).join('');
// One thing from the log: a line in the list that opens for the numbers, the reason and what to do.
const insightHTML = i => `<details class="step"><summary>${chip(i.icon)}<span class="grow">${esc(i.title)}<small>${esc(i.sub)}</small></span>${icon('next')}</summary><div class="inside"><p>${esc(i.text)}</p>${i.bars ? `<div>${barsHTML(i.bars)}</div>${i.note ? `<p class="fine">${i.note}</p>` : ''}` : ''}${i.climbs ? `<div>${i.climbs.map(c => `<a class="row" href="#session/${esc(c.session)}">${tape(c.grade, 'sm')}<span class="grow"><b>${esc(c.name)}</b><small>${plural(c.tries, 'try').replace('trys', 'tries')}, last ${relative(c.date)}</small></span>${icon('next')}</a>`).join('')}</div>` : ''}
  ${i.act?.act === 'topic' ? `<a class="btn small" href="#topic/${i.act.v}">${i.act.label}</a>` : i.act ? `<button class="btn small" data-act="${i.act.act}">${i.act.label}</button>` : ''}${i.topic ? `<a class="btn small" href="#topic/${i.topic}">Read: ${esc(topicById(i.topic).t)}</a>` : ''}</div></details>`;
const TONES = [['warn', 'Do this first'], ['info', 'Work on'], ['good', 'Good to know']];
// The Coach tile names the most useful thing. Its sheet lists everything, and each line opens.
function logTile(ins) {
  const l = TONES.flatMap(([t]) => ins.filter(i => i.tone === t)), top = l[0], bar1 = top?.bars?.find(b => top.title.endsWith(b.grade));
  if (!top) return '';
  layers.set('log', ['From your log', `<div class="stack">${TONES.map(([t, name]) => [name, ins.filter(i => i.tone === t)]).filter(([, x]) => x.length).map(([name, x]) => `<section><h3>${name}</h3><div class="list">${x.map(insightHTML).join('')}</div></section>`).join('')}<p class="fine">This reads your own log and plan. The targets are coaching ideas, not tested ones.</p></div>`]);
  return `<section><div class="cardhead"><h2>From your log</h2>${l.length > 1 ? `<span class="fine">${l.length} things</span>` : ''}</div><button type="button" class="card logtile" data-act="layer" data-v="log"><span class="hrow">${chip(top.icon, 'big')}<span class="grow"><small>${TONES.find(([t]) => t === top.tone)[1]}</small><b>${esc(top.title)}</b><small>${esc(top.sub)}</small></span>${icon('next')}</span>${bar1 ? `<span class="py-track"><i style="width:${Math.min(100, (bar1.have / bar1.need) * 100)}%"></i></span>` : ''}</button></section>`;
}
function vCoach() {
  const p = state.plan, bases = p ? goalsOf(p.input).map(g => [g.goal, goalBase(state.sessions, g)]).filter(([, b]) => b.length) : [], ins = insights(state, today()), forYou = rulesNow().notes, films = clipTools.allClips().length;
  return `${head('Coach')}
  ${p ? '' : '<a class="note" href="#start/1"><span>Set a goal to get coaching for every session</span><b>Set goal</b></a>'}
  <div class="cols"><div>${logTile(ins)}</div>
  <div><section><h2>Advice library</h2>${search('topicq', ui.q, 'Search topics and words')}<div id="topics">${topicsHTML()}</div></section></div>
  <div class="span"><details class="weekfold toolbox" data-fold="tools"${ui.folds.has('tools') ? ' open' : ''}><summary>${chip('tools')}<span class="grow"><b>Toolbox</b><small>Videos, warm-up, AI and more</small></span>${icon('next')}</summary>${tiles([
    tileLink('#videos', 'camera', 'Videos', films ? plural(films, 'clip') : 'Review, compare'),
    tileLink('#warmup', 'flame', 'Warm&#8209;up', state.warmup?.steps.length ? plural(state.warmup.steps.length, 'exercise') : `${EXERCISES.length} exercises`),
    ...bases.map(([goal, base], k) => layer(`base${k}`, 'bars', `Base for ${goal}`, 'Your sends', `<div class="stack">${barsHTML(base)}<p class="fine">Many coaches like a wide base below a goal. These counts are rough targets, not tested ones.</p></div>`)),
    forYou.length && layer('foryou', 'user', 'For you', plural(forYou.length, 'note'), `<div class="list">${forYou.map(n => `<details><summary><span>${esc(n.title)}</span>${icon('next')}</summary><p>${esc(n.text)}</p>${n.s?.length ? `<div class="more">${links(n.s)}</div>` : ''}</details>`).join('')}</div>`),
    tileAct('ask', '', 'coach', 'Ask an AI', 'With your data'),
    layer('studies', 'book', 'Studies', 'Behind the plan', `<div class="stack"><div class="list"><div class="more pads">${links(SOURCES)}</div></div><p class="fine">Set counts and grade ranges are starting points, not medical advice.</p></div>`)])}</details></div></div>`;
}

/* ---------- Timer ---------- */
const CFG = [['work', 'Hang or climb', 's'], ['rest', 'Rest between reps', 's'], ['reps', 'Reps', ''], ['sets', 'Sets', ''], ['between', 'Rest between sets', 's']];
const clock = s => { const n = Math.ceil(s); return n >= 60 ? `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}` : String(n); };
function vTimer() {
  const t = T.timer, c = t.cfg, rest = t.key === 'rest', from = trail[at - 1]?.hash || '', back = /^#(item|session)\//.test(from) ? from : '';
  if (t.segs) {
    const at = T.locate(t.segs, T.now());
    return `${head('Timer', '', back)}<div class="clock ${at?.seg.k === 'Go' ? 'go' : ''}" id="clock"><p id="ck">${at?.seg.k}</p><b id="cs">${clock(at?.left || 0)}</b><p id="cn" class="muted">${rest ? '' : `Set ${at?.seg.set} of ${c.sets}, rep ${at?.seg.rep} of ${c.reps}`}</p></div>
    <div class="btns"><button class="btn primary big" data-act="t-pause">${t.pausedAt ? 'Resume' : 'Pause'}</button><button class="btn big" data-act="t-stop">Stop</button></div>`;
  }
  return `${head('Timer', '', back)}${t.done ? '<p class="note"><span>Finished. Shake out and log how it felt.</span></p>' : ''}<div class="pick presets" role="group" aria-label="Timer">${Object.entries(T.PRESETS).map(([k, p]) => `<button type="button" data-act="preset" data-v="${k}" aria-pressed="${k === t.key}">${p.name}</button>`).join('')}</div>
  <div class="clock ready"><p>${rest ? 'Rest' : 'Whole timer'}</p><b>${clock(T.segments(c).reduce((a, x) => a + x.s, 0))}</b><p class="muted">${T.PRESETS[t.key].hint}</p></div>
  <div class="list">${CFG.filter(([k]) => !rest || k === 'rest').map(([k, l, u]) => `<div class="row"><span class="grow">${rest ? 'Rest' : l}</span><div class="stepper"><button data-act="cfg" data-k="${k}" data-v="-1" aria-label="Less">−</button><output>${u ? clock(c[k]) + (c[k] < 60 ? u : '') : c[k]}</output><button data-act="cfg" data-k="${k}" data-v="1" aria-label="More">+</button></div></div>`).join('')}</div>
  <button class="btn primary big" data-act="t-start">Start</button><p class="fine center">Beeps follow your phone's silent switch. The screen stays awake while it runs.</p>`;
}
const onTick = at => {
  if (!at) { if (route()[0] === 'timer') render(); else { drawRest(); toast(T.timer.key === 'rest' ? 'Rest is over' : 'Timer finished'); } return; }
  if ($('#restleft')) $('#restleft').textContent = restText(at);
  if (!$('#clock')) return;
  $('#clock').classList.toggle('go', at.seg.k === 'Go');
  $('#ck').textContent = at.seg.k; $('#cs').textContent = clock(at.left);
  if (T.timer.key !== 'rest') $('#cn').textContent = `Set ${at.seg.set} of ${T.timer.cfg.sets}, rep ${at.seg.rep} of ${T.timer.cfg.reps}`;
};

/* ---------- Settings ---------- */
const THEMES = [['dark', 'Dark'], ['light', 'Light'], ['auto', 'Match phone']];
function vSettings() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone, age = ageFrom(state.profile?.birth, today()), p = state.plan?.input, l = clips(), unsure = toReview().length;
  const row = (title, sub, at, end = icon('next')) => `<${at.startsWith('href') ? 'a' : 'button'} class="row" ${at}><span class="grow"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${end}</${at.startsWith('href') ? 'a' : 'button'}>`;
  return `${head('Settings', '', '#stats')}${updateNote()}
  ${loadedClean ? '' : '<p class="note warn"><span>Saved data could not be read, so a copy was set aside on this device. Restore a safety copy or a backup to continue where you were.</span></p>'}
  <div class="list"><a class="row" href="#profile">${avatar()}<span class="grow"><b>${esc(state.profile?.name || 'Your profile')}</b><small>${age !== null ? `Age ${age}` : 'Optional details'}</small></span>${icon('next')}</a></div>
  <section><h2>Training</h2><div class="list">${row(p ? 'Edit plan' : 'Build a plan', p ? `${esc(goalText(p))}, ${plural(p.days.length, 'day')} a week at ${p.times ? 'different times' : clockTime(p.time)}` : 'Pick a grade and a date', `href="#${p ? 'setup' : 'start/1'}"`)}${row('Warm-up', state.warmup?.steps.length ? plural(state.warmup.steps.length, 'exercise') : 'Build your own routine', 'href="#warmup"')}</div></section>
  <section><h2>Appearance</h2><div class="list form">${cell('Theme', `<select id="theme">${THEMES.map(([v, t]) => `<option value="${v}" ${v === cruxLook.theme ? 'selected' : ''}>${t}</option>`).join('')}</select>`)}${toggle('Colored grades', 'data-act="grades"', cruxLook.grades === 'color')}${row('Dashboard photo', '', 'data-act="cover"', `<span class="muted">${state.cover ? 'Your photo' : 'Rock'}</span>${icon('next')}`)}</div><div class="swatches">${['V0', 'V4', 'V8', 'V12', 'V16'].map(g => tape(g, 'sm')).join('')}</div></section>
  <section><h2>Your data</h2><div class="list">${row('Back up', state.lastBackup ? `Last backup ${relative(state.lastBackup)}` : 'No backup yet', 'data-act="backup"')}<label class="row sw"><span class="grow"><b>Back up after each session</b><small>You pick where it goes</small></span><input type="checkbox" switch data-act="auto-backup"${state.autoBackup ? ' checked' : ''}></label>${row('Safety copies', 'Made for you every day', 'data-act="copies"')}<label class="row"><span class="grow"><b>Restore a backup</b></span>${icon('next')}<input type="file" accept=".json,application/json" data-file="restore" class="vh"></label>${row('Export climbs as CSV', '', 'data-act="csv"')}<label class="row"><span class="grow"><b>Import from Mountain Project</b></span>${icon('next')}<input type="file" accept=".csv,text/csv" data-file="ticks" class="vh"></label>${lastBatch() ? row('Undo last import', '', 'data-act="unimport"') : ''}${unsure ? row('To review', plural(unsure, 'climb'), 'href="#review/settings"') : ''}${l.length ? row('Videos', `${plural(l.length, 'video')}, ${mb(clipSize())}`, 'data-act="clips"') : ''}</div>
  ${tiles([layer('where', 'info', 'Where it is kept', 'Only on this phone', chunks(['Everything is stored on this phone only.', 'A backup is a file with your log, plan, photos and beta cards. Save it to iCloud Drive or send it to yourself, so it survives a lost phone.', 'Your phone always asks where to save a backup. A web app is not allowed to do that silently.', 'Safety copies are made every day you open the app. They stay on this phone and undo mistakes, not a lost phone.', 'Videos are not in backups. To keep a copy, open one and tap Save or share.', 'Backups made with Crux still work here.'])), layer('howto', 'share', 'How to import', 'Mountain Project', chunks(['Open your ticks on Mountain Project.', 'Choose View all, then Export CSV.', 'Come back here and tap Import from Mountain Project.']))])}
  ${foot(`${plural(state.sessions.length, 'session')} logged.${l.length ? ' Videos are not in backups.' : ''}`)}</section>
  ${standalone ? '' : `<section class="card"><h2>Put it on your Home Screen</h2><ol><li>Open this page in Safari</li><li>Tap Share, then Add to Home Screen</li><li>Open ${APP} from the new icon and log there</li></ol><p class="fine">The Home Screen app keeps its own data, separate from Safari. Install first, then start logging.</p></section>`}
  <div class="list">${row('Find your way', 'What each tab is for', 'href="#guide"')}</div>
  <div class="list">${state.sessions.some(s => s.demo) || !state.sessions.length || VERSION.endsWith('-test') ? row('Sample climbers', 'See how the plan changes', 'data-act="samples"') : ''}${state.sessions.some(s => s.demo) ? '<button class="row" data-act="undemo">Remove sample data</button>' : ''}<button class="row bad" data-act="wipe">Delete everything</button></div>
  <div class="about"><b class="brand">${APP}</b><p>${SLOGAN}</p><p class="fine">Version ${VERSION}</p></div>`;
}

/* ---------- Mountain Project import ---------- */
let importing = null;
// The batch of the latest imported session, which is what the lasting undo removes.
const lastBatch = () => [...state.sessions].reverse().find(s => s.batch)?.batch;
// Takes one import back out and returns a way to put it all back. Photos are swept at the next launch, as for any deleted session.
function removeBatch(batch) {
  const gone = state.sessions.filter(s => s.batch === batch), ids = new Set(gone.map(s => s.id)), was = state.activeId;
  const items = (state.plan?.items || []).filter(i => ids.has(i.sessionId)).map(i => [i, { ...i }]);
  state.sessions = state.sessions.filter(s => !ids.has(s.id));
  if (ids.has(was)) state.activeId = null;
  for (const [i] of items) Object.assign(i, { status: 'planned', sessionId: null, rpe: null });
  ui.type = null;
  return () => { state.sessions.push(...gone); state.activeId = was; for (const [i, old] of items) Object.assign(i, old); ui.type = null; };
}
function importSheet(r) {
  const line = (label, n, sub = '') => `<div class="row"><span class="grow">${label}${sub ? `<small>${sub}</small>` : ''}</span><span>${n}</span></div>`;
  openSheet('Import from Mountain Project', `<div class="stack"><div class="list">${line('Climbs in the file', r.found)}${line('New climbs', r.added, r.added ? `In ${plural(r.sessions.length, 'past session')}` : '')}${line('Already in ${APP}', r.duplicates)}${line('To review', r.review)}</div>
  ${r.added ? `<button class="btn primary" data-act="import-yes">Import ${plural(r.added, 'climb')}</button>` : `<p>${r.duplicates ? `Everything in this file is already in ${APP}` : 'There are no climbs to import in this file'}</p>`}
  <button class="btn" data-act="close">${r.added ? 'Cancel' : 'Close'}</button>
  ${r.skipped.length ? `<section><h2>${plural(r.skipped.length, 'row')} skipped</h2><div class="list">${r.skipped.map(x => `<div class="row wrap"><span class="grow"><b>Line ${x.line}${x.route ? `: ${esc(x.route)}` : ''}</b><small>${esc(x.why)}</small></span></div>`).join('')}</div></section>` : ''}</div>`);
}

/* ---------- Actions ---------- */
const withItem = (el, fn) => { const i = state.plan?.items.find(x => x.id === el.dataset.id); if (i) fn(i); };
const sortPlan = () => state.plan.items.sort((a, b) => a.date.localeCompare(b.date));
const effort = `<fieldset><legend>How hard was it?</legend><div class="rpe">${Array.from({ length: 10 }, (_, i) => `<label><input type="radio" name="rpe" value="${i + 1}" class="vh"><span>${i + 1}</span></label>`).join('')}</div><small>1 is a stroll, 10 is nothing left</small></fieldset>`;
function startSession(s) {
  const n = { id: uid(), climbs: [], notes: '', rpe: null, planItemId: null, startedAt: s.date === today() ? Date.now() : null, endedAt: null, ...s };
  state.sessions.push(n); state.activeId = n.id; ui.draft = newDraft(); ui.start = null; ui.type = n.type;
  if (!save()) toast('Storage is full or blocked');
  go('log');
}
let beforeMiss = null;
function markMissed(ids) {
  const { plan, changes } = missSessions(state.plan, ids, today());
  beforeMiss = state.plan; state.plan = plan;
  commit();
  openSheet('Plan updated', `<div class="stack"><ul>${changes.map(c => `<li>${esc(c)}</li>`).join('')}</ul><p class="fine">If this plan is in your calendar, add it again to pick up the changes.</p><button class="btn primary" data-act="close">Got it</button><button class="btn" data-act="undo-miss">Undo</button></div>`);
}
const makePlan = () => {
  const n = ui.setup;
  if (n.days.length > 6) return toast('Leave at least one full rest day');
  if (n.injuries.includes('custom') && !n.customInjury.omit.length) return toast('Turn on what your injury makes painful, or remove it');
  const { hurt, vary, times, ...rest } = n, own = vary ? n.days.map(d => [d, times?.[d]]).filter(([, t]) => t && t !== n.time) : [];
  const inp = planFor(joinDates({ ...rest, ...(own.length && { times: Object.fromEntries(own) }) }), state.plan?.demo);
  if (inp.load.youth && n.days.length > 5) return toast('Under 18, keep at least two days a week free. Choose five days or fewer.');
  const first = !state.plan;
  try { state.plan = state.plan ? refit(state.plan, inp, today()) : generatePlan(inp, uid()); } catch (e) { return toast(e.message); }
  noSetup(); ui.type = null; dropDraft(); ui.folds.clear(); save(); go(first ? 'ready' : 'plan', true); if (!first) toast('Plan updated');
};
// Swaps in a sample climber. Sessions with your own clips or pictures stay, and your own plan waits in ownPlan.
function useSample(id) {
  const next = sample(id, today(), newInput(), i => planFor(i, true)), mine = s => !s.demo || s.id === state.activeId || s.climbs.some(c => c.videos.length || c.photos.length || c.beta);
  if (state.plan && !state.plan.demo) state.ownPlan = state.plan;
  state.sessions = [...state.sessions.filter(mine), ...next.sessions]; state.plan = next.plan;
  ui.type = null; noSetup(); ui.folds.clear(); commit();
}
const A = {
  close: closeSheet,
  type: el => { ui.type = el.dataset.v; render(); },
  'q-clear': () => { const q = $('.search input'); q.value = ''; q.dispatchEvent(new Event('input', { bubbles: true })); q.focus(); },
  layer: el => { const [title, html] = layers.get(el.dataset.v) || []; if (title) openSheet(title, html); },
  'save-topic': el => { const id = el.dataset.id, on = !state.saved.includes(id); state.saved = on ? [...state.saved, id] : state.saved.filter(x => x !== id); commit(); toast(on ? 'Saved. Find it under Saved in the library.' : 'Removed from saved'); },
  ask: () => openSheet('Ask an AI coach', `<div class="stack">${chunks(['This copies your goal, plan, age, injuries and last eight sessions with your question. Paste it into Claude or any assistant.', 'Nothing is sent from this app.'])}${field('Your question', `<textarea id="question" rows="3" placeholder="What should I change this month?">${esc(ui.question)}</textarea>`)}<button class="btn primary" data-act="copy-ai">Copy question with my data</button></div>`),
  begin: el => {
    if (el.dataset.v === 'plan') return go(state.plan ? 'setup' : 'start/1');
    if (el.dataset.v === 'log') return go('log');
    if (!state.sessions.length) useSample('boulder');
    go('guide');
  },
  answer: el => {
    const n = ui.setup, { k, v } = el.dataset, first = n[k] === null || n[k] === undefined;
    if (k === 'type') { if (n.type !== v) { Object.assign(n, { type: v, goal: null, current: null }); delete n.goal2; delete n.current2; delete n.rope; if (v === 'hybrid') n.rope = 'sport'; } }
    else if (k === 'months') n.target = addMonths(n.start, +v);
    else if (k === 'hurt') { n.hurt = +v; if (!n.hurt) Object.assign(n, { injuries: [], customInjury: { name: '', omit: [] }, cleared: false }); }
    else n[k] = ['years', 'minutes'].includes(k) ? +v : v;
    // A new best moves the goal to the next step up, unless a harder goal is already picked.
    if (k === 'current' || k === 'current2') { const g = k === 'current' ? 'goal' : 'goal2', t = k === 'current2' || isRope(n.type) ? 'sport' : 'boulder', l = gradesFor(t), i = l.indexOf(v), was = l.indexOf(n[g]); if (first || was <= i || was > i + 7) n[g] = l[Math.min(l.length - 1, i + 1)]; }
    render();
  },
  range: el => { ui.range = el.dataset.v; render(); },
  samples: () => openSheet('Sample climbers', `<div class="stack"><p class="muted">Pick one to see its plan, log and Coach.</p><div class="list">${SAMPLES.map(x => `<button type="button" class="row" data-act="sample" data-v="${x.id}">${chip(x.icon)}<span class="grow"><b>${x.name}</b><small>${x.sub}</small></span>${icon(state.plan?.id === `demo-${x.id}` ? 'check' : 'next')}</button>`).join('')}</div><p class="fine">Your own sessions stay. Your own plan comes back when you remove the sample data.</p></div>`),
  sample: el => { const { sessions, plan, ownPlan } = state, x = SAMPLES.find(y => y.id === el.dataset.v); closeSheet(); useSample(x.id); toast(`Showing: ${x.name}`, () => { Object.assign(state, { sessions, plan, ownPlan }); ui.type = null; commit(); }); },
  undemo: () => { state.sessions = state.sessions.filter(s => !s.demo); if (!state.plan || state.plan.demo) state.plan = state.ownPlan || null; state.ownPlan = null; if (!sessionById(state.activeId)) state.activeId = null; ui.type = null; noSetup(); commit(); toast('Sample data removed'); },
  csv: async () => { if (!state.sessions.length) return toast('Nothing to export yet'); if (await deliver(`edge-climbs-${today()}.csv`, 'text/csv', toCSV(state.sessions))) toast('CSV exported'); },
  grade: el => {
    const { g, type } = el.dataset, cs = climbsOf(state.sessions, type).filter(c => c.grade === g).sort((a, b) => b.date.localeCompare(a.date));
    openSheet(g, `<p class="muted">${plural(cs.filter(isSend).length, 'send')}, ${plural(cs.filter(c => !isSend(c)).length, 'open project')} across all time</p><div class="list">${cs.slice(0, 40).map(c => `<a class="row" href="#session/${c.sid}" data-act="close"><span class="grow"><b><i class="dot ${c.status}"></i>${STATUS[c.status].label}${c.attempts > 1 ? `<em>${c.attempts} tries</em>` : ''}</b><small>${relative(c.date)}${c.location ? ` at ${esc(c.location)}` : ''}${c.name ? `, ${esc(c.name)}` : ''}</small></span></a>`).join('')}</div>`);
  },
  photo: async el => { const u = await photos.photoURL(el.dataset.id).catch(() => null); if (!u) return toast('This photo is missing'); const box = Object.assign(document.createElement('dialog'), { className: 'viewer' }); box.innerHTML = `<img src="${u}" alt="Route photo"><button class="iconbtn" aria-label="Close">${icon('close')}</button>`; box.onclick = () => box.close(); box.onclose = () => box.remove(); document.body.append(box); box.showModal(); },

  video: async el => {
    if (clipTools.findClip(el.dataset.id)) { const f = el.closest('form[data-form=climb]'); if (f && readClimb(f)) save(); closeSheet(); return go(`clip/${el.dataset.id}`); }
    const blob = await photos.getVideo(el.dataset.id).catch(() => null);
    if (!blob) return toast('This clip is not on this phone. Only the still was kept.');
    const u = URL.createObjectURL(blob), box = Object.assign(document.createElement('dialog'), { className: 'viewer' });
    const file = new File([blob], `edge-climb.${blob.type === 'video/mp4' ? 'mp4' : 'mov'}`, { type: blob.type || 'video/quicktime' }), can = navigator.canShare?.({ files: [file] });
    box.innerHTML = `<video src="${u}" controls playsinline autoplay></video><button class="iconbtn" data-x aria-label="Close">${icon('close')}</button>${can ? `<button class="iconbtn share" aria-label="Save or share">${icon('share')}</button>` : ''}`;
    $('[data-x]', box).onclick = () => box.close();
    if (can) $('.share', box).onclick = () => navigator.share({ files: [file] }).catch(() => {});
    box.onclose = () => { const v = $('video', box); v.pause(); v.removeAttribute('src'); v.load(); URL.revokeObjectURL(u); box.remove(); };
    document.body.append(box); box.showModal();
  },
  beta: el => { const f = el.closest('form[data-form=climb]'); if (f && readClimb(f)) save(); closeSheet(); go(`beta/${el.dataset.id}`); },
  clips: () => {
    const all = clips();
    if (!all.length) return closeSheet();
    openSheet('Videos on this phone', `<div class="stack"><p class="muted">${plural(all.length, 'video')}, ${mb(clipSize())}. Deleting one keeps the climb and a still.</p><div class="list">${all.sort((a, b) => b.v.size - a.v.size).map(({ s, c, v }) => `<div class="row">${clip(v)}<span class="grow"><b>${esc(c.grade)}${c.name ? ` ${esc(c.name)}` : ''}</b><small>${mb(v.size)}, ${relative(s.date)}</small></span><button type="button" class="btn small" data-act="clip-del" data-id="${esc(v.id)}" aria-label="Delete video of ${esc(c.grade)}, ${relative(s.date)}">Delete</button></div>`).join('')}</div>${all.length > 1 ? '<button class="btn danger" data-act="clip-del">Delete all videos</button>' : ''}</div>`);
  },
  'clip-del': el => { const one = el.dataset.id; openSheet(one ? 'Delete this video?' : 'Delete all videos?', `<div class="stack"><p>${one ? 'It is' : 'They are'} removed from ${APP} for good. The climb and a still stay. If ${one ? 'it is' : 'any are'} not in your Photos app, open the video and save it there first.</p><button class="btn danger" data-act="clip-del-yes"${one ? ` data-id="${esc(one)}"` : ''}>Delete</button><button class="btn" data-act="clips">Keep</button></div>`); },
  'clip-del-yes': async el => {
    const gone = clips().filter(x => !el.dataset.id || x.v.id === el.dataset.id);
    try { for (const { v } of gone) await photos.dropVideo(v.id); } catch { return toast('The video could not be deleted'); }
    for (const { c, v } of gone) { c.videos = c.videos.filter(x => x !== v); if (v.still) c.photos.push(v.still); }
    commit(); A.clips(); toast(gone.length > 1 ? 'Videos deleted' : 'Video deleted');
  },

  wheel: el => {
    const box = el.closest('.pitches'), wheel = $('.wheel', box);
    wheel.hidden = !wheel.hidden; el.setAttribute('aria-expanded', !wheel.hidden);
    if (box.dataset.for === 'draft') ui.draft.wheel = !wheel.hidden;
    placeWheels(box);
  },
  spin: el => el.parentElement.scrollTo({ top: (el.dataset.v - 1) * ROW, behavior: calm() ? 'instant' : 'smooth' }),
  'start-type': el => { ui.start.type = el.dataset.v; render(); },
  loc: el => { ui.start.location = el.dataset.v; render(); },
  pick: el => { state.lastGrade[el.dataset.type] = el.dataset.v; $$('.strip button').forEach(b => b.setAttribute('aria-pressed', b === el)); centre(true); save(); },
  'add-more': el => { ui.adding = el.dataset.id; render(true); },
  tries: el => { ui.draft.attempts = Math.min(99, Math.max(1, ui.draft.attempts + +el.dataset.v)); $('.tries output').textContent = ui.draft.attempts; },
  'draft-notes': () => { ui.draft.open = !ui.draft.open; render(); if (ui.draft.open) $('[data-draft=name]').focus(); },
  'draft-unphoto': el => { ui.draft.photos = ui.draft.photos.filter(p => p !== el.dataset.id); render(); },
  'draft-unvideo': el => { ui.draft.videos = ui.draft.videos.filter(v => v.id !== el.dataset.id); render(); },
  add: el => {
    const s = sessionById(el.dataset.id), d = ui.draft, status = el.dataset.v, grade = $('.strip [aria-pressed=true]').dataset.v;
    const c = { id: uid(), grade, status, attempts: triesFor(status, d.attempts), ...(isRope(s.type) && { pitches: d.pitches }), name: d.name.trim(), notes: d.notes.trim(), stars: d.stars, orig: '', url: '', tag: '', src: '', photos: d.photos, videos: d.videos, at: Date.now() };
    const best = hardest(state.sessions.filter(x => !x.demo), s.type);
    s.climbs.push(c); ui.draft = newDraft(); commit();
    const record = isSend(c) && best && gradeIndex(s.type, grade) > gradeIndex(s.type, best.grade);
    toast(record ? `${grade} is your hardest send yet` : `${grade} ${STATUS[status].label.toLowerCase()} logged${c.attempts === d.attempts ? '' : ` as ${c.attempts === 1 ? '1 try. Use Redpoint if it took more' : `${c.attempts} tries`}`}`, () => { s.climbs = s.climbs.filter(x => x !== c); ui.draft = { ...d }; commit(); });
  },
  'edit-climb': el => climbSheet(el.dataset.sid, el.dataset.id),
  star: el => {
    const box = el.closest('.stars'), input = $('input', box);
    input.value = input.value === el.dataset.v ? '' : el.dataset.v;
    $$('button', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === input.value));
    if (box.dataset.for === 'draft') ui.draft.stars = +input.value || null;
  },
  unphoto: el => { const f = el.closest('form'), c = readClimb(f); c.photos = c.photos.filter(p => p !== el.dataset.id); commit(); climbSheet(el.dataset.sid, el.dataset.cid); },
  unvideo: el => { const c = readClimb(el.closest('form')); c.videos = c.videos.filter(v => v.id !== el.dataset.id); commit(); climbSheet(el.dataset.sid, el.dataset.cid); },
  'del-climb': el => { const s = sessionById(el.dataset.sid), old = s.climbs; s.climbs = old.filter(c => c.id !== el.dataset.id); closeSheet(); commit(); toast('Climb deleted', () => { s.climbs = old; commit(); }); },
  finish: () => openSheet('Finish session', `<form class="stack" data-form="finish">${effort}${field('Session notes', `<textarea name="notes" rows="3" maxlength="4000" placeholder="How it felt, what to work on next">${esc(sessionById(state.activeId).notes)}</textarea>`)}<button class="btn primary">Save session</button></form>`),
  'edit-session': el => {
    const s = sessionById(el.dataset.id);
    openSheet('Edit session', `<form class="stack" data-form="session" data-id="${s.id}"><div class="list form">${cell('Date', `<input type="date" name="date" value="${s.date}" max="${today()}" required>`)}${cell('Location', `<input name="location" maxlength="120" value="${esc(s.location)}" placeholder="Gym or crag">`)}${s.climbs.length && !isRope(s.type) ? '' : cell('Discipline', select('type', Object.entries(TYPES).filter(([k]) => !s.climbs.length || isRope(k)), s.type))}</div>${field('Notes', `<textarea name="notes" rows="3" maxlength="4000">${esc(s.notes)}</textarea>`)}<button class="btn primary">Save</button><button type="button" class="btn danger" data-act="del-session" data-id="${s.id}">Delete session</button></form>`);
  },
  'del-session': el => {
    const s = sessionById(el.dataset.id), was = state.activeId, item = state.plan?.items.find(i => i.sessionId === s.id), old = item && { ...item };
    state.sessions = state.sessions.filter(x => x !== s); if (was === s.id) state.activeId = null;
    if (item) Object.assign(item, { status: 'planned', sessionId: null, rpe: null });
    closeSheet(); save(); go(was === s.id ? 'log' : 'history', true);
    toast('Session deleted', () => { state.sessions.push(s); state.activeId = was; if (item) Object.assign(item, old); commit(); });
  },

  'inj-del': el => { const n = ui.setup; n.injuries = n.injuries.filter(x => x !== el.dataset.v); if (!mustSeeFirst(n).length) n.cleared = false; render(); },
  units: el => { ui.prof.units = el.dataset.v; render(); },
  'prof-unphoto': () => { ui.prof.photo = null; render(); },
  'warm-toggle': () => editWarm(w => { w.on = !w.on; }),
  'w-add': el => { if (state.warmup?.steps.length >= 30) return toast('Thirty exercises is the limit'); editWarm(w => w.steps.push({ id: uid(), ex: el.dataset.v, min: exercise(el.dataset.v).min })); toast('Added'); },
  'w-min': el => editWarm(w => { const x = w.steps[el.dataset.k]; x.min = Math.min(30, Math.max(1, x.min + +el.dataset.v)); }),
  'w-move': el => editWarm(w => { const k = +el.dataset.k, [x] = w.steps.splice(k, 1); w.steps.splice(k + +el.dataset.v, 0, x); }),
  'w-del': el => { const old = structuredClone(state.warmup); editWarm(w => w.steps.splice(+el.dataset.k, 1)); toast('Removed', () => { state.warmup = old; commit(); }); },
  'w-clear': () => { const old = state.warmup; state.warmup = null; commit(); toast('Your warm-up was removed', () => { state.warmup = old; commit(); }); },
  'w-copy': () => { const l = state.plan?.input.load, w = buildWarmup('limit', { minutes: state.plan?.input.minutes || 90, omit: l?.omit || [], hangboard: state.plan?.input.hangboard ?? false, sport: isRope(state.plan?.input.type), easy: 'very easy grades', youth: !!l?.youth }); editWarm(m => { m.steps = w.steps.filter(x => exercise(x.id)).map(x => ({ id: uid(), ex: x.id, min: x.min })); }); },
  'w-own': () => openSheet('Your own exercise', `<form class="stack" data-form="warmstep"><div class="list form">${cell('Name', '<input name="name" maxlength="80" required placeholder="Required">')}${cell('Minutes', '<input type="number" inputmode="numeric" name="min" min="1" max="30" value="2" required>')}</div>${field('How to do it', '<textarea name="how" rows="3" maxlength="600"></textarea>', `${APP} cannot check your own exercises against an injury, so leave out anything that hurts`)}<button class="btn primary">Add</button></form>`),
  'clip-type': el => { ui.newClip.type = el.dataset.v; clipSheet(); },
  'clip-to': el => { const c = state.sessions.flatMap(s => s.climbs).find(x => x.id === el.dataset.id); if (c && ui.newClip) placeClip(c); },
  'setup-type': el => {
    const n = ui.setup, t = el.dataset.v, was = n.type; if (was === t) return;
    // Sport and Trad share their grades and dates, so only the name changes.
    if (isRope(n.type) && isRope(t)) { n.type = t; return render(); }
    const key = k => (isRope(k) ? 'sport' : 'boulder');
    for (const g of goalsOf(n)) ui.pairs[key(g.type)] = [g.goal, g.current];
    const pair = k => ui.pairs[key(k)] || (isRope(k) ? ['5.12a', bestOf(logTypesOf({ ...n, type: t }, k)) || '5.10d'] : ['V10', bestOf(['boulder']) || 'V6']);
    const [goal, current] = pair(t === 'hybrid' ? 'boulder' : t);
    Object.assign(n, { type: t, goal, current }); delete n.goal2; delete n.current2;
    if (isRope(t) && n.target2) n.target = n.target2; // keep the date that goes with the goal
    delete n.target2; delete n.early;
    if (t === 'hybrid') { n.rope ??= was === 'trad' ? 'trad' : 'sport'; [n.goal2, n.current2] = pair('sport'); n.target2 = n.target; }
    render();
  },
  day: el => { const d = +el.dataset.v, n = ui.setup; n.days = n.days.includes(d) ? n.days.filter(x => x !== d) : [...n.days, d]; el.setAttribute('aria-pressed', n.days.includes(d)); if ($('#daytimes')) $('#daytimes').innerHTML = dayTimes(n); keepDraft(); markDirty(); },
  'edit-plan': () => { closeSheet(); if (!dirty()) noSetup(); go('setup'); },
  'setup-save': () => { closeSheet(); makePlan(); if (ui.setup) go('setup'); },
  'setup-drop': () => { closeSheet(); noSetup(); toast('Changes discarded'); },
  'plan-menu': () => openSheet('Edit plan', `<div class="stack"><div class="list">${[['edit-plan', 'Goal, days and injuries'], ['shift', 'Shift upcoming sessions'], ['add-item', 'Add a session'], ['ics-menu', 'Add to calendar']].map(([a, t]) => `<button class="row" data-act="${a}"><span class="grow">${t}</span>${icon('next')}</button>`).join('')}</div><button class="btn danger" data-act="del-plan">Delete plan</button></div>`),
  shift: () => openSheet('Shift upcoming sessions', `<form class="stack" data-form="shift"><p class="muted">For illness, travel or a week that got away. Everything still planned from this date moves together.</p><div class="list form">${cell('From', `<input type="date" name="from" value="${today()}" required>`)}${cell('Move by', select('by', [[1, '1 day later'], [2, '2 days later'], [3, '3 days later'], [7, '1 week later'], [14, '2 weeks later'], [-1, '1 day earlier'], ['custom', 'Custom']], 7))}</div><div class="list form" id="shiftby" hidden>${cell('Number of days', '<input type="number" inputmode="numeric" name="days" min="1" max="365" value="10">')}${cell('Direction', select('way', [[1, 'Later'], [-1, 'Earlier']], 1))}</div><button class="btn primary">Shift</button></form>`),
  'add-item': () => itemSheet(null),
  'edit-item': el => withItem(el, itemSheet),
  'del-item': el => withItem(el, i => { state.plan.items = state.plan.items.filter(x => x !== i); closeSheet(); save(); go('plan', true); toast('Session removed', () => { state.plan.items.push(i); sortPlan(); commit(); }); }),
  'del-plan': () => { const p = state.plan; state.plan = null; noSetup(); closeSheet(); commit(); toast('Plan deleted', () => { state.plan = p; commit(); }); },
  'miss-item': el => markMissed([el.dataset.id]),
  'miss-all': () => markMissed(unanswered().map(i => i.id)),
  'undo-miss': () => { if (beforeMiss) state.plan = beforeMiss; beforeMiss = null; closeSheet(); commit(); toast('Put back as it was'); },
  // No redraw here: it would cut off the switch's own animation.
  grades: el => { cruxLook.grades = el.checked ? 'color' : 'plain'; },
  cover: () => {
    const c = state.cover;
    openSheet('Dashboard photo', `<div class="stack"><div class="cover preview${c ? ' own' : ''}">${coverPhoto()}<b>Dashboard</b></div>
    ${c ? field('Position', `<input type="range" id="coverpos" min="0" max="100" value="${c.pos}">`) : ''}
    <label class="btn primary">${c ? 'Choose another photo' : 'Choose a photo'}<input type="file" accept="image/*" data-file="cover" class="vh"></label>${c ? '<button class="btn" data-act="cover-off">Use the rock again</button>' : ''}</div>`);
  },
  'cover-off': () => { const old = state.cover; state.cover = null; closeSheet(); commit(); toast('Photo removed', () => { state.cover = old; commit(); }); },
  update: () => { ui.reload = true; if (ui.update?.waiting) ui.update.waiting.postMessage('update'); else location.reload(); },
  'done-item': el => withItem(el, i => openSheet('Mark done', `<form class="stack" data-form="done" data-id="${i.id}">${effort}<button class="btn primary">Save</button></form>`)),
  'reset-item': el => withItem(el, i => { Object.assign(i, { status: 'planned', rpe: null, sessionId: null }); commit(); }),
  'start-item': el => withItem(el, i => { if (state.activeId) { toast('Finish the session you are logging first'); return go('log'); } startSession({ date: today(), type: logTypeOf(i, state.plan.input), location: recents()[0] || '', planItemId: i.id }); }),
  'ics-menu': () => {
    const now = today(), up = state.plan.items.filter(i => i.status === 'planned' && i.date >= now);
    openSheet('Add to calendar', `<div class="stack"><p class="muted">Each session arrives with its exercises, advice and a reminder an hour before.</p><button class="btn primary" data-act="ics" data-v="999">All ${plural(up.length, 'upcoming session')}</button><button class="btn" data-act="ics" data-v="28">Next four weeks</button><ol class="fine"><li>In the share sheet choose Save to Files</li><li>Open the file in Files, then add the events to Calendar</li></ol><p class="fine">Exporting again after changes updates events in most calendars, but removed sessions stay until you delete them. A separate calendar just for climbing makes that easy.</p></div>`);
  },
  ics: async el => { const now = today(), end = addDays(now, +el.dataset.v), items = state.plan.items.filter(i => i.status === 'planned' && i.date >= now && i.date < end); if (!items.length) return toast('No sessions in that period'); closeSheet(); if (await deliver(`edge-${goalText(state.plan.input).replaceAll(' ', '-')}-plan.ics`, 'text/calendar', toICS(state.plan, items))) toast(`${plural(items.length, 'session')} exported`); },
  'ics-one': el => withItem(el, i => deliver(`edge-${i.date}.ics`, 'text/calendar', toICS(state.plan, [{ ...i, status: 'planned' }]))),

  'copy-ai': async () => { const t = aiPrompt(state, today(), ui.question.trim()); try { await navigator.clipboard.writeText(t); toast('Copied. Paste it into your assistant.'); } catch { openSheet('Copy this', `<textarea rows="14" readonly>${esc(t)}</textarea>`); } },

  preset: el => { T.timer.key = el.dataset.v; T.timer.cfg = { ...T.PRESETS[el.dataset.v] }; T.timer.done = false; render(); },
  cfg: el => { const { k, v } = el.dataset, c = T.timer.cfg, step = ['reps', 'sets'].includes(k) ? 1 : (c[k] + (+v < 0 ? -1 : 0)) >= 60 ? 15 : c[k] + (+v < 0 ? -1 : 0) >= 20 ? 5 : 1, min = k === 'rest' && T.timer.key !== 'rest' || k === 'between' ? 0 : 1; c[k] = Math.min(['reps', 'sets'].includes(k) ? 20 : 900, Math.max(min, c[k] + step * v)); render(); },
  'rest-len': el => { ui.rest = Math.min(900, Math.max(30, ui.rest + 30 * el.dataset.v)); drawRest(); $(`[data-act=rest-len][data-v="${el.dataset.v}"]`)?.focus({ preventScroll: true }); },
  'rest-start': () => { T.timer.key = 'rest'; T.timer.cfg = { ...T.PRESETS.rest, rest: ui.rest }; T.start(onTick); drawRest(); },
  'rest-stop': () => { T.stop(); drawRest(); },
  't-start': () => { T.start(onTick); render(); },
  't-pause': () => { T.pause(onTick); render(); },
  't-stop': () => { T.stop(); render(); },

  backup: async () => {
    toast('Preparing backup'); pendingFile = null;
    const ids = usedPhotos();
    try {
      const ok = await deliver(`edge-backup-${today()}.json`, 'application/json', JSON.stringify({ app: 'crux', ...state, lastBackup: today(), photos: await photos.exportPhotos(ids) }));
      if (ok) { state.lastBackup = today(); commit(); toast('Backup saved'); } else if (!pendingFile) toast('No backup was saved');
    } catch { toast('The photos could not be read, so no backup was made'); }
  },
  'save-pending': async () => { const f = pendingFile; closeSheet(); if (f && await deliver(f.name, f.type, f.text)) { if (f.name.includes('backup')) { state.lastBackup = today(); commit(); } toast('Saved'); } pendingFile = null; },
  'auto-backup': el => { state.autoBackup = el.checked; commit(false); toast(el.checked ? 'On. After each session, pick where to save the backup.' : 'Off'); },
  copies: async () => {
    let l = [];
    try { l = await photos.copies(); } catch { return toast('The safety copies could not be read'); }
    openSheet('Safety copies', `<div class="stack"><p class="muted">${APP} saves a copy on each day you open it and keeps the last ${photos.KEEP}. Use one if you delete or change something by mistake.</p>${l.length ? `<div class="list">${l.map(c => `<button type="button" class="row" data-act="copy" data-id="${esc(c.id)}"><span class="grow"><b>${c.id === 'before' ? 'Before your last restore' : relative(c.id)}</b><small>${plural(c.state.sessions?.length || 0, 'session')}${c.id === 'before' ? '' : `, saved at ${clockTime(new Date(c.at).toTimeString().slice(0, 5))}`}</small></span>${icon('next')}</button>`).join('')}</div>` : '<p>No copies yet. The first one is made after you log something.</p>'}<p class="note"><span>These live on this phone. If you lose it or delete the app, only a backup file saved somewhere else can help.</span></p></div>`);
  },
  copy: async el => {
    const c = (await photos.copies().catch(() => [])).find(x => x.id === el.dataset.id);
    try { askRestore(clean(c.state), null, c.id === 'before' ? 'Go back to before your last restore?' : `Go back to ${relative(c.id).toLowerCase()}?`); } catch { toast('That copy could not be read'); }
  },
  wipe: () => openSheet('Delete everything?', '<div class="stack"><p>This removes every session, photo, video, plan and safety copy from this phone. It cannot be undone, so back up first if you might want them.</p><button class="btn danger" data-act="wipe-yes">Delete everything</button><button class="btn" data-act="close">Keep my data</button></div>'),
  'wipe-yes': async () => { replaceState(clean({ sessions: [] })); await photos.dropCopies().catch(() => {}); await photos.sweep(new Set()).catch(() => {}); await photos.sweepVideos(new Set()).catch(() => {}); ui.type = null; noSetup(); dropDraft(); closeSheet(); go('stats'); toast('Everything was deleted'); },
  'import-yes': () => {
    const r = importing;
    if (!r?.added) return;
    importing = null;
    const batch = r.sessions[0].batch;
    state.sessions.push(...r.sessions);
    if (!save()) { removeBatch(batch); closeSheet(); render(); return toast('Not enough storage, so nothing was imported'); }
    ui.type = null; closeSheet(); render();
    toast(`${plural(r.added, 'climb')} imported`, () => { removeBatch(batch); commit(); });
  },
  unimport: () => {
    const batch = lastBatch(), ss = state.sessions.filter(s => s.batch === batch), climbs = ss.flatMap(s => s.climbs), own = climbs.filter(c => !c.src).length;
    const media = climbs.some(c => c.photos.length || c.videos.length);
    openSheet('Undo last import?', `<div class="stack"><p>This removes ${plural(ss.length, 'session')} and ${plural(climbs.length, 'climb')}, including any changes you made to them.</p>${own ? `<p>${plural(own, 'climb')} you logged yourself in these sessions will go too.</p>` : ''}${media ? '<p class="note warn"><span>Some of these climbs have photos or videos you added. They are removed too.</span></p>' : ''}<button class="btn danger" data-act="unimport-yes" data-id="${esc(batch)}">Remove the import</button><button class="btn" data-act="close">Keep it</button></div>`);
  },
  'unimport-yes': el => { const back = removeBatch(el.dataset.id); closeSheet(); commit(); toast('Import removed', () => { back(); commit(); }); },
  'restore-yes': async () => { const r = restoring; if (!r) return; await keepCopy('before'); try { await photos.importPhotos(r.photos); } catch { return toast('The photos in this backup could not be restored'); } const ok = replaceState(r.next); restoring = null; ui.type = null; refreshLimits(); save(); closeSheet(); go('stats'); toast(ok ? 'Backup restored' : 'Not enough storage to save this backup'); },
};
Object.assign(A, clipTools.actions);
clipTools.setup({ esc, icon, chip, tape, toast, go: r => go(r), openSheet, closeSheet, deliver, relative, plural, mb, commit, render });
let restoring = null;
function askRestore(next, pics, title) {
  // These two are about this phone, not about the log, so an older copy does not change them.
  if (pics === null) next.lastBackup = state.lastBackup;
  next.autoBackup ||= state.autoBackup;
  restoring = { next, photos: pics };
  openSheet(title, `<div class="stack"><p>It holds ${plural(next.sessions.length, 'session')}${next.plan ? ` and a ${goalText(next.plan.input)} plan` : ''}. It replaces the ${plural(state.sessions.length, 'session')} on this phone now.</p><button class="btn primary" data-act="restore-yes">Replace with ${pics === null ? 'this copy' : 'backup'}</button><button class="btn" data-act="close">Cancel</button></div>`);
}
// Safety copies: the whole log as it was, one a day. An empty or unreadable log never replaces a good copy.
async function keepCopy(id = today()) {
  if (!loadedClean || !(state.sessions.length || state.plan || state.profile)) return;
  await photos.putCopy({ id, at: Date.now(), state: structuredClone(state) }).catch(() => {});
}
async function dailyCopy() {
  try { if (!(await photos.copies()).some(c => c.id === today())) await keepCopy(); } catch { /* storage unavailable */ }
}
const clips = () => state.sessions.flatMap(s => s.climbs.flatMap(c => c.videos.map(v => ({ s, c, v }))));
const clipSize = () => clips().reduce((n, x) => n + x.v.size, 0);
const usedPhotos = (x = state) => [...x.sessions.flatMap(s => s.climbs.flatMap(c => [...c.photos, ...c.videos.map(v => v.still).filter(Boolean), ...(c.beta ? [c.beta.photo] : [])])), ...(x.profile?.photo ? [x.profile.photo] : []), ...(x.cover ? [x.cover.photo] : [])];

const F = {
  profile: () => {
    const p = ui.prof;
    if (p.birth && (p.birth > today() || ageFrom(p.birth, today()) === null || ageFrom(p.birth, today()) > 110)) return toast('Check your date of birth');
    const first = isNew();
    state.profile = { ...p, name: p.name.trim() }; ui.prof = null;
    const changed = refreshLimits(); commit(); toast(changed ? 'Saved. Your plan was updated to match.' : 'Profile saved'); if (/^#(start|setup|plan|ready)/.test(trail[at - 1]?.hash)) history.back(); else if (first) go('stats');
  },
  warmstep: d => { const name = d.get('name').trim(); if (!name) return toast('Give it a name'); closeSheet(); editWarm(w => w.steps.push({ id: uid(), name, min: Math.min(30, Math.max(1, Math.round(+d.get('min')) || 1)), how: d.get('how').trim() })); },
  start: d => { if (!isDate(d.get('date'))) return toast('Pick a date'); if (d.get('date') > today()) return toast('Sessions cannot be in the future'); startSession({ date: d.get('date'), type: ui.start.type, location: d.get('location').trim() }); },
  newclip: d => {
    if (!ui.newClip) return;
    const { type } = ui.newClip, status = d.get('status'), live = sessionById(state.activeId);
    let s = live?.type === type ? live : state.sessions.find(x => x.date === today() && x.type === type && !x.demo);
    if (!s) state.sessions.push(s = { id: uid(), date: today(), type, location: recents()[0] || '', notes: '', rpe: null, planItemId: null, startedAt: null, endedAt: Date.now(), climbs: [] });
    const c = { id: uid(), grade: d.get('grade'), status, attempts: triesFor(status, 1), ...(isRope(type) && { pitches: 1 }), name: d.get('name').trim(), notes: '', stars: null, orig: '', url: '', tag: '', src: '', photos: [], videos: [], at: Date.now() };
    s.climbs.push(c); state.lastGrade[type] = c.grade; placeClip(c);
  },
  climb: (d, f) => { const c = readClimb(f); if (c) delete c.review; closeSheet(); commit(); },
  session: (d, f) => { const s = sessionById(f.dataset.id); Object.assign(s, { date: d.get('date'), location: d.get('location').trim(), notes: d.get('notes').trim(), ...(d.get('type') && { type: d.get('type') }) }); closeSheet(); commit(); },
  finish: d => {
    const s = sessionById(state.activeId), rpe = +d.get('rpe') || null, item = state.plan?.items.find(i => i.id === s.planItemId);
    Object.assign(s, { rpe, notes: d.get('notes').trim(), endedAt: Date.now() });
    if (item) Object.assign(item, { status: 'done', sessionId: s.id, rpe, date: item.date > s.date ? s.date : item.date });
    if (item) sortPlan();
    state.activeId = null; ui.start = null; ui.finished = s.id; closeSheet(); save(); go(`session/${s.id}`); toast('Session saved'); keepCopy();
    // Sharing has to follow a tap closely, so this starts once the page has changed.
    if (state.autoBackup) setTimeout(A.backup, 50);
  },
  done: (d, f) => withItem(f, i => { Object.assign(i, { status: 'done', rpe: +d.get('rpe') || null, date: i.date > today() ? today() : i.date }); sortPlan(); closeSheet(); commit(); }),
  plan: () => makePlan(),
  answers: (d, f) => {
    const n = ui.setup, l = startSteps(n), k = Math.min(l.length, +f.dataset.step), ok = START[l[k - 1]].ok(n);
    if (ok !== true) return toast(ok);
    if (k < l.length) return go(`start/${k + 1}`);
    if (n.hurt && !n.injuries.length) return toast('Pick where it hurts, or choose No');
    if (n.type === 'hybrid') n.target2 = n.target;
    if (state.plan?.demo) state.plan = null;
    makePlan();
  },
  shift: d => {
    const from = d.get('from'), by = d.get('by') === 'custom' ? Math.round(+d.get('days')) * +d.get('way') : +d.get('by');
    if (!isDate(from)) return toast('Pick a date');
    if (Math.abs(by) > 365) return toast('Pick 365 days or fewer');
    const no = shiftProblem(state.plan, from, by, today());
    if (no) return toast(no);
    const old = structuredClone(state.plan.items); shiftPlan(state.plan, from, by); closeSheet(); commit(); const over = state.plan.items.filter(i => i.date > state.plan.input.target).length; toast(over ? `Shifted. ${plural(over, 'session')} now fall after your goal date.` : 'Shifted', () => { state.plan.items = old; commit(); }); },
  item: (d, f) => {
    const p = state.plan, v = { kind: d.get('kind'), date: d.get('date'), time: d.get('time') === timeFor(p.input, d.get('date')) ? null : d.get('time'), minutes: Math.min(300, Math.max(10, +d.get('minutes') || 60)), title: d.get('title').trim(), notes: d.get('notes').trim(), ...(d.get('disc') && { disc: d.get('disc') }) };
    const i = p.items.find(x => x.id === f.dataset.id);
    // An edited session counts as your own, so rebuilding the plan leaves it alone.
    if (i) Object.assign(i, v, { seq: i.seq + 1, custom: true });
    else {
      const w = Math.min(p.weeks - 1, Math.max(0, Math.floor(diffDays(addDays(p.input.target, -6 - 7 * (p.weeks - 1)), v.date) / 7)));
      p.items.push({ id: `${p.id}-${uid()}`, phase: p.phases.find(x => w >= x.from && w <= x.to)?.key || 'base', week: w, step: 0, p: w / Math.max(1, p.weeks - 1), deload: false, status: 'planned', seq: 0, custom: true, sessionId: null, rpe: null, ...v });
    }
    sortPlan(); closeSheet(); commit(); toast('Saved');
  },
};

async function takeFiles(input) {
  const kind = input.dataset.file, files = [...input.files];
  if (!files.length) return;
  if (kind === 'ticks') {
    let text;
    try { text = await files[0].text(); } catch { return toast('That file could not be read'); } finally { input.value = ''; }
    try { importing = importTicks(text, state.sessions, { uid, batch: uid() }); } catch (e) { return toast(e.message); }
    return importSheet(importing);
  }
  if (kind === 'restore') {
    try {
      const raw = JSON.parse(await files[0].text()), next = clean(raw);
      askRestore(next, raw.photos || [], 'Restore this backup?');
    } catch { toast(`That file is not a backup from ${APP}`); }
    input.value = '';
    return;
  }
  if (kind === 'clip') {
    toast(`Adding. Keep ${APP} open.`);
    try { ui.newClip = { v: await photos.addVideo(files[0], uid(), uid()), type: sortedSessions()[0]?.type || 'boulder' }; clipSheet(); } catch (e) { toast(e.message); }
    input.value = '';
    return;
  }
  if (kind === 'beta') {
    try { const id = uid(); await photos.putPhoto({ id, ...(await photos.shrink(files[0], 2000)) }); clipTools.useBetaPhoto(input.dataset.id, id); } catch { toast('That photo could not be added'); }
    return;
  }
  const form = input.closest('form'), ids = [], vids = [], draft = ui.draft, prof = ui.prof, video = !['profile', 'cover'].includes(kind) && files.some(photos.isVideo);
  toast(video ? `Adding. Keep ${APP} open.` : files.length > 1 ? 'Adding photos' : 'Adding photo');
  let problem = '';
  for (const f of files) {
    if (video && photos.isVideo(f)) { try { vids.push(await photos.addVideo(f, uid(), uid())); } catch (e) { problem = e.message; } continue; }
    try { const id = uid(); await photos.putPhoto({ id, ...(await photos.shrink(f, kind === 'cover' ? 2200 : 1400)) }); ids.push(id); } catch { problem = 'That photo could not be added'; }
  }
  input.value = '';
  if (!ids.length && !vids.length) return toast(problem);
  if (kind === 'cover') { state.cover = { photo: ids[0], pos: 50 }; commit(); if (sheet.open) A.cover(); return; }
  if (kind === 'profile') { if (prof && prof === ui.prof) { prof.photo = ids[0]; render(); toast('Photo added. Save to keep it.'); } return; }
  if (kind === 'draft') { draft.photos.push(...ids); draft.videos.push(...vids); if (draft === ui.draft) render(); else commit(); } else { // else commit: the climb was logged meanwhile and shares these lists
    const c = readClimb(form); if (!c) return; c.photos.push(...ids); c.videos.push(...vids); commit(); if (sheet.open && form.isConnected) climbSheet(form.dataset.sid, form.dataset.id); }
  toast(problem || [vids.length && `${plural(vids.length, 'video')} (${mb(vids.reduce((n, v) => n + v.size, 0))})`, ids.length && plural(ids.length, 'photo')].filter(Boolean).join(' and ') + ' added');
}

/* ---------- Events and routing ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el && A[el.dataset.act]) A[el.dataset.act](el, e);
});
// Scroll does not bubble, so it is caught on the way down.
document.addEventListener('scroll', e => {
  const r = e.target;
  if (!r.classList?.contains('reel') || !r.clientHeight) return;
  const v = clampPitches(r.scrollTop / ROW + 1);
  if (v !== +r.getAttribute('aria-valuenow')) showPitches(r, v);
}, true);
document.addEventListener('keydown', e => {
  const r = e.target, step = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -99, End: 99 }[e.key];
  if (!step || !r.classList?.contains('reel')) return;
  e.preventDefault();
  showPitches(r, clampPitches(+r.getAttribute('aria-valuenow') + step));
  placeWheels(r.closest('.pitches'));
});
document.addEventListener('submit', e => { e.preventDefault(); const f = e.target; F[f.dataset.form]?.(new FormData(f), f); });
const readProfile = t => {
  const p = ui.prof, v = t.value === '' || !Number.isFinite(+t.value) ? null : +t.value, f = t.form;
  if (['name', 'birth', 'sex'].includes(t.name)) p[t.name] = t.value || (t.name === 'name' ? '' : null);
  else if (t.name === 'ft' || t.name === 'in') p.heightCm = f.ft.value === '' ? null : (+f.ft.value * 12 + (+f.in.value || 0)) * CM;
  else if (t.name === 'spanIn') p.spanCm = v && v * CM;
  else if (t.name === 'lb') p.weightKg = v && v * LB;
  else if (t.name) p[t.name] = v;
  if (t.name === 'birth') t.toggleAttribute('data-empty', !t.value);
  $('#ape').textContent = apeText(p);
};
document.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.draft) ui.draft[t.dataset.draft] = t.value;
  else if (['topicq', 'topiclevel'].includes(t.id)) { ui[{ topicq: 'q', topiclevel: 'level' }[t.id]] = t.value; if ($('#topics')) $('#topics').innerHTML = topicsHTML(); else render(); if ($('[data-act=q-clear]')) $('[data-act=q-clear]').hidden = !ui.q; if (t.id === 'topiclevel') $('#topiclevel')?.focus({ preventScroll: true }); }
  else if (t.id === 'termq') { ui.term = t.value; $('#terms').innerHTML = termsHTML(); $('[data-act=q-clear]').hidden = !ui.term; }
  else if (t.id === 'warmname') { state.warmup ??= { name: '', steps: [], on: true }; state.warmup.name = t.value; save(); }
  else if (t.form?.dataset.form === 'profile' && ui.prof) readProfile(t);
  else if (t.id === 'coverpos') { state.cover.pos = +t.value; $$('img.bg').forEach(b => { b.style.objectPosition = `${t.value}% ${t.value}%`; }); save(); }
  else if (t.name === 'by') $('#shiftby').hidden = t.value !== 'custom';
  else if (t.id === 'question') ui.question = t.value;
  else if (t.form?.dataset.form === 'start') ui.start[t.name] = t.value;
  else if (['plan', 'answers'].includes(t.form?.dataset.form) && ui.setup) {
    const n = ui.setup;
    if (t.name === 'addinj') { if (t.value) n.injuries.push(t.value); n.cleared = false; return render(); }
    if (t.dataset.load) { n.customInjury.omit = t.checked ? [...n.customInjury.omit, t.dataset.load] : n.customInjury.omit.filter(x => x !== t.dataset.load); return; }
    if (t.name === 'customName') { n.customInjury.name = t.value; return; }
    if (t.name === 'weakness' || t.name === 'rope') { n[t.name] = t.value; return render(); }
    if (t.dataset.day) { (n.times ??= {})[t.dataset.day] = t.value; return; }
    if (t.name === 'vary') { n.vary = t.checked; $('#daytimes').hidden = !t.checked; return; }
    ui.setup[t.name] = t.type === 'checkbox' ? t.checked : ['minutes', 'years'].includes(t.name) ? +t.value : t.value;
    if (t.form.dataset.form === 'answers') return;
    if (t.name === 'time') $('#daytimes').innerHTML = dayTimes(n);
    $('#verdict').innerHTML = verdictHTML(ui.setup);
  }
  // A new session's time follows its date until you set one yourself.
  else if (t.form?.dataset.form === 'item' && t.name === 'time') delete t.dataset.auto;
  else if (t.form?.dataset.form === 'item' && t.name === 'date') { const at = t.form.elements.time; if ('auto' in at.dataset && isDate(t.value)) at.value = timeFor(state.plan.input, t.value); }
});
document.addEventListener('input', () => { keepDraft(); markDirty(); });
document.addEventListener('change', e => { if (e.target.dataset.file) takeFiles(e.target); else if (e.target.id === 'theme') cruxLook.theme = e.target.value; });

const route = () => (location.hash.slice(1) || 'stats').split('/');
// swap: take the place of this page, so Back does not return to something finished or deleted.
const go = (r, swap) => { if (location.hash === `#${r}`) render(true); else if (swap) { swapping = true; location.replace(`#${r}`); } else location.hash = r; };
// Pages visited in this run, with how far each was scrolled. The place in it is kept in the browser's own history,
// so the arrow, the edge swipe and the browser's Back all do the same.
history.scrollRestoration = 'manual';
let at = history.state?.n ?? 0, swapping = false;
const trail = [];
function track() {
  const n = history.state?.n, back = !swapping && n !== undefined, y = back ? trail[n]?.y || 0 : 0;
  if (trail[at] && !swapping) trail[at].y = scrollY;
  if (back) at = n; else if (!swapping) { at++; trail.length = at; }
  swapping = false; trail[at] = { hash: location.hash, y }; history.replaceState({ n: at }, '');
  return y;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-back]'); if (!b) return;
  e.preventDefault(); if (trail[at - 1]) history.back(); else go(b.getAttribute('href').slice(1), true);
});
const VIEWS = { stats: vStats, history: vHistory, review: vReview, log: vLog, session: vSession, plan: vPlan, setup: vSetup, item: vItem, coach: vCoach, timer: vTimer, settings: vSettings, profile: vProfile, warmup: vWarmup, injury: vInjury, topic: vTopic, library: vLibrary, dictionary: vDictionary, start: vStart, ready: vReady, guide: vGuide,
  videos: () => `${head('Videos', '', '#coach')}${clipTools.clipsView()}`, clip: id => `${head(clipTools.clipTitle(id), '', '#videos')}${clipTools.clipView(id)}`,
  compare: (a, b) => `${head('Compare tries', '', `#clip/${esc(a)}`)}${clipTools.compareView(a, b)}`, beta: id => `${head('Beta card', '', betaBack(id))}${clipTools.betaView(id)}` };
const betaBack = id => { const s = state.sessions.find(x => x.climbs.some(c => c.id === id)); return s ? (s.id === state.activeId ? '#log' : `#session/${s.id}`) : '#videos'; };
const TAB_OF = { history: 'stats', review: 'stats', session: 'stats', settings: 'stats', profile: 'stats', setup: 'plan', item: 'plan', injury: 'plan', warmup: 'plan', topic: 'coach', library: 'coach', dictionary: 'coach', start: 'stats', ready: 'plan', guide: 'stats', videos: 'coach', clip: 'coach', compare: 'coach', beta: 'coach' };
function centre(smooth) {
  for (const s of $$('.strip')) {
    const b = $('[aria-pressed=true]', s);
    if (b) s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2, behavior: smooth && !calm() ? 'smooth' : 'instant' });
  }
}
function render(top) {
  useOwn(); layers.clear();
  const [name, id, from] = route(), tab = TAB_OF[name] || name, a = document.activeElement;
  const keep = a?.dataset?.act && view.contains(a) ? `[data-act="${a.dataset.act}"]${['v', 'k', 'id'].map(k => (a.dataset[k] ? `[data-${k}="${CSS.escape(a.dataset[k])}"]` : '')).join('')}` : null;
  view.innerHTML = (VIEWS[name] || vStats)(id, from);
  $('#tabs').innerHTML = [['stats', 'Dashboard'], ['plan', 'Plan'], ['log', 'Log'], ['coach', 'Coach'], ['timer', 'Timer']].map(([k, l]) => `<a href="#${k}" class="${k}${k === 'log' && state.activeId ? ' live' : ''}" ${k === tab ? 'aria-current="page"' : ''}>${icon(k)}<span>${l}</span></a>`).join('');
  document.body.classList.toggle('new', (name === 'stats' || !VIEWS[name]) && isNew());
  document.body.classList.toggle('asking', name === 'start');
  document.body.classList.toggle('covered', !!$('.cover', view));
  centre(); placeWheels(view); hydrate(view); clipTools.mount();
  if (top === true) scrollTo(0, 0);
  keepDraft(); markDirty();
  if (keep) $(keep, view)?.focus({ preventScroll: true });
}
const EDITS = ['setup', 'start', 'injury', 'profile'];
addEventListener('hashchange', () => {
  const was = trail[at]?.hash.slice(1).split('/')[0], y = track(), ask = !EDITS.includes(route()[0]) && EDITS.includes(was) && dirty();
  closeSheet();
  if (!EDITS.includes(route()[0]) && !dirty()) noSetup();
  if (route()[0] !== 'profile') ui.prof = null;
  if (!['session', 'item'].includes(route()[0])) ui.finished = null;
  if (route()[0] !== 'session') ui.adding = null;
  render(true); scrollTo(0, y); view.focus({ preventScroll: true });
  if (ask) openSheet('Save your plan changes?', '<div class="stack"><p class="muted">You changed Edit plan but did not update the plan.</p><button class="btn primary" data-act="setup-save">Update plan</button><button class="btn" data-act="edit-plan">Keep editing</button><button class="btn danger" data-act="setup-drop">Discard changes</button></div>');
  if (!calm()) view.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' });
});
addEventListener('storage', e => { if (e.key === 'crux.v1') { load(); render(); } });
// Reopened from the background on a later day: refresh "today" everywhere.
let shown = today();
document.addEventListener('visibilitychange', () => { if (!document.hidden && shown !== today()) { shown = today(); dailyCopy(); ui.start = null; if (!sheet.open && !['setup', 'start', 'clip', 'compare'].includes(route()[0])) render(); } });

// Folds stay open when you come back to the plan.
document.addEventListener('toggle', e => { const k = e.target.dataset?.fold; if (k) ui.folds[e.target.open ? 'add' : 'delete'](k); }, true);

const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });

load();
// Drop saved warm-up steps whose exercise no longer exists, so positions on screen match what is stored.
if (state.warmup) state.warmup.steps = state.warmup.steps.filter(x => !x.ex || exercise(x.ex));
if (refreshLimits()) save();
if (state.activeId && !location.hash) history.replaceState(null, '', '#log');
trail[at] = { hash: location.hash, y: 0 }; history.replaceState({ n: at }, '');
render(true);
navigator.storage?.persist?.().catch(() => {});
// Photos in a safety copy stay too, so going back brings them with it. If the copies cannot be read, nothing is deleted.
if (loadedClean && !Object.keys(localStorage).some(k => k.startsWith('crux.v1.unreadable'))) dailyCopy().then(() => photos.copies()).then(l => { photos.sweep(new Set([...usedPhotos(), ...l.flatMap(c => usedPhotos(clean(c.state)))])).catch(() => {}); photos.sweepVideos(new Set(clips().map(x => x.v.id))).catch(() => {}); }).catch(() => {});
// Safari draws its own switch. Other browsers get one from the stylesheet.
document.documentElement.classList.toggle('drawn-switch', !('switch' in HTMLInputElement.prototype));

/* ---------- Offline copy and updates ---------- */
if ('serviceWorker' in navigator && (!['localhost', '127.0.0.1'].includes(location.hostname) || location.search.includes('sw'))) {
  const sw = navigator.serviceWorker;
  sw.register('sw.js').then(reg => {
    const ready = () => { if (reg.waiting && sw.controller && !ui.update) { ui.update = reg; if (!sheet.open && ['stats', 'settings'].includes(route()[0])) render(); } };
    ready();
    reg.addEventListener('updatefound', () => reg.installing?.addEventListener('statechange', ready));
    // An app on the Home Screen can stay open for days, so look again when it comes back.
    let seen = Date.now();
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - seen > 36e5) { seen = Date.now(); reg.update().catch(() => {}); } });
  }).catch(() => {});
  sw.addEventListener('controllerchange', () => { if (ui.reload) location.reload(); });
}
