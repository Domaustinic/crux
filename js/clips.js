// Video tools: watch and review a clip, compare two, and mark the holds on a picture.
// The climber does the judging. Nothing here reads the picture, and nothing leaves the phone.
import { state, save, uid, RESULTS, WHY, LIMBS } from './store.js';
import { fallStats } from './coach.js';
import * as photos from './photos.js';
import * as zoom from './zoom.js';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ---------- Pure parts ---------- */
export const allClips = (sessions = state.sessions) => sessions.flatMap(s => s.climbs.flatMap(c => c.videos.map(v => ({ s, c, v }))));
export const findClip = id => allClips().find(x => x.v.id === id);
const newest = (a, b) => b.s.date.localeCompare(a.s.date) || (b.c.at || 0) - (a.c.at || 0) || (a.c === b.c ? b.c.videos.indexOf(b.v) - a.c.videos.indexOf(a.v) : 0);
const named = c => c.name.trim().toLowerCase();
// Every other clip, the likeliest match first: the same log entry, then the same name and grade, then the rest.
export function others(sessions, id) {
  const all = allClips(sessions), me = all.find(x => x.v.id === id);
  const near = x => (!me ? 2 : x.c === me.c ? 0 : named(x.c) && named(x.c) === named(me.c) && x.c.grade === me.c.grade ? 1 : 2);
  return all.filter(x => x.v.id !== id).sort((a, b) => near(a) - near(b) || newest(a, b));
}
// Two clips share one clock that starts at the first move of each.
export const span = sides => Math.max(.1, ...sides.map(x => x.dur - x.first));
export const at = (x, t) => clamp(x.first + t, 0, x.dur);
export const stamp = t => { const n = Math.round(Math.max(0, t) * 10); return `${Math.floor(n / 600)}:${String(Math.floor(n / 10) % 60).padStart(2, '0')}.${n % 10}`; };
export const shots = (from, to, n) => Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));

/* ---------- Screens ---------- */
// H holds the helpers app.js shares: esc, icon, tape, toast, go, openSheet, closeSheet, deliver, relative, plural, render.
let H = null, S = null;
export const setup = helpers => { H = helpers; };
const $ = q => document.querySelector(q);
const FRAME = 1 / 30, SPEEDS = [[1, '1×'], [.5, '½×'], [.25, '¼×']];
const still = v => (v?.still ? `<img data-photo="${H.esc(v.still)}" alt="">` : '');
const stage = (i, v) => `<div class="stage" data-stage="${i}" data-zoom="${i}" data-act="zoom">${still(v)}</div>`;
const zoomHint = '<p class="fine center">Pinch or tap to zoom, then drag to look around.</p>';
const speeds = () => `<div class="seg small" role="group" aria-label="Speed">${SPEEDS.map(([v, t]) => `<button type="button" data-act="speed" data-v="${v}" aria-pressed="${v === (S?.rate ?? 1)}">${t}</button>`).join('')}</div>`;
const controls = () => `<div class="transport"><button type="button" class="iconbtn" data-act="step" data-v="-1" aria-label="Back one picture">${H.icon('back')}</button><button type="button" class="iconbtn play" data-act="play" aria-label="Play">${H.icon('play')}</button><button type="button" class="iconbtn" data-act="step" data-v="1" aria-label="Forward one picture">${H.icon('next')}</button><output id="now">0:00.0</output>${speeds()}</div>`;
const scrub = label => `<input type="range" id="scrub" min="0" max="1" step="0.01" value="0" aria-label="${label}">`;
export const caption = x => (x ? `${x.c.grade}${x.v.result ? `, ${RESULTS[x.v.result].toLowerCase()}` : ''}` : 'Not saved');
const picks = (act, map, val) => Object.entries(map).map(([k, t]) => `<button type="button" data-act="${act}" data-v="${k}" aria-pressed="${k === val}">${t}</button>`).join('');
const none = (title, text) => `<section class="empty"><h2>${title}</h2><p>${text}</p></section>`;

