// Photos live in IndexedDB because localStorage is capped at about 5 MB.
let dbp;
const db = () => (dbp ??= new Promise((ok, no) => {
  const r = indexedDB.open('crux-photos', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => { dbp = null; no(r.error); };
}));
const run = async (mode, fn) => {
  const d = await db();
  return new Promise((ok, no) => {
    const t = d.transaction('photos', mode), req = fn(t.objectStore('photos'));
    t.oncomplete = () => ok(req?.result);
    t.onerror = t.onabort = () => no(t.error);
  });
};
export const putPhoto = p => run('readwrite', s => s.put(p));
export const getPhoto = id => run('readonly', s => s.get(id));
const keys = () => run('readonly', s => s.getAllKeys());

export async function shrink(file, max = 1400) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.8));
    if (!blob) throw new Error('encode failed');
    return { type: 'image/jpeg', data: await blob.arrayBuffer() };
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
