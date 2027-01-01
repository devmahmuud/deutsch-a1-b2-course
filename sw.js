/* ESATI BD Deutsch A1–B2 — Network-First Auto-Updating Offline Service Worker
 * Online: always fetches newest build immediately & updates offline cache.
 * Offline / Airplane mode: serves full cached A1–B2 + Word Inspector + Anki FSRS-5 seamlessly.
 * Never intercepts cross-origin APIs (e.g. https://api.github.com for Private Gist sync). */
const BUILD_ID = "20270101-122110";
const CACHE_NAME = "deutsch-course-offline-" + BUILD_ID;
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/config.js",
  "./assets/course.css",
  "./assets/exam-studio.css",
  "./assets/wi-fsrs.css",
  "./assets/wi-fsrs.bundle.js",
  "./assets/speaking-a1.js",
  "./assets/speaking-a2.js",
  "./assets/speaking-b1.js",
  "./assets/exam-data-a1.js",
  "./assets/exam-data-a2.js",
  "./assets/exam-data-b1.js",
  "./assets/ausbildung-interview.js",
  "./assets/exam-studio.js",
  "./assets/course.js",
  "./assets/icon.svg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/lexicon/core.json",
  "./assets/lexicon/a1.json",
  "./assets/lexicon/esati-a1-b2.json",
  "./assets/lexicon/lexicon-bundle.js",
  "./courses/a1.js",
  "./courses/a2.js",
  "./courses/b1.js",
  "./courses/b2.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS.map(u => new Request(u, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fetchWithTimeout(request, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    fetch(request, { cache: "no-cache" }).then(res => {
      clearTimeout(timer);
      resolve(res);
    }, err => {
      clearTimeout(timer);
      reject(err);
    });
  });
}

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isNav = event.request.mode === "navigate";
  const matchOpts = isNav ? { ignoreSearch: true } : undefined;

  // Network-First: pulls newest updates immediately when online; instant offline fallback when offline!
  event.respondWith(
    fetchWithTimeout(event.request, 4000)
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request, matchOpts).then(cached => cached || (isNav ? caches.match("./index.html") : undefined)))
  );
});
