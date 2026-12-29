/* Работа без интернета. Список FILES пишет sobrat.py, руками его не менять.
   У каждого файла отпечаток: если сайт отдал не ту версию, обновление не ставится и повторится позже. */
/*spisok*/const FILES={
 "index.html": "sha256-xIXKuLB9k8iTQ3MkxiBsDj9LCim14adz6nA+iwVGrD0=",
 "scena.js": "sha256-sSaFSvNbvTKxSbUKrVBgd6C0TMBdN0u/FWlUJiLFYGA=",
 "math.js": "sha256-O+nWqogGxoqp6/da7dtSzWOopGFc0l32LNO61WB1s94=",
 "tech.js": "sha256-c4VRv1cYyvKKbH2Jq97kncJ0tQqLHWnzjO+PoVMaJ+c=",
 "lit.js": "sha256-ISzgXdJYFXXeht/JWhZZAwo4eGIO0XaHtAhI7ml7t5Q=",
 "eng.js": "sha256-+xSbhz2iYffNwtv8NDoej9eHRdNd79z4QG9o4VSIcGM=",
 "hist.js": "sha256-I8p+oxAK/E0KdJRcSYMcmBZ97bxBrtWdDkIZu8xMa+E=",
 "sci.js": "sha256-hemwqHzxsThnbOqXPwZOWV6+W2n6jYWjWzd69djhums=",
 "manifest.webmanifest": "sha256-VgNEoQOJhGBBjZBsh/zpH9iL2vFRgS90+zgG7OWo35I=",
 "shrift/rubik-cyrillic-wght-normal.woff2": "sha256-NfALCRPnB4ILMkzxbgikNiOBXXeiiafP+tNGJuN0ASY=",
 "shrift/rubik-latin-wght-normal.woff2": "sha256-F0WXsxZKhg2hB+jSZPwoD10AZxWMYiVMUpS2OKbi6W8=",
 "znachki/180.png": "sha256-zSZBdVX2BxJ4c3slXN7DPmcfdYLpsTwum0L5/t9+0Mc=",
 "znachki/192.png": "sha256-MQ3HDkU+mHVdLEAEYH+WjZ6bZ0vli2ApCBysFdfzn3U=",
 "znachki/512.png": "sha256-k1f1eC3cEKkrevbf9deBWLSmR3nNBb/ITZ5JfusZ1ug=",
 "znachki/512-maska.png": "sha256-5U/z0mcGFTVYamfckejinWIQU1WX+EXUn0rEntYykIE="
};/*konec*/
const NAME='atlas-'+Object.values(FILES).map(h=>h.slice(7,13)).join('');
const HOME=new URL('index.html',registration.scope).href,ROOT=registration.scope;
addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(NAME);
await Promise.all(Object.entries(FILES).map(async([u,integrity])=>{const r=await fetch(u,{integrity,cache:'reload'});if(!r.ok)throw Error(u);await c.put(u,r)}));
if(!registration.active)await skipWaiting()})()));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('atlas-')&&n!=NAME)await caches.delete(n);await clients.claim()})()));
addEventListener('message',e=>{if(e.data=='obnovit')skipWaiting()});
addEventListener('fetch',e=>{const q=e.request,u=q.url.split(/[?#]/)[0];if(q.method!='GET'||!u.startsWith(ROOT))return;
e.respondWith(caches.open(NAME).then(c=>c.match(u==ROOT?HOME:u)).then(r=>r||fetch(q)))});