export function clipsView() {
  const l = allClips().sort(newest);
  const add = '<label class="btn primary">Add a video<input type="file" accept="video/*" data-file="clip" class="vh"></label>';
  if (!l.length) return `<p class="muted">Film a try, then learn from it. Clips can be up to 60 seconds and stay on this phone.</p>${add}${ideas()}`;
  return `${add}<div class="clips">${l.map(({ s, c, v }) => `<a class="clipcard" href="#clip/${H.esc(v.id)}">${still(v)}<span><b>${H.esc(c.grade)}${c.name ? ` ${H.esc(c.name)}` : ''}</b><small>${v.result ? `${RESULTS[v.result]}, ` : ''}${H.relative(s.date)}</small></span></a>`).join('')}</div>${falls()}${ideas()}`;
}
const ideas = () => `<section><h2>What you can do with a clip</h2><div class="list">${[['Review a try', 'Mark how it ended and one thing to try next.'], ['Compare tries', 'Play two clips side by side from the first move.'], ['Make a beta card', 'Tap the holds on a picture and note each move.'], ['Save a picture sheet', 'Twelve stills on one page, to keep or to send to a coach.']].map(([a, b]) => `<div class="insight"><b>${a}</b><p>${b}</p></div>`).join('')}</div><p class="fine foot">These are coaching ideas. We found no study showing that they make you climb harder.</p></section>`;
const falls = () => {
  const f = fallStats(state.sessions);
  if (f.n < 3) return '';
  return `<section class="card" id="falls"><h2>Your last ${f.n} reviewed falls</h2>${f.count.map(([k, n]) => `<div class="meter"><span>${WHY[k]}</span><span class="py-track"><i style="width:${(n / f.n) * 100}%"></i></span><span class="py-n">${n}</span></div>`).join('')}</section>`;
};

