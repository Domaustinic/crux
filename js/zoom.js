// Pinch to zoom and drag to look around, for anything marked data-zoom. The stylesheet reads --k, --x and --y.
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const MAX = 6;
// Never shows space outside the picture.
export const fit = (v, w, h) => { const k = clamp(v.k, 1, MAX); return { k, x: clamp(v.x, w * (1 - k), 0), y: clamp(v.y, h * (1 - k), 0) }; };
// A new zoom that keeps the point under the finger where it is.
export const about = (v, k, px, py, w, h) => { k = clamp(k, 1, MAX); return fit({ k, x: px - ((px - v.x) * k) / v.k, y: py - ((py - v.y) * k) / v.k }, w, h); };
// The place in the picture, 0 to 1, that is in the middle of the box.
export const middle = (v, w, h) => [(w / 2 - v.x) / v.k / w, (h / 2 - v.y) / v.k / h];

const HOME = { k: 1, x: 0, y: 0 };
let page = '', views = new Map();
const size = el => [el.clientWidth, el.clientHeight];
export const viewOf = el => views.get(el.dataset.zoom) || HOME;
export function show(el, v) {
  views.set(el.dataset.zoom, v);
  for (const k of ['k', 'x', 'y']) el.style.setProperty(`--${k}`, k === 'k' ? v.k : `${v[k]}px`);
  el.classList.toggle('near', v.k > 1.01);
}
export const zoomAt = (el, k, px, py) => show(el, about(viewOf(el), k, px, py, ...size(el)));
// Puts one place of the picture in the middle.
export const centreOn = (el, k, fx, fy) => { const [w, h] = size(el); k = clamp(k, 1, MAX); show(el, fit({ k, x: w / 2 - fx * w * k, y: h / 2 - fy * h * k }, w, h)); };
// After a redraw the same page keeps its zoom.
export function mount() {
  if (page !== location.hash) { page = location.hash; views = new Map(); }
  document.querySelectorAll('[data-zoom]').forEach(el => views.has(el.dataset.zoom) && show(el, viewOf(el)));
}

const pts = new Map();
let box = null, from = null, moved = false, still = false;
export const fingers = () => pts.size;
// The click that follows a drag or a pinch is not a tap.
export const swallow = () => { moved = true; };
// While something else follows the finger, the page and the picture stay still.
export const freeze = on => { still = on; };
function begin() {
  const r = box.getBoundingClientRect(), p = [...pts.values()].slice(0, 2).map(q => ({ x: q.x - r.left, y: q.y - r.top }));
  from = { v: viewOf(box), x: p.reduce((a, q) => a + q.x, 0) / p.length, y: p.reduce((a, q) => a + q.y, 0) / p.length, d: p[1] ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) || 1 : 0, r };
}
if (globalThis.addEventListener && globalThis.document?.querySelector) {
  document.addEventListener('pointerdown', e => {
    const el = e.target.closest?.('[data-zoom]');
    if (e.isPrimary) { pts.clear(); moved = false; }
    if (!el || (pts.size && el !== box)) return;
    box = el; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.size > 1) moved = true;
    begin();
  });
  document.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (still && pts.size < 2) return;
    const p = [...pts.values()].slice(0, 2).map(q => ({ x: q.x - from.r.left, y: q.y - from.r.top })), [w, h] = size(box);
    if (p[1]) {
      const x = (p[0].x + p[1].x) / 2, y = (p[0].y + p[1].y) / 2, z = about(from.v, (from.v.k * Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)) / from.d, from.x, from.y, w, h);
      return show(box, fit({ k: z.k, x: z.x + x - from.x, y: z.y + y - from.y }, w, h));
    }
    const dx = p[0].x - from.x, dy = p[0].y - from.y;
    if (from.v.k <= 1 || (!moved && Math.hypot(dx, dy) < 6)) return;
    moved = true; show(box, fit({ k: from.v.k, x: from.v.x + dx, y: from.v.y + dy }, w, h));
  });
  for (const end of ['pointerup', 'pointercancel']) document.addEventListener(end, e => { if (pts.delete(e.pointerId) && pts.size) begin(); });
  document.addEventListener('click', e => { if (moved && e.target.closest?.('[data-zoom]')) { e.stopImmediatePropagation(); e.preventDefault(); } moved = false; }, true);
  // Safari would scroll the page under a pinch without this.
  document.addEventListener('touchmove', e => { const el = e.target.closest?.('[data-zoom]'); if (el && e.cancelable && (still || e.touches.length > 1 || viewOf(el).k > 1)) e.preventDefault(); }, { passive: false });
  // A pinch on a trackpad.
  document.addEventListener('wheel', e => { const el = e.ctrlKey && e.target.closest?.('[data-zoom]'); if (!el) return; e.preventDefault(); const r = el.getBoundingClientRect(); zoomAt(el, viewOf(el).k * Math.exp(-e.deltaY / 100), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
}
