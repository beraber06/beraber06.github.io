/* BİLSEM 2. Sınıf Hazırlık — çevrimdışı çalışma. Yalnızca 'bilsem-' ile başlayan önbelleklere dokunur. */
const V='bilsem-93d32d572d';
const CORE=["./", "index.html", "manifest.webmanifest", "favicon.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-700-normal.woff2", "fonts/baloo-2-latin-800-normal.woff2", "fonts/baloo-2-latin-ext-600-normal.woff2", "fonts/baloo-2-latin-ext-700-normal.woff2", "fonts/baloo-2-latin-ext-800-normal.woff2", "fonts/nunito-latin-500-normal.woff2", "fonts/nunito-latin-700-normal.woff2", "fonts/nunito-latin-800-normal.woff2", "fonts/nunito-latin-ext-500-normal.woff2", "fonts/nunito-latin-ext-700-normal.woff2", "fonts/nunito-latin-ext-800-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bilsem-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const SCOPE=new URL('./',self.location).pathname;
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin||!u.pathname.startsWith(SCOPE))return;
  if(r.mode==='navigate'){
    e.respondWith(Promise.race([
      fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error('yavaş')),3500))
    ]).catch(()=>caches.match('index.html',{ignoreSearch:true}).then(m=>m||fetch(r))));
    return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