export const clipTitle = id => { const x = findClip(id); return x ? H.esc(`${x.c.grade} ${x.c.name}`.trim()) : 'Clip'; };
export function clipView(id) {
  const x = findClip(id);
  if (!x) return none('Clip not found', 'It may have been deleted.');
  const { s, c, v } = x, more = others(state.sessions, id).length;
  const tile = (act, ic, t, sub, href) => `<${href ? `a href="${href}"` : 'button type="button"'} class="tile wide" ${act ? `data-act="${act}" data-id="${H.esc(id)}"` : ''}>${H.chip(ic)}<span><b>${t}</b><small>${sub}</small></span></${href ? 'a' : 'button'}>`;
  return `<div class="cols"><div>${stage(0, v)}${scrub('Place in the clip')}${controls()}${zoomHint}
  <div class="tiles two"><button type="button" class="mark" data-act="mark" data-k="first">${markText('first', v)}</button><button type="button" class="mark" data-act="mark" data-k="end">${markText('end', v)}</button></div></div>
  <div><section><h2>How did it end?</h2><div class="pick three">${picks('result', RESULTS, v.result)}</div></section>
  <div id="review" class="stack">${reviewHTML(v)}</div>
  <div class="tiles two">${tile('', 'compare', 'Compare tries', more ? 'Side by side' : 'With a clip from Photos', `#compare/${H.esc(id)}`)}${tile('beta-open', 'beta', 'Beta card', c.beta ? H.plural(c.beta.holds.length, 'move') : 'Mark the holds')}${tile('sheet-pics', 'grid', 'Picture sheet', 'Twelve stills')}${tile('clip-share', 'share', 'Save or share', H.mb(v.size))}</div>
  <a class="link" href="#session/${H.esc(s.id)}">Open the session, ${H.relative(s.date)}</a></div></div>`;
}
const markText = (k, v) => { const on = v[k] !== undefined; return `<small>${k === 'first' ? 'First move' : 'End of the try'}</small><b>${on ? stamp(v[k]) : 'Set to this moment'}</b>`; };
const reviewHTML = v => `${['fell', 'off'].includes(v.result) ? `<section><h2>What went first?</h2><div class="pick three">${picks('why', WHY, v.why)}</div></section>` : ''}
  ${v.result === 'sent' ? `<label class="field"><span>What made it work?</span><input data-clip="diff" maxlength="200" value="${H.esc(v.diff || '')}" placeholder="For example, hips closer to the wall" autocomplete="off"></label>` : `<label class="field"><span>Next try, I will</span><input data-clip="next" maxlength="200" value="${H.esc(v.next || '')}" placeholder="One thing, such as right foot first" autocomplete="off"></label>`}
  ${v.result === 'fell' && v.why ? falls() : ''}`;

export function compareView(a, b) {
  const list = others(state.sessions, a), x = findClip(a);
  if (!x) return none('Clip not found', 'It may have been deleted.');
  const y = b === 'photos' ? null : findClip(b) || list[0], guest = b === 'photos' && !!guestBlob;
  if (!y && !guest) return `${none('Pick a second clip', 'Add another try to your log, or choose a clip from Photos. A friend’s clip works too, if they are happy for you to use it.')}${fromPhotos('primary')}`;
  // Older on the left, so the eye reads from before to after.
  const pair = guest ? [x, null] : [x, y].sort((p, q) => newest(q, p));
  S0 = pair;
  return `<div class="pair">${pair.map((p, i) => `<div>${stage(i, p?.v)}<button type="button" class="link" data-act="swap" data-id="${H.esc(a)}"><b>${caption(p)}</b><small>${p ? H.relative(p.s.date) : 'From Photos'}</small></button></div>`).join('')}</div>
  ${scrub('Time since the first move')}${controls()}${zoomHint}
  <details class="card fold" ${pair.every(p => p && p.v.first === undefined) || guest ? 'open' : ''}><summary><span>Line up the first move</span>${H.icon('next')}</summary><p>Slide each clip to the moment you leave the ground.</p>${pair.map((p, i) => `<label class="field"><span>${i ? 'Right' : 'Left'} clip <output id="first${i}">0:00.0</output></span><input type="range" data-first="${i}" min="0" max="1" step="0.01" value="0"></label>`).join('')}</details>
  ${pair[1] ? `<label class="field"><span>What changed?</span><input data-clip="diff" data-id="${H.esc(pair[1].v.id)}" maxlength="200" value="${H.esc(pair[1].v.diff || '')}" placeholder="For example, right foot up before reaching" autocomplete="off"></label>` : '<p class="fine">The clip from Photos is not kept after you leave.</p>'}
  <button type="button" class="btn" data-act="swap" data-id="${H.esc(a)}">Choose another clip</button>`;
}
let S0 = null, guestBlob = null;
const fromPhotos = cls => `<label class="btn ${cls}">Choose from Photos<input type="file" accept="video/*" data-guest class="vh"></label>`;

/* ---------- Beta card ---------- */
const climbById = id => { for (const s of state.sessions) for (const c of s.climbs) if (c.id === id) return { s, c }; return null; };
let limb = 'rh', chosen = -1;
// The note for the hold you last touched, right above the picture.
const noteBar = b => { const h = b.holds[chosen]; return h ? `<label class="field"><span>Note for move ${chosen + 1}, ${LIMBS[h.limb].toLowerCase()}</span><input data-note="${chosen}" maxlength="80" value="${H.esc(h.note)}" placeholder="Side pull, foot up first" autocomplete="off"></label>` : `<p class="fine">${b.holds.length ? 'Tap a number to read or change its note.' : 'After each tap, a box opens here for your note.'}</p>`; };
export function betaView(id) {
  const x = climbById(id);
  if (!x) return none('Climb not found', 'It may have been deleted.');
  const { c } = x, b = c.beta, line = `${H.tape(c.grade, 'sm')}<span class="muted">${H.esc(c.name || 'No name')}, ${H.relative(x.s.date)}</span>`;
  if (!b) {
    const pics = [...new Set([...c.photos, ...c.videos.map(v => v.still).filter(Boolean)])];
    return `<div class="who">${line}</div><section><h2>Pick a picture of the climb</h2>${pics.length ? `<div class="thumbs">${pics.map(p => `<span class="thumb big"><button type="button" data-act="beta-pic" data-id="${H.esc(id)}" data-v="${H.esc(p)}" aria-label="Use this picture"><img data-photo="${H.esc(p)}" alt=""></button></span>`).join('')}</div>` : '<p class="muted">Choose one that shows all the holds.</p>'}</section>
    <label class="btn ${pics.length ? '' : 'primary'}">Choose from Photos<input type="file" accept="image/*" data-file="beta" data-id="${H.esc(id)}" class="vh"></label>
    ${c.videos.length ? `<a class="btn" href="#clip/${H.esc(c.videos[0].id)}">Take one from the video</a><p class="fine center">Pause on a clear view, then tap Beta card.</p>` : ''}`;
  }
  const pt = h => `${(h.x * 100).toFixed(2)},${(h.y * 100).toFixed(2)}`;
  return `<div class="who">${line}</div><div class="cols"><div>
  <ol class="how"><li><i class="num">1</i><span><b>Tap each hold</b> in the order you use it.</span></li><li><i class="num">2</i><span><b>Add a note</b> to any hold, such as how to grip it.</span></li></ol><div class="pick four">${picks('limb', LIMBS, limb)}</div><div id="holdnote">${noteBar(b)}</div>
  <div class="betapic" data-zoom="beta" data-act="beta-add" data-id="${H.esc(id)}"><div class="zoomer"><img data-photo="${H.esc(b.photo)}" alt="Your picture of the climb"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${b.holds.map(pt).join(' ')}"/></svg>${b.holds.map((h, i) => `<button type="button" class="dotmark ${h.limb}${i === chosen ? ' on' : ''}${h.note ? ' noted' : ''}" data-hold="${i}" style="left:${h.x * 100}%;top:${h.y * 100}%" aria-label="Move ${i + 1}, ${LIMBS[h.limb].toLowerCase()}. Drag or use the arrow keys to move it">${i + 1}</button>`).join('')}</div><canvas class="loupe" width="360" height="360" hidden></canvas></div>
  <div class="zoombar"><button type="button" class="btn small" data-act="zoom-by" data-v="0.5" aria-label="Zoom out">−</button><span class="fine">Pinch to zoom, drag to move. Press and hold for a magnifier.</span><button type="button" class="btn small" data-act="zoom-by" data-v="2" aria-label="Zoom in">+</button></div></div>
  <div>${b.holds.length ? `<ol class="list moves">${b.holds.map((h, i) => `<li class="row${i === chosen ? ' on' : ''}"><i class="num ${h.limb}">${i + 1}</i><span class="grow"><select data-move="${i}" aria-label="Move ${i + 1} uses">${Object.entries(LIMBS).map(([k, t]) => `<option value="${k}" ${k === h.limb ? 'selected' : ''}>${t}</option>`).join('')}</select><input data-note="${i}" maxlength="80" value="${H.esc(h.note)}" placeholder="Side pull, foot up first" aria-label="Note for move ${i + 1}" autocomplete="off"></span><button type="button" class="iconbtn" data-act="beta-del" data-id="${H.esc(id)}" data-v="${i}" aria-label="Remove move ${i + 1}">${H.icon('close')}</button></li>`).join('')}</ol>` : ''}
  <div class="btns"><button type="button" class="btn" data-act="beta-mid" data-id="${H.esc(id)}">Add a move</button><button type="button" class="btn" data-act="beta-new" data-id="${H.esc(id)}">Change picture</button></div></div></div>`;
}
function addHold(id, x, y) {
  const b = climbById(id)?.c.beta;
  if (!b) return;
  if (b.holds.length >= 60) return H.toast('Sixty moves is the limit');
  b.holds.push({ x: clamp(x, 0, 1), y: clamp(y, 0, 1), limb, note: '' });
  chosen = b.holds.length - 1;
  limb = { lh: 'rh', rh: 'lh', lf: 'rf', rf: 'lf' }[limb]; // hands usually take turns, and so do feet
  H.commit();
}
function setPicture(id, photo) {
  const c = climbById(id)?.c, old = c?.beta;
  if (!c) return;
  c.beta = { photo, holds: [] }; chosen = -1; H.commit();
  if (old) H.toast('New picture, so the moves start again', () => { c.beta = old; H.commit(); });
}
export const useBetaPhoto = setPicture;

/* ---------- Playing ---------- */
// Called after every render. The same page keeps its video, so a redraw never loses your place.
export function mount() {
  zoom.mount();
  const boxes = [...document.querySelectorAll('[data-stage]')], key = boxes.length ? location.hash : null;
  if (!key) return close();
  if (S?.key !== key) {
    close();
    const pair = location.hash.startsWith('#compare') ? S0 : [findClip(location.hash.split('/')[1])];
    S = { key, t: 0, rate: 1, playing: false, sides: pair.map(x => ({ x, first: x?.v.first ?? 0, dur: x?.v.secs || 1, ready: false })) };
    S.sides.forEach((side, i) => open(S, side, i));
  }
  S.sides.forEach((side, i) => { if (side.video) boxes[i]?.append(side.video); if (side.gone) boxes[i]?.insertAdjacentHTML('beforeend', gone); });
  draw();
}
const gone = '<p class="gone">This clip is not on this phone. Only the still was kept.</p>';
function close() {
  if (!S) return;
  S.playing = false;
  for (const side of S.sides) { if (side.video) { side.video.pause(); side.video.removeAttribute('src'); side.video.load(); } if (side.url) URL.revokeObjectURL(side.url); }
  S = null;
}
async function open(me, side, i) {
  const blob = side.x ? await photos.getVideo(side.x.v.id).catch(() => null) : guestBlob;
  if (S !== me) return;
  const box = () => document.querySelector(`[data-stage="${i}"]`);
  if (!blob) { side.gone = true; box()?.insertAdjacentHTML('beforeend', gone); return; }
  const v = side.video = document.createElement('video');
  Object.assign(v, { muted: true, playsInline: true, preload: 'auto', disablePictureInPicture: true });
  v.setAttribute('playsinline', ''); v.tabIndex = -1;
  // Take the newest place asked for once the last seek has landed. Queued seeks would lag behind the thumb.
  v.onseeked = () => { if (side.want !== undefined) { const t = side.want; side.want = undefined; seek(side, t); } };
  v.onloadedmetadata = () => {
    if (S !== me) return;
    side.dur = Number.isFinite(v.duration) ? v.duration : side.dur; side.ready = true;
    side.first = clamp(side.first, 0, Math.max(0, side.dur - .1));
    if (me.sides.length === 1) me.t = 0;
    seek(side, me.sides.length === 1 ? .01 : at(side, me.t)); draw();
  };
  v.onloadeddata = () => v.classList.add('ready');
  v.onerror = () => { if (S === me && v.getAttribute('src')) { side.ready = false; H.toast('This video could not be opened'); } };
  v.src = side.url = URL.createObjectURL(blob); v.load();
  box()?.append(v);
}
function seek(side, t) {
  if (!side.ready) return;
  if (side.video.seeking) side.want = t; else if (Math.abs(side.video.currentTime - t) > .004) side.video.currentTime = t;
}
const solo = () => S.sides.length === 1;
const base = side => (solo() ? 0 : side.first);
const total = () => (solo() ? S.sides[0].dur : span(S.sides));
function moveTo(t) { S.t = clamp(t, 0, total()); for (const side of S.sides) seek(side, clamp(base(side) + S.t, 0, side.dur)); draw(); }
function draw() {
  const r = $('#scrub');
  if (!S || !r) return;
  r.max = total(); r.value = S.t; r.setAttribute('aria-valuetext', stamp(S.t)); $('#now').textContent = stamp(S.t);
  const p = $('[data-act=play]'), k = S.playing ? 'pause' : 'play';
  if (p.dataset.k !== k) { p.dataset.k = k; p.innerHTML = H.icon(k); p.setAttribute('aria-label', S.playing ? 'Pause' : 'Play'); }
  S.sides.forEach((side, i) => { const f = $(`[data-first="${i}"]`); if (f) { f.max = side.dur; f.value = side.first; $(`#first${i}`).textContent = stamp(side.first); } });
}
function pause() { if (!S) return; S.playing = false; for (const { video } of S.sides) video?.pause(); draw(); }
async function play() {
  const me = S, ready = me.sides.filter(x => x.ready);
  if (!ready.length) return;
  if (me.t >= total() - .05) moveTo(0);
  me.playing = true; draw();
  const live = () => ready.filter(x => me.t < x.dur - base(x) - .03);
  for (const x of ready) x.video.playbackRate = me.rate;
  try { await Promise.all(live().map(x => x.video.play())); } catch { if (S === me) pause(); return; }
  let last = 0;
  const tick = now => {
    if (S !== me || !me.playing) return;
    const run = ready.filter(x => !x.video.ended && !x.video.paused);
    if (!run.length) { me.t = Math.min(total(), me.t); return pause(); }
    // The first clip still running is the clock. The other is nudged only when it drifts, since each nudge can stutter.
    me.t = Math.max(0, run[0].video.currentTime - base(run[0]));
    for (const x of run.slice(1)) if (Math.abs(x.video.currentTime - base(x) - me.t) > .12 && now - last > 800) { last = now; seek(x, at(x, me.t)); }
    draw(); requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
const clipOf = el => findClip(el.dataset.id || location.hash.split('/')[1])?.v;
const press = (el, on) => el.parentElement.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el && on));
const store = () => { if (!save()) H.toast('Storage is full or blocked. Export a backup now.'); };

