// next.config.ts prepends the version and the list of compiled client assets.
const prefix = "litbang-shell-";
const name = prefix + self.build.version;
const paths = new Set([
  "/", "/manifest.webmanifest", "/icon.png", "/apple-touch-icon.png",
  "/icon-192.png", "/icon-512.png", "/maskable-512.png",
  "/logo-himaif.webp", "/shin-vollerei.webp", ...self.build.assets,
]);

// All ten hash views, slides and aggregate tables are part of this single shell.
// Only explicit, anonymous, same-origin GETs can enter the cache.
async function populate() {
  const cache = await caches.open(name);
  const requests = Array.from(paths, path => new Request(path, {
    cache: "reload", credentials: "omit", redirect: "error", mode: "same-origin",
  }));
  await cache.addAll(requests);
  const html = await (await cache.match("/")).text();
  const chunks = Array.from(html.matchAll(/(?:src|href)="(\/_next\/static\/[^"?]+\.(?:js|css))/g), m => m[1]);
  if (!chunks.length || chunks.some(path => !paths.has(path))) {
    throw new Error("Offline shell does not match this release");
  }
}

self.addEventListener("install", event => {
  event.waitUntil(populate().then(() => self.skipWaiting()).catch(async error => {
    await caches.delete(name);
    throw error;
  }));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== name)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", event => {
  if (event.data?.type !== "CHECK_OFFLINE" || !event.ports[0]) return;
  event.waitUntil((async () => {
    const reply = state => event.ports[0].postMessage(state);
    try {
      const cache = await caches.open(name);
      const stored = new Set((await cache.keys()).map(req => new URL(req.url).pathname));
      if (Array.from(paths).some(path => !stored.has(path))) {
        if (!event.data.repair) return reply("failed");
        await populate();
      }
      reply(event.data.chunks.every(path => paths.has(path)) ? "ready" : "reload");
    } catch {
      reply("failed");
    }
  })());
});

async function navigate(request) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    // Prefer the latest online HTML. Never overwrite the complete offline release.
    const response = await fetch(request, {signal: controller.signal, cache: "no-cache"});
    if (response.status < 500) return response;
  } catch {
    // Offline, or the network timed out.
  } finally {
    clearTimeout(timer);
  }
  return (await caches.match("/", {cacheName: name, ignoreVary: true})) || Response.error();
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || !paths.has(url.pathname)) return;
  if (url.pathname === "/") {
    if (request.mode === "navigate") event.respondWith(navigate(request));
    return;
  }
  event.respondWith(caches.match(url.pathname, {cacheName: name, ignoreVary: true})
    .then(hit => hit || fetch(request)));
});
