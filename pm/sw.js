// Alcsta Privat Message (APM) — Service Worker v1.0
const CACHE_NAME = 'apm-cache-v1.0';
const OFFLINE_FALLBACK_PAGE = '/pm/';
const STATIC_ASSETS = [
    '/pm/',
    '/pm/index.html',
    '/pm/manifest.json',
    '/pm/favicon.png',
    '/pm/icon-192.png',
    '/pm/icon-512.png'
];

self.addEventListener('install', (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        Promise.all([
            self.clients.claim(),
            caches.keys().then((keys) => {
                return Promise.all(
                    keys.map((key) => {
                        if (key !== CACHE_NAME) {
                            return caches.delete(key);
                        }
                    })
                );
            })
        ])
    );
});

// ⚡ BULLETPROOF OFFLINE SUPPORT HANDLER
self.addEventListener('fetch', (event) => {
    // Only process GET requests
    if (event.request.method !== 'GET') {
        return;
    }

    // Skip API routes
    if (event.request.url.includes('/pm/')) {
        return;
    }

    // 1. NAVIGATION REQUESTS (PWA Offline Detection)
    if (event.request.mode === 'navigate') {
        event.respondWith(
            fetch(event.request).catch(() => {
                return caches.match('/app')
                    .then(res => res || caches.match('/index.html'))
                    .then(res => res || new Response(
                        '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>APM Offline</title></head><body style="background:#060911;color:#fff;text-align:center;padding:50px;font-family:sans-serif;"><h2>Mode Offline</h2><p>Alcsta Privat Message sedang offline.</p></body></html>',
                        { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
                    ));
            })
        );
        return;
    }

    // 2. CODE ASSETS (.js / .css / .json): Network-First so updates land immediately
    const urlPath = new URL(event.request.url).pathname.toLowerCase();
    if (urlPath.endsWith('.js') || urlPath.endsWith('.css') || urlPath.endsWith('.html') || urlPath === '/app' || urlPath === '/manifest.json') {
        event.respondWith(
            fetch(event.request).then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseClone = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                }
                return networkResponse;
            }).catch(() => caches.match(event.request))
        );
        return;
    }

    // 3. STATIC IMAGES / AUDIO: Cache First, Network Fallback
    event.respondWith(
        caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(event.request).then((networkResponse) => {
                if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
                    const responseClone = networkResponse.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                }
                return networkResponse;
            });
        }).catch(() => {
            return caches.match('/favicon.png');
        })
    );
});

// 🔄 BACKGROUND SYNC API
self.addEventListener('sync', (event) => {
    if (event.tag === 'cpm-sync-messages') {
        event.waitUntil(Promise.resolve());
    }
});

// ⏰ PERIODIC BACKGROUND SYNC API
self.addEventListener('periodicsync', (event) => {
    if (event.tag === 'cpm-periodic-check') {
        event.waitUntil(Promise.resolve());
    }
});

// 🔔 NOTIFICATION CLICK HANDLER: Buka chat room member saat notifikasi diklik
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const memberName = event.notification.data ? event.notification.data.memberName : null;

    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if ('focus' in client) {
                    client.postMessage({
                        action: 'OPEN_MEMBER_CHAT',
                        memberName: memberName
                    });
                    return client.focus();
                }
            }
            if (self.clients.openWindow) {
                return self.clients.openWindow('/app');
            }
        })
    );
});

// 🔔 PUSH NOTIFICATION HANDLER (WebPush)
self.addEventListener('push', (event) => {
    let data = { title: 'Convenant Privat Message (CPM)', body: 'Update baru dari member langganan kamu!' };
    try {
        if (event.data) {
            data = event.data.json();
        }
    } catch(e) {
        if (event.data) {
            data.body = event.data.text();
        }
    }
    const options = {
        body: data.body || 'Pesan baru diterima!',
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        vibrate: [200, 100, 200],
        data: data.data || {}
    };
    event.waitUntil(
        self.registration.showNotification(data.title || 'Convenant Privat Message (CPM)', options)
    );
});