// Twelve stills on one page, read from a video of its own so the one on screen stays where it is.
async function pictureSheet(x) {
  const blob = await photos.getVideo(x.v.id).catch(() => null);
  if (!blob) return H.toast('This clip is not on this phone');
  H.toast('Making the picture sheet');
  const url = URL.createObjectURL(blob), v = document.createElement('video'), wait = name => new Promise((ok, no) => { const t = setTimeout(() => no(new Error('timeout')), 10000); v.addEventListener(name, () => { clearTimeout(t); ok(); }, { once: true }); });
  try {
    Object.assign(v, { muted: true, playsInline: true, preload: 'auto' });
    const ready = wait('loadeddata'); v.src = url; v.load(); await ready;
    const from = clamp(x.v.first ?? 0, 0, v.duration), to = clamp(x.v.end ?? v.duration, 0, v.duration - .05);
    const w = 360, h = Math.round((w * v.videoHeight) / v.videoWidth), cols = v.videoWidth > v.videoHeight ? 3 : 4, times = shots(Math.min(from, to), Math.max(from, to), 12), c = document.createElement('canvas'), g = c.getContext('2d');
    c.width = w * cols; c.height = h * (12 / cols);
    g.font = '600 26px -apple-system, sans-serif';
    for (const [i, t] of times.entries()) {
      if (Math.abs(v.currentTime - t) > .01) {
        // A finished seek does not mean the picture is drawn yet.
        const there = wait('seeked'), drawn = new Promise(ok => { v.requestVideoFrameCallback?.(ok); setTimeout(ok, 400); });
        v.currentTime = t; await there; await drawn;
      }
      const X = (i % cols) * w, Y = Math.floor(i / cols) * h;
      g.drawImage(v, X, Y, w, h);
      g.fillStyle = 'rgb(18 19 18 / .75)'; g.fillRect(X, Y, 150, 40);
      g.fillStyle = '#fff'; g.fillText(`${i + 1}  ${stamp(t)}`, X + 10, Y + 29);
    }
    const pic = await new Promise(ok => c.toBlob(ok, 'image/jpeg', .85));
    if (!pic) throw new Error('encode failed');
    await H.deliver(`climb-${x.c.grade}-${x.s.date}.jpg`, 'image/jpeg', pic);
  } catch { H.toast('The pictures could not be made from this clip'); } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); }
}

