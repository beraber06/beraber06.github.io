/* Ev Dershanem — çevrimdışı açılış. Yalnızca adı 'evd-' ile başlayan önbelleklere dokunur. Önce internetten dener, olmazsa önbellekten açar. */
const V='evd-8a3a1f3c6c';
const CORE=["./", "index.html", "fb.js", "config.js", "content.json", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png", "favicon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('evd-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const SCOPE=new URL('./',self.location).pathname;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE))return;
  const key=r.mode==='navigate'?'index.html':(u.pathname.endsWith('/content.json')?'content.json':r);
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp));}return res;}).catch(()=>caches.match(key).then(m=>m||caches.match(r))));
});
