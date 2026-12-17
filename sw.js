const name='vocal-practice-v1', base=self.registration.scope;
const files=['./','./manifest.webmanifest','./icon.png','./small.png'].map(s=>new URL(s,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';
 const key=url.href===base+'index.html'?base:url.href;
 if(!files.includes(key))return;
 e.respondWith(caches.open(name).then(async c=>{
  const item=await c.match(key);
  if(item)return item;
  const fresh=await fetch(e.request);
  if(fresh.ok)await c.put(key,fresh.clone());
  return fresh;
 }));
});
