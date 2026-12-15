const C='termo-v4',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','flasher/TelinkMiFlasher.html','flasher/core.js','flasher/styles.css','flasher/firmware.json','flasher/bin/BTE_v59.bin','flasher/bin/Original/Original_OTA_Xiaomi_MJWSD05MMC_en_2.0.0_0005.bin'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(m=>{const n=fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>m);return m||n}))});
