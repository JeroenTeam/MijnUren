const V='mijn-uren-b24379b7af',A=["./", "index.html", "config.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "lib/carlito-latin-400-normal.woff2", "lib/carlito-latin-700-normal.woff2", "lib/exceljs.min.js", "lib/firebase-app-compat.js", "lib/firebase-auth-compat.js", "lib/firebase-firestore-compat.js", "lib/jspdf.plugin.autotable.min.js", "lib/jspdf.umd.min.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mijn-uren-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='versie')e.ports[0].postMessage(V)});
/* de pagina zelf: eerst het net (zo is de app altijd de nieuwste), anders de bewaarde versie; de rest uit de bewaarde versie */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 const oud=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode=='navigate'?caches.match('index.html'):undefined));
 if(r.mode=='navigate')e.respondWith(new Promise((ok,no)=>{const t=setTimeout(()=>oud().then(x=>x&&ok(x)),4000);fetch(r,{cache:'no-cache'}).then(x=>{clearTimeout(t);ok(x)},()=>{clearTimeout(t);oud().then(x=>x?ok(x):no(new Error('offline')))})}));
 else e.respondWith(oud().then(x=>x||fetch(r)))});
