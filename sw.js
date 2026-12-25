// Keeps the app opening without a connection. Always tries the network first, so updates show up right away. Never sees conversations.
const CACHE="alex-23",FILES=["./","manifest.webmanifest","alex2-192.png","alex2-512.png","alex2-180.png","alex.webp"];
addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("alex-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||/\.m4a$/.test(new URL(e.request.url).pathname))return;   // recordings are fetched by the player itself
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&!new URL(e.request.url).search){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==="navigate"?caches.match("./"):Response.error()))))});

// A reminder from Keya. The phone unlocks the text; Apple and Google cannot read it.
addEventListener("push",e=>{let m={};try{m=e.data.json()}catch{}e.waitUntil(registration.showNotification(m.title||"Keya",{body:m.body||"You have a reminder.",tag:m.tag,icon:"alex2-192.png"}))});
addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(c=>c[0]?c[0].focus():clients.openWindow("./")))});
