/* Offline support: network first, cached copy when offline. Bump VERSION on every publish (it matches APP_META.version).
   Cache names MUST start with this app's PREFIX ("dsm-companion-"): all isaymotion apps share one origin and one
   cache storage, so activate deletes only this app's own old caches and the other study apps keep their offline copies. */
const PREFIX = 'dsm-companion-';
const VERSION = PREFIX + '62.5.2';
const CORE = ['./data/howto.js', './js/tour.js', './js/offline.js', './offline-files.json', 
  './', './index.html', './css/app.css', './css/present.css', './js/app.js', './js/skins.js', './js/study.js', './js/practice.js', './js/present.js', './js/present-pptx.js', './js/assess.js', './js/case.js', './js/listen.js', './js/pdf.js', './js/pdf-fonts.js',
  './data/app-meta.js', './data/changelog.js', './data/hospital.js', './data/strings.js', './data/chapters.js',
  './manifest.webmanifest', './icons/favicon-64.png', './icons/home-icon.png', './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.indexOf(PREFIX) === 0 && k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (/\/isabella-voice(?:-dsm)?\/audio\/.*\.mp3$/.test(req.url)) return;   // voice clips stream straight from the network and are never cached here
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
  );
});
