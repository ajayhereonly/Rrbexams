self.addEventListener("push", event => {
  let payload = {};
  try { payload = event.data ? event.data.json() : {}; }
  catch { payload = { body: event.data ? event.data.text() : "" }; }
  const title = String(payload.title || "RRB Exams").slice(0, 80);
  const options = {
    body: String(payload.body || "There is a new update for your exam preparation.").slice(0, 240),
    data: { url: payload.url || "/" }, tag: payload.tag || "rrb-exams-update",
    renotify: true, timestamp: Date.now()
  };
  if (payload.icon) options.icon = payload.icon;
  if (payload.badge) options.badge = payload.badge;
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const raw = event.notification.data && event.notification.data.url || "/";
  let target;
  try { target = new URL(raw, self.location.origin); if (target.origin !== self.location.origin) target = new URL("/", self.location.origin); }
  catch { target = new URL("/", self.location.origin); }
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const client of windows) {
      if (new URL(client.url).origin === self.location.origin) {
        await client.navigate(target.href);
        return client.focus();
      }
    }
    return self.clients.openWindow(target.href);
  })());
});