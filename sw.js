// অ্যাপ অফলাইনেও খোলার জন্য। অনলাইনে থাকলে সবসময় নতুন ফাইল আনা হয়।
const CACHE='bs-v2';
const FILES=['./','index.html','config.js','manifest.webmanifest','logo.jpg','director.jpg','icon-192.png','icon-512.png','favicon.png','favicon.ico'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bs-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return; // বাইরের অনুরোধ (ডাটাবেজ, ফন্ট) ক্যাশ হয় না
  e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))));
});
