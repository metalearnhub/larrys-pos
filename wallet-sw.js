// Keeps the customer's Larry's card page and QR library available with no internet.
const CN='larrys-wallet-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CN).then(c=>Promise.allSettled(['/qrcode.js','/wallet.html','/wallet'].map(u=>fetch(u).then(r=>r.ok&&!r.redirected?c.put(u,r):null)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(q.mode==='navigate'&&/^\/wallet(\.html)?$/.test(u.pathname)){e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected&&r.type==='basic'){const cp=r.clone();caches.open(CN).then(c=>c.put(u.pathname,cp))}return r}).catch(async()=>(await caches.match(u.pathname))||(await caches.match('/wallet'))||(await caches.match('/wallet.html'))||Response.error()));return}
 if(u.pathname==='/qrcode.js')e.respondWith(caches.match('/qrcode.js').then(r=>r||fetch(q).then(r=>{const cp=r.clone();caches.open(CN).then(c=>c.put('/qrcode.js',cp));return r})))});
