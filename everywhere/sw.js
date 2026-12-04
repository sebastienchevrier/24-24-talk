// 24/24 ONE WORLD a déménagé sur https://oneworld2424.github.io/ : ce service efface l'ancien cache et se retire.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil((async function () {
    try { var ks = await caches.keys(); await Promise.all(ks.map(function (k) { return caches.delete(k); })); } catch (x) {}
    try { await self.registration.unregister(); } catch (x) {}
    try {
      var cs = await self.clients.matchAll({ type: "window" });
      cs.forEach(function (c) {
        var u = new URL(c.url);
        var p = u.pathname.replace(/^\/24-24-talk(?=\/|$)/, "") || "/";
        c.navigate("https://oneworld2424.github.io" + p + u.search + u.hash);
      });
    } catch (x) {}
  })());
});
