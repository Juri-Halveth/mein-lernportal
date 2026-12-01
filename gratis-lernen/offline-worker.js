// Retire the earlier installation when a browser next checks for a worker
// update. Persistent learner data remain available to the local transfer page.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  const scope=new URL(self.registration.scope);
  if(!/^\/(?:lernstudio|mein-lernportal)\/(?:gratis-lernen\/)?$/.test(scope.pathname))return;
  const prefix="gratis-lernen:edition:v1:"+encodeURIComponent(scope.href)+":";
  for(const key of await caches.keys())if(key.startsWith(prefix))await caches.delete(key);
  await self.clients.claim();
  await self.registration.unregister();
})()));
