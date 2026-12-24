const C='ai2026-v12';
const F=["./", "index.html", "manifest.webmanifest", "bg-dark.webp", "bg-light.webp", "bg-tool.webp", "icon-180.png", "icon-192.png", "icon-512.png", "favicon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  const isPage=e.request.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('index.html');
  if(isPage){
    e.respondWith(fetch(e.request).then(r=>{
      const copy=r.clone();
      caches.open(C).then(c=>c.put('index.html',copy));
      return r;
    }).catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
