// Offline copy of the site. Registered only after a student presses the download button on the home page.
// Pages and question files: network first, saved copy when there is no (or very slow) connection. Pictures: saved copy first.
const CACHE = "medq-offline-v1", FONTS = "medq-fonts-v1", WAIT = 3500;
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
async function live(req, key) {
  const c = await caches.open(CACHE), old = await c.match(key);
  const net = fetch(req).then(async r => { if (r.ok && old) await c.put(key, r.clone()); return r; });
  if (!old) return net;
  net.catch(() => {});
  try {
    const r = await Promise.race([net, new Promise((_, no) => setTimeout(() => no(new Error("slow")), WAIT))]);
    return r.ok ? r : old;
  } catch (e) { return old; }
}
async function saved(req, name) {
  const c = await caches.open(name), hit = await c.match(req.url);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok && name === FONTS) await c.put(req.url, r.clone());
  return r;
}
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET") return;
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") { e.respondWith(saved(q, FONTS)); return; }
  if (u.origin !== self.location.origin) return;
  const root = new URL("./", self.location).href;
  if (q.mode === "navigate") { if (u.href.split(/[?#]/)[0].replace(/index\.html$/, "") === root) e.respondWith(live(q, root)); }
  else if (/\/(questions|histo-practical|anat-practical)\.json$/.test(u.pathname)) e.respondWith(live(q, u.origin + u.pathname));
  else if (u.pathname.includes("/img/")) e.respondWith(saved(q, CACHE));
});
