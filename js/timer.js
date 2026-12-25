// Interval timer. Everything is derived from the clock, so locking the phone
// or switching apps never makes it drift.
export const PRESETS = {
  rest: { name: 'Rest', work: 0, rest: 180, reps: 1, sets: 1, between: 0, hint: 'One countdown between hard attempts' },
  max: { name: 'Max hangs', work: 10, rest: 0, reps: 1, sets: 3, between: 180, hint: '10 seconds on, 3 minutes off. For experienced adults, not under 18' },
  repeaters: { name: 'Repeaters', work: 7, rest: 3, reps: 6, sets: 3, between: 180, hint: '7 on, 3 off, six times a set. For adults used to hanging, not under 18' },
  easy: { name: 'Easy hangs', work: 10, rest: 50, reps: 6, sets: 1, between: 0, hint: 'Light load, feet on the floor' },
  fours: { name: '4x4', work: 240, rest: 0, reps: 1, sets: 4, between: 300, hint: '4 minutes climbing, 5 minutes rest' },
};
export function segments(c) {
  if (!c.work) return [{ k: 'Rest', s: c.rest, set: 1, rep: 1 }];
  const out = [{ k: 'Get ready', s: 8, set: 1, rep: 1 }];
  for (let set = 1; set <= c.sets; set++) {
    for (let rep = 1; rep <= c.reps; rep++) {
      out.push({ k: 'Go', s: c.work, set, rep });
      if (c.rest && rep < c.reps) out.push({ k: 'Off', s: c.rest, set, rep });
    }
    if (c.between && set < c.sets) out.push({ k: 'Rest', s: c.between, set, rep: c.reps });
  }
  return out;
}
export function locate(segs, elapsed) {
  let t = elapsed;
  for (let i = 0; i < segs.length; i++) { if (t < segs[i].s) return { i, seg: segs[i], left: segs[i].s - t }; t -= segs[i].s; }
  return null;
}

let ctx, lock, tick;
const beep = (hz, ms) => {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.value = hz; o.connect(g).connect(ctx.destination);
  g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000);
  o.start(t); o.stop(t + ms / 1000);
};
export const timer = { key: 'rest', cfg: { ...PRESETS.rest }, segs: null, startAt: 0, pausedAt: null, done: false };
let last = '';
const wake = async on => { try { if (on) lock = await navigator.wakeLock?.request('screen'); else { await lock?.release(); lock = null; } } catch { /* optional */ } };
export const now = () => ((timer.pausedAt ?? Date.now()) - timer.startAt) / 1000;

export function start(onTick) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) { ctx ??= new AC(); ctx.resume(); }
  Object.assign(timer, { segs: segments(timer.cfg), startAt: Date.now(), pausedAt: null, done: false });
  last = ''; run(onTick);
}
function run(onTick) {
  clearInterval(tick); wake(true);
  tick = setInterval(() => {
    const at = locate(timer.segs, now());
    if (!at) { beep(880, 700); timer.done = true; stop(); onTick(null); return; }
    const mark = `${at.i}:${Math.ceil(at.left)}`;
    if (mark !== last) {
      if (last && +last.split(':')[0] !== at.i) beep(at.seg.k === 'Go' ? 880 : 440, 350);
      else if (at.left <= 3) beep(600, 90);
      last = mark; onTick(at);
    }
  }, 100);
}
export function pause(onTick) {
  if (timer.pausedAt) { timer.startAt += Date.now() - timer.pausedAt; timer.pausedAt = null; ctx?.resume(); run(onTick); }
  else { timer.pausedAt = Date.now(); clearInterval(tick); wake(false); }
}
export function stop() { clearInterval(tick); wake(false); timer.segs = null; timer.pausedAt = null; }
document.addEventListener('visibilitychange', () => { if (!document.hidden && timer.segs && !timer.pausedAt) wake(true); });
