// Service worker de "Atrápame si puedes": permite instalar el juego y jugarlo sin conexión.
// Subí el número de VERSION cuando cambies la lista de archivos base.
const VERSION='v2';
const BASE='atrapame-base-'+VERSION, RUN='atrapame-run-'+VERSION;
const SHELL=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icono.svg','icons/apple-touch-icon.png',
  // Las banderas se guardan de entrada, así están todas aunque se juegue sin conexión.
  ...'es pt fr it ie nl de at cz gr tr gb us ca mx cu pa co pe br ar cl uy jp cn th in ae kr sg vn eg ma za sn tz tn ke au nz'.split(' ').map(k=>`img/banderas/${k}.svg`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(BASE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==BASE&&k!==RUN).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // El juego: primero la red (así llegan las actualizaciones), y si no hay conexión, lo guardado.
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(BASE).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  // Imágenes, fuentes e íconos: primero lo guardado; si no está, se baja y se guarda para la próxima.
  const mismo=u.origin===location.origin, fuente=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(mismo||fuente){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(RUN).then(c=>c.put(r,cp))}return res}).catch(()=>hit)))}
});
