/* MANDAI GLOBAL R10 - Legacy Worker Retirement */
'use strict';

self.addEventListener('install', event => {
    event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        await caches.delete('papan-interaktif-v62');
        await self.registration.unregister();
    })());
});

/* No fetch interception. */