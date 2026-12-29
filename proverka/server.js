/* Простой сервер для проверок. Папка сайта: первый аргумент start(). */
const http=require('http'),fs=require('fs'),path=require('path');
const T={html:'text/html; charset=utf-8',js:'text/javascript',webmanifest:'application/manifest+json',png:'image/png',woff2:'font/woff2'};
exports.start=dir=>new Promise(ok=>{const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]).replace(/^\/igra\//,'/');if(u.endsWith('/'))u+='index.html';
const f=path.join(s.dir,path.normalize(u));fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':T[f.split('.').pop()]||'text/plain','cache-control':'max-age=600'});r.end(d)})});
s.dir=dir;s.listen(0,()=>ok({s,url:`http://localhost:${s.address().port}/igra/`}))});
