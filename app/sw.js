// เก็บโปรแกรมไว้ในเครื่องเพื่อเปิดได้โดยไม่มีอินเทอร์เน็ต รุ่นใหม่เริ่มใช้เมื่อปิดแอปแล้วเปิดใหม่
const C='duodeck-1.20.0',F=['./','activate.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('duodeck-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;e.respondWith(caches.open(C).then(c=>c.match(u.pathname.endsWith('/index.html')?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
