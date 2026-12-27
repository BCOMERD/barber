// Shows a booking notice while the page is closed. It keeps no files, so the page is always the newest one.
self.addEventListener('push', (e) => {
  let d = {}; try { d = e.data.json() } catch {}
  e.waitUntil(self.registration.showNotification(d.title || 'barber', { body: d.body || '', tag: d.tag, icon: '../icon-192.png', dir: d.rtl ? 'rtl' : 'ltr', data: d.page === './dashboard.html' ? d.page : './' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL(e.notification.data, self.registration.scope), same = (c) => new URL(c.url).pathname.replace(/index\.html$/, '') === url.pathname;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => { const c = l.find(same); return c ? c.focus() : self.clients.openWindow(url.href) }));
});
