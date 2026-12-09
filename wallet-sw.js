// Keeps the customer's Larry's card page and QR library available with no internet.
const CN='larrys-wallet-v2',BASE=new URL('./',self.location).pathname,Q=BASE+'qrcode.js',WH=BASE+'wallet.html',WP=BASE+'wallet';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CN).then(c=>Promise.allSettled([Q,WH,WP].map(u=>fetch(u).then(r=>r.ok&&!r.redirected?c.put(u,r):null)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CN&&k.startsWith('larrys-wallet')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 if(q.mode==='navigate'&&(u.pathname===WH||u.pathname===WP)){e.respondWith(fetch(q).then(r=>{if(r.ok&&!r.redirected&&r.type==='basic'){const cp=r.clone();caches.open(CN).then(c=>c.put(u.pathname,cp))}return r}).catch(async()=>(await caches.match(u.pathname))||(await caches.match(WP))||(await caches.match(WH))||Response.error()));return}
 if(u.pathname===Q)e.respondWith(caches.match(Q).then(r=>r||fetch(q).then(r=>{const cp=r.clone();caches.open(CN).then(c=>c.put(Q,cp));return r})))});
