const CACHE = 'liquidledger-pro-v2';
const APP_SHELL = [
  './','index.html','transactions.html','wallets.html','budgets.html','goals.html','bills.html','subscriptions.html','analytics.html','reports.html','backup-sync.html','profile.html','settings.html',
  'css/shared/reset.css','css/shared/universe.css','css/shared/shell.css','css/shared/components.css','css/shared/responsive.css',
  'js/core/constants.js','js/core/helpers.js','js/core/formatter.js','js/core/seed-data.js','js/core/storage-manager.js','js/core/repositories.js','js/core/analytics-engine.js','js/core/crypto-manager.js','js/core/backup-manager.js','js/core/drive-auth-manager.js','js/core/drive-backup-manager.js','js/core/drive-sync-service.js','js/core/shell.js'
];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', event => { if(event.request.method !== 'GET') return; event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(res => { const copy=res.clone(); caches.open(CACHE).then(cache=>cache.put(event.request, copy)); return res; }).catch(()=>caches.match('index.html')))); });
