// guarda o app no celular para abrir sem internet; com internet, usa sempre a versão nova
const V='scanner-1cb9e489';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','manifest.json','icone.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('scanner-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,new URL(e.request.url).origin===location.origin?{cache:'no-cache'}:{}).then(r=>{const c=r.clone();if(r.ok||r.type==='opaque')e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
