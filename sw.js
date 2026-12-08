// Fonctionnement sans connexion. Changer VERSION après chaque modification.
const VERSION = "terroirs-4";
const FICHIERS = ["./", "index.html", "style.css", "app.js", "geo.js", "donnees-regions.js", "donnees-gout.js", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache:"reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("terroirs-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => e.respondWith(caches.match(e.request, { ignoreSearch:true }).then(r => r || fetch(e.request))));
