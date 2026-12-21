const P='guitar-'+new URL(registration.scope).pathname+'|',V=P+'f4025a6e',CORE=['./','index.html','three.min.js','manifest.webmanifest','fonts/fonts.css','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const put=x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put(r,y)))}return x};
 e.respondWith(r.mode=='navigate'?fetch(r).then(put).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))):caches.match(r).then(x=>x||fetch(r).then(put)))});

// build 1797864819

// build 1797864924

// build 1797864943

// build 1797865162

// build 1797865372

// lrc-update 1797866156

// lrc-fix 1797866212

// auto-open-lyrics 1797866329

// remove-lyrics-toggle-btn 1797866568

// remove-lyrics-panel 1797866847
