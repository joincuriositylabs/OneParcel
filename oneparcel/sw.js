// OneParcel's only service worker. It is registered only after the app is installed (see js/nav.js).
// It does one job: when you share text (for example a courier SMS) to the installed app, Android sends it here as a POST.
// This file reads the text on your device and opens the tracker with it after a #, which browsers never send to a server.
// It does not cache anything and does not touch any other request, so pages come straight from the server as normal.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  // an earlier version of the site left saved files behind: clear them
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'POST' || u.pathname !== '/share-target') return;
  e.respondWith((async () => {
    let text = '';
    try {
      const f = await e.request.formData();
      text = [f.get('text'), f.get('url'), f.get('title')].filter(v => typeof v === 'string' && v).join(' ').trim().slice(0, 2000);
    } catch {}
    return Response.redirect(new URL('/track#share=' + encodeURIComponent(text), self.location.origin).href, 303);
  })());
});