export const actions = {
  play: () => { if (S?.playing) pause(); else if (S) play(); },
  step: el => { if (!S) return; pause(); moveTo(S.t + el.dataset.v * FRAME); },
  speed: el => { if (!S) return; S.rate = +el.dataset.v; for (const { video } of S.sides) if (video) video.playbackRate = S.rate; press(el, true); },
  // Tap a clip to look closer at that spot, tap again to go back.
  zoom: (el, e) => { const r = el.getBoundingClientRect(); zoom.zoomAt(el, zoom.viewOf(el).k > 1 ? 1 : 2.4, e.clientX - r.left, e.clientY - r.top); },
  // Zooms to the chosen hold, or to the middle of what you see.
  'zoom-by': el => {
    const box = $('.betapic'), v = zoom.viewOf(box), h = climbById(box.dataset.id).c.beta.holds[chosen], k = v.k * el.dataset.v;
    zoom.centreOn(box, k, ...(h && k > 1 ? [h.x, h.y] : zoom.middle(v, box.clientWidth, box.clientHeight)));
  },
  mark: el => {
    const v = clipOf(el), k = el.dataset.k;
    if (!v || !S?.sides[0].ready) return;
    const t = Math.round(S.t * 100) / 100;
    if (k === 'first' ? v.end !== undefined && t >= v.end : v.first !== undefined && t <= v.first) return H.toast(k === 'first' ? 'The first move has to come before the end' : 'The end has to come after the first move');
    v[k] = t; el.innerHTML = markText(k, v); store();
  },
  result: el => {
    const v = clipOf(el), on = v.result !== el.dataset.v;
    if (on) v.result = el.dataset.v; else delete v.result;
    if (!['fell', 'off'].includes(v.result)) delete v.why;
    press(el, on); $('#review').innerHTML = reviewHTML(v); store();
  },
  why: el => {
    const v = clipOf(el), on = v.why !== el.dataset.v;
    if (on) v.why = el.dataset.v; else delete v.why;
    press(el, on); store();
    $('#falls')?.remove(); if (v.result === 'fell' && on) $('#review').insertAdjacentHTML('beforeend', falls());
  },
  'clip-share': async el => {
    const blob = await photos.getVideo(el.dataset.id).catch(() => null), x = findClip(el.dataset.id);
    if (!blob) return H.toast('This clip is not on this phone. Only the still was kept.');
    H.deliver(`climb-${x.c.grade}-${x.s.date}.${blob.type === 'video/mp4' ? 'mp4' : 'mov'}`, blob.type || 'video/quicktime', blob);
  },
  'sheet-pics': el => { pause(); pictureSheet(findClip(el.dataset.id)); },
  'beta-open': async el => {
    const { c } = findClip(el.dataset.id), v = S?.sides[0].video;
    if (!c.beta && S?.sides[0].ready && v.readyState >= 2) {
      pause();
      try { const id = uid(); await photos.putPhoto({ id, ...(await photos.jpeg(v, v.videoWidth, v.videoHeight, 2200)) }); c.beta = { photo: id, holds: [] }; chosen = -1; store(); } catch { /* the next screen offers other pictures */ }
    }
    H.go(`beta/${c.id}`);
  },
  swap: el => {
    const a = el.dataset.id, l = others(state.sessions, a);
    H.openSheet('Compare with', `<div class="stack">${l.length ? `<div class="list">${l.slice(0, 40).map(x => `<a class="row" href="#compare/${H.esc(a)}/${H.esc(x.v.id)}" data-act="close"><span class="thumb mini">${still(x.v)}</span><span class="grow"><b>${H.esc(caption(x))}${x.c.name ? `, ${H.esc(x.c.name)}` : ''}</b><small>${H.relative(x.s.date)}</small></span></a>`).join('')}</div>` : ''}${fromPhotos(l.length ? '' : 'primary')}<p class="fine">A friend’s clip works too, if they are happy for you to use it. It is not saved.</p></div>`);
  },
  limb: el => { limb = el.dataset.v; press(el, true); },
  'beta-pic': el => setPicture(el.dataset.id, el.dataset.v),
  'beta-add': (el, e) => {
    if (e.target.closest('[data-hold]')) return;
    const r = $('.zoomer').getBoundingClientRect();
    addHold(el.dataset.id, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  },
  'beta-mid': el => { const box = $('.betapic'); addHold(el.dataset.id, ...zoom.middle(zoom.viewOf(box), box.clientWidth, box.clientHeight)); $(`[data-hold="${chosen}"]`)?.focus(); H.toast('Added in the middle. Drag it into place.'); },
  'beta-del': el => { const { beta } = climbById(el.dataset.id).c, i = +el.dataset.v, [h] = beta.holds.splice(i, 1); chosen = -1; H.commit(); H.toast('Move removed', () => { beta.holds.splice(i, 0, h); H.commit(); }); },
  'beta-new': el => { const { c } = climbById(el.dataset.id), old = c.beta; delete c.beta; H.commit(); H.toast('Pick a new picture', () => { c.beta = old; H.commit(); }); },
};

if (globalThis.addEventListener && globalThis.document?.querySelector) {
  document.addEventListener('input', e => {
    const t = e.target, d = t.dataset;
    // Read the thumb first: pausing redraws it at the old place.
    const to = +t.value;
    if (t.id === 'scrub' && S) { if (S.playing) pause(); moveTo(to); }
    else if (d.first !== undefined && S) { pause(); const side = S.sides[d.first]; side.first = Math.min(to, Math.max(0, side.dur - .1)); moveTo(0); }
    else if (d.clip) { const v = clipOf(t); if (!v) return; if (t.value.trim()) v[d.clip] = t.value.slice(0, 200); else delete v[d.clip]; store(); }
    else if (d.note !== undefined) { climbById(location.hash.split('/')[1]).c.beta.holds[d.note].note = t.value.slice(0, 80); document.querySelectorAll(`[data-note="${d.note}"]`).forEach(x => { if (x !== t) x.value = t.value; }); $(`[data-hold="${d.note}"]`)?.classList.toggle('noted', !!t.value.trim()); store(); }
  });
  document.addEventListener('change', e => {
    const t = e.target, d = t.dataset;
    // Saved when the thumb lifts, on the clip itself, so every later comparison starts lined up.
    if (d.first !== undefined && S) { const side = S.sides[d.first]; if (side.x) { const v = side.x.v, now = findClip(v.id)?.v || v; now.first = Math.round(side.first * 100) / 100; if (now.end !== undefined && now.end <= now.first) delete now.end; store(); } }
    else if (d.move !== undefined) { climbById(location.hash.split('/')[1]).c.beta.holds[d.move].limb = t.value; H.commit(); }
    else if (d.guest !== undefined && t.files[0]) { guestBlob = t.files[0]; const a = location.hash.split('/')[1], to = `compare/${a}/photos`; H.closeSheet(); if (location.hash === `#${to}`) { close(); H.render(); } else H.go(to); }
  });
  // Drag a numbered hold, or press and hold the picture to place one. A magnifier shows what the finger covers.
  let drag = null, press0 = null;
  const beta = () => climbById(location.hash.split('/')[1]).c.beta;
  const place = (el, x, y) => { const h = beta().holds[el.dataset.hold]; h.x = clamp(x, 0, 1); h.y = clamp(y, 0, 1); el.style.left = `${h.x * 100}%`; el.style.top = `${h.y * 100}%`; const l = $('.betapic polyline').points.getItem(+el.dataset.hold); l.x = h.x * 100; l.y = h.y * 100; return h; };
  const spot = e => { const r = $('.zoomer').getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const loupe = (e, x, y) => {
    const box = $('.betapic'), c = $('.loupe'), img = $('.zoomer img'), r = box.getBoundingClientRect(), g = c.getContext('2d'), n = img.naturalWidth, side = (c.clientWidth || 120) / (2.5 * zoom.viewOf(box).k) * (n / img.clientWidth);
    if (!n) return;
    c.hidden = false; c.classList.toggle('right', e.clientX - r.left < r.width / 2);
    g.fillStyle = '#000'; g.fillRect(0, 0, 360, 360);
    g.drawImage(img, x * n - side / 2, y * img.naturalHeight - side / 2, side, side, 0, 0, 360, 360);
    for (const [w, color] of [[9, '#171816'], [4, '#f0c53a']]) { g.lineWidth = w; g.strokeStyle = color; g.beginPath(); g.moveTo(180, 130); g.lineTo(180, 230); g.moveTo(130, 180); g.lineTo(230, 180); g.stroke(); }
  };
  const letGo = () => { clearTimeout(press0?.timer); press0 = drag = null; zoom.freeze(false); const c = $('.loupe'); if (c) c.hidden = true; };
  document.addEventListener('pointerdown', e => {
    // A second finger means zoom, so the hold goes back to where it was.
    if (zoom.fingers() > 1) { if (drag) place(drag.el, ...drag.from); return letGo(); }
    if (!e.isPrimary || e.button) return;
    const el = e.target.closest?.('[data-hold]'), box = e.target.closest?.('.betapic');
    if (el) {
      const h = beta().holds[el.dataset.hold], [x, y] = spot(e);
      drag = { el, from: [h.x, h.y], dx: h.x - x, dy: h.y - y, x: e.clientX, y: e.clientY }; zoom.freeze(true);
      el.setPointerCapture(e.pointerId); chosen = +el.dataset.hold;
      document.querySelectorAll('.betapic .on, .moves .on').forEach(x => x.classList.remove('on')); el.classList.add('on'); document.querySelectorAll('.moves .row')[chosen]?.classList.add('on'); $('#holdnote').innerHTML = noteBar(beta());
    } else if (box) {
      const me = press0 = { x: e.clientX, y: e.clientY, last: e, id: box.dataset.id };
      me.timer = setTimeout(() => { if (press0 !== me) return; me.on = true; zoom.freeze(true); loupe(me.last, ...spot(me.last)); }, 350);
    }
  });
  document.addEventListener('pointermove', e => {
    if (!e.isPrimary) return;
    if (drag) {
      if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
      drag.moved = true;
      const [x, y] = spot(e), h = place(drag.el, x + drag.dx, y + drag.dy); loupe(e, h.x, h.y);
    } else if (press0) {
      press0.last = e;
      if (press0.on) loupe(e, ...spot(e)); else if (Math.hypot(e.clientX - press0.x, e.clientY - press0.y) > 8) letGo();
    }
  });
  document.addEventListener('pointerup', e => {
    if (!e.isPrimary) return;
    const d = drag, p = press0; letGo();
    if (d?.moved) store();
    if (p?.on) { zoom.swallow(); addHold(p.id, ...spot(e)); }
  });
  document.addEventListener('pointercancel', () => { if (drag) place(drag.el, ...drag.from); letGo(); });
  document.addEventListener('contextmenu', e => { if (e.target.closest?.('.betapic')) e.preventDefault(); });
  document.addEventListener('keydown', e => {
    const el = e.target.closest?.('[data-hold]'), d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!el || !d) return;
    e.preventDefault(); const k = e.shiftKey ? .05 : .01, h = climbById(location.hash.split('/')[1]).c.beta.holds[el.dataset.hold]; place(el, h.x + d[0] * k, h.y + d[1] * k); store();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
}
