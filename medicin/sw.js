// Medicinlogg: shows the dose reminders sent by the server. No caching.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = {}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Medicinlogg', {
    body: d.body || '', tag: d.tag || 'med', renotify: true, requireInteraction: true,
    vibrate: [400, 150, 400, 150, 800],
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.includes('/medicin/'));
    return open ? open.focus() : self.clients.openWindow(self.registration.scope);
  }));
});
