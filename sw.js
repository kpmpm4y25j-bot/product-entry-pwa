const CACHE='product-entry-v6';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png',
  './static/index.e8e070f7.css',
  './static/zxing-browser.min.js',
  './static/js/chunk-vendors.48dadcc4.js',
  './static/js/index.2c09c16f.js',
  './static/js/pages-edit-edit.a3ecaa0e.js',
  './static/js/pages-index-index.61a6d8c8.js'
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('./index.html'))))});

