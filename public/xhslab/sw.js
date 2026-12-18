const id='desk-online-'+'1797563720541',files=["./app.webmanifest","./index.html","./k-180.png","./k-192.png","./k-32.png","./k-512.png","./theme.js","./xhs-lab-extension.zip","./assets/Reviews-CEaWci-7.js","./assets/Schedule-Cwt71uF-.js","./assets/Styles-sHpCJEyJ.js","./assets/catalog-C4pjNZnz.js","./assets/index-Bb6FH5Up.css","./assets/index-DzynRYzs.js","./assets/zip.worker-D8sGKHkb.js","./extension/index.html","./sample/1464822759023-fed622ff2c3b.jpg","./sample/1483985988355-763728e1935b.jpg","./sample/1495474472287-4d71bcdd2085.jpg","./sample/1497215728101-856f4ea42174.jpg","./sample/1497366754035-f200968a6e72.jpg","./sample/1516035069371-29a1b244cc32.jpg","./sample/1541701494587-cb58502866ab.jpg","./sample/1600210492486-724fe5c67fb0.jpg","./sample/1602143407151-7111542de6e8.jpg"];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(id);
  // A new cache can otherwise inherit a still-fresh HTML response from an older build.
  await cache.addAll(files.map(path => new Request(path, {cache: 'reload'})));
  const page = await cache.match('./index.html', {ignoreVary: true});
  const html = await page.text();
  if (!files.filter(path => path.startsWith('./assets/index-')).every(path => html.includes(path))) {
    await caches.delete(id);
    throw new Error('Precached entry page does not match this build');
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('desk-online-')&&k!==id).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(id).then(async c=>await c.match(e.request.mode==='navigate'?(new URL(e.request.url).pathname.endsWith('/extension/')?'./extension/index.html':'./index.html'):e.request.url,{ignoreVary:true})||fetch(e.request)))})