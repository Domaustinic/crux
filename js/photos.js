// Photos live in IndexedDB because localStorage is capped at about 5 MB. Videos get a database
// of their own, so an older version of the app can still open the photos.
const store = (name, key) => {
  let dbp;
  const db = () => (dbp ??= new Promise((ok, no) => {
    const r = indexedDB.open(name, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(key, { keyPath: 'id' });
    r.onsuccess = () => ok(r.result);
    r.onerror = () => { dbp = null; no(r.error); };
  }));
  return async (mode, fn) => {
    const d = await db();
    return new Promise((ok, no) => {
      const t = d.transaction(key, mode), req = fn(t.objectStore(key));
      t.oncomplete = () => ok(req?.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  };
};
const run = store('crux-photos', 'photos'), runVideo = store('crux-videos', 'videos');
// Safety copies of the log, by day. 'before' is the log as it was before the last restore.
const runCopy = store('crux-copies', 'copies');
export const KEEP = 7;
export const copies = async () => (await runCopy('readonly', s => s.getAll())).sort((a, b) => b.at - a.at);
export async function putCopy(c) {
  await runCopy('readwrite', s => s.put(c));
  for (const x of (await copies()).filter(x => x.id !== 'before').slice(KEEP)) await runCopy('readwrite', s => s.delete(x.id));
}
export const dropCopies = () => runCopy('readwrite', s => s.clear());
export const putPhoto = p => run('readwrite', s => s.put(p));
export const getPhoto = id => run('readonly', s => s.get(id));
const keys = () => run('readonly', s => s.getAllKeys());

export async function jpeg(src, w, h, max = 1400) {
  const k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.8));
  if (!blob) throw new Error('encode failed');
  return { type: 'image/jpeg', data: await blob.arrayBuffer() };
}
export async function shrink(file, max) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return await jpeg(img, img.naturalWidth, img.naturalHeight, max);
  } finally { URL.revokeObjectURL(url); }
}

const urls = new Map();
export async function photoURL(id) {
  if (urls.has(id)) return urls.get(id);
  const p = await getPhoto(id);
  if (!p) return null;
  const u = URL.createObjectURL(new Blob([p.data], { type: p.type }));
  urls.set(id, u);
  return u;
}
// Deleting a climb only unlinks its photos, so Undo works. They are swept here, at launch.
export async function sweep(keep) {
  for (const k of await keys()) if (!keep.has(k)) await run('readwrite', s => s.delete(k));
}
export async function exportPhotos(ids) {
  const out = [];
  for (const id of ids) {
    const p = await getPhoto(id);
    if (!p) continue;
    const b = new Uint8Array(p.data);
    let s = '';
    for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000));
    out.push({ id, type: p.type, b64: btoa(s) });
  }
  return out;
}
export async function importPhotos(list) {
  for (const p of Array.isArray(list) ? list : []) {
    if (typeof p?.id !== 'string' || !/^[\w-]{1,80}$/.test(p.id) || typeof p.b64 !== 'string') continue;
    const s = atob(p.b64);
    await putPhoto({ id: p.id, type: 'image/jpeg', data: Uint8Array.from(s, c => c.charCodeAt(0)).buffer });
  }
}

/* Videos are kept as they are: a web app on iPhone has no dependable way to shrink them. */
export const MAX_SECS = 60;
export const isVideo = f => f.type.startsWith('video/') || (!f.type && /\.(mov|mp4|m4v)$/i.test(f.name));
export const getVideo = id => runVideo('readonly', s => s.get(id)).then(v => v?.blob);
export const dropVideo = id => runVideo('readwrite', s => s.delete(id));
export async function sweepVideos(keep) {
  for (const k of await runVideo('readonly', s => s.getAllKeys())) if (!keep.has(k)) await dropVideo(k);
}
const event = (el, name) => new Promise((ok, no) => {
  const t = setTimeout(() => no(new Error('timeout')), 15000), end = f => () => { clearTimeout(t); f(); };
  el.addEventListener(name, end(ok), { once: true });
  el.addEventListener('error', end(() => no(new Error('unreadable'))), { once: true });
});
// Saves the clip and a still. Throws an Error whose message can be shown as it is.
export async function addVideo(file, id, stillId) {
  const url = URL.createObjectURL(file), v = document.createElement('video');
  let secs, still = null;
  try {
    Object.assign(v, { muted: true, playsInline: true, preload: 'auto' });
    const ready = event(v, 'loadedmetadata');
    v.src = url; v.load();
    await ready.catch(() => { throw new Error('That video could not be read'); });
    secs = v.duration;
    if (!Number.isFinite(secs)) throw new Error('That video could not be read');
    if (secs >= MAX_SECS + 1) throw new Error(`Videos can be up to ${MAX_SECS} seconds. Trim it in Photos, then add it again.`);
    // A clip without a still is better than no clip, so a failure here is not fatal.
    try {
      // A finished seek does not mean the frame is drawn yet, and copying too early gives a black still.
      const at = event(v, 'seeked'), drawn = new Promise(ok => { v.requestVideoFrameCallback?.(ok); setTimeout(ok, 1500); });
      v.currentTime = Math.min(1, secs / 2);
      await at;
      if (v.readyState < 2) await event(v, 'loadeddata');
      await drawn;
      still = await jpeg(v, v.videoWidth, v.videoHeight);
    } catch { still = null; }
  } finally { v.removeAttribute('src'); v.load(); URL.revokeObjectURL(url); }
  try {
    await runVideo('readwrite', s => s.put({ id, blob: file }));
    if (still) await putPhoto({ id: stillId, ...still });
  } catch {
    await dropVideo(id).catch(() => {});
    throw new Error('Not enough space for that video. Delete clips in Settings, or free up space on this phone.');
  }
  return { id, secs: Math.round(secs), size: file.size, still: still && stillId };
}
