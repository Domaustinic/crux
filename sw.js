// Bump VERSION with every release, here and in js/app.js. The new copy installs in the background
// and takes over when the user taps Reload, or the next time the app is opened.
const VERSION = 'crux-1.3.0';
const FILES = ['./', 'index.html', 'styles.css', 'manifest.webmanifest',
  'js/app.js', 'js/theme.js', 'js/store.js', 'js/photos.js', 'js/grades.js', 'js/dates.js', 'js/plan.js', 'js/coach.js', 'js/library.js', 'js/dictionary.js', 'js/injuries.js', 'js/profile.js', 'js/rules.js', 'js/warmup.js', 'js/charts.js', 'js/timer.js', 'js/import.js', 'js/clips.js', 'js/zoom.js', 'js/samples.js', 'js/text.js', 'js/name.js',
  'img/rock.webp', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('message', e => { if (e.data === 'update') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('crux-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(hit =>
    hit || fetch(e.request).catch(async err => {
      if (e.request.mode === 'navigate') return (await caches.open(VERSION)).match('./');
      throw err;
    })));
});
