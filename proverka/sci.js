/* Проходит оба урока естественных наук верными и неверными ответами на разных экранах.
   node proverka/sci.js [папка с index.html и sci.js] [папка для снимков] [быстро] */
const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs'),path=require('path'),http=require('http');
const ROOT=process.argv[2]||path.join(__dirname,'..'),SHOTS=process.argv[3],QUICK=process.argv[4];
/* пока остров не подключён в index.html, подключаем его только на время проверки */
const INFO=fs.readFileSync(path.join(ROOT,'sci.js'),'utf8').match(/const INFO=\{(.*)\};/)[1];
const server=http.createServer((q,r)=>{let u=q.url.split('?')[0];if(u=='/')u='/index.html';fs.readFile(path.join(ROOT,path.normalize(u)),(e,d)=>{if(e){r.writeHead(404);return r.end()}
if(u=='/index.html'&&!String(d).includes("'sci.js'"))d=String(d).replace(/\{k:'sci',(hash:'nauki',)?/,"{k:'sci',hash:'nauki',file:'sci.js',key:'atlas-sci',"+INFO+",");r.writeHead(200,{'content-type':u.endsWith('.js')?'text/javascript':u.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});r.end(d)})});
server.listen(0,async()=>{const url=`http://localhost:${server.address().port}/`,b=await chromium.launch(),errs=[];
const G=k=>({lep:'c',hl:'c',ris:'c',mak:'c',kas:'c',mol:'b',syr:'b',yai:'b',kur:'b',ryb:'b',yab:'v',mor:'v',ogu:'v',pom:'v',vin:'v'}[k]||'s'),WAY=['rot','glo','pis','zel','ton','tol'];
async function run(w,h,wrong,les,shots,motion){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:motion?'no-preference':'reduce',serviceWorkers:'block',deviceScaleFactor:shots?1.5:1}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;g.setDefaultTimeout(5000);
g.on('pageerror',e=>errs.push(n+': '+e));const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click(),at=(a,v)=>$(`#w [data-${a}="${v}"]`);
const bad=async()=>{assert.equal(await $('.fb').count(),1,n);assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят')};
let k=0;const shot=async s=>{if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les+1}_${String(k).padStart(2,0)}${s}.png`})};
await g.goto(url+'#nauki');await $(`[data-l="${les}"]`).click();
for(;;){assert(++k<30);if(motion)await g.waitForTimeout(350);const T=JSON.parse(await g.evaluate(()=>JSON.stringify(__t())));
const fit=await g.evaluate(()=>{const p=document.getElementById('panel');return[document.documentElement.scrollWidth<=innerWidth,p.scrollWidth<=p.clientWidth,[...p.querySelectorAll('button,b,span,li')].filter(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!='inline').map(e=>e.textContent)]});assert(fit[0]&&fit[1],n+' '+T.t+': шире экрана');assert.deepEqual(fit[2],[],n+' '+T.t);
await shot(T.t);const t=T.t;
if(t=='end')break;if(t=='say'){await $('#w .go').click();continue}
if(t=='rule1'){await click('Другие');await click('Понятно');continue}if(t=='rule2'){for(let i=0;i<6;i++)await click('Следующий');await click('Понятно');continue}
if(t=='scan'){for(const x of T.items)await at('o',x).click();await shot('_ok');await click('Дальше');continue}
if(t=='sort'){for(const [i,x] of T.items.entries()){if(wrong){for(const y of T.bins)if(y.k!=x.k){await at('b',y.k).click();await bad()}if(!i)await shot('_bad')}await at('b',x.k).click()}}
if(t=='sel'){const ok=T.items.filter(x=>T.ok.includes(G(x)));if(wrong){await click('Готово');await bad();for(const x of T.items)if(!ok.includes(x)){await at('o',x).click();await click('Готово');await bad();await at('o',x).click()}await at('o',ok[0]).click();await click('Готово');await bad();await at('o',ok[0]).click()}for(const x of ok)await at('o',x).click();await click('Готово')}
if(t=='water'){if(wrong){await click('Готово');T.k<6&&await bad();for(let i=0;i<9-T.k;i++)await at('d',1).click();await click('Готово');await bad();await at('d',-1).click()}else for(let i=0;i<6-T.k;i++)await at('d',1).click();await click('Готово')}
if(t=='gap'){if(wrong)for(const x of T.opts)if(G(x)!=T.m){await at('o',x).click();await bad()}await at('o',T.opts.find(x=>G(x)==T.m)).click()}
if(t=='chart'){const v=[1,2,3].map(x=>T.a.filter(y=>y==x).length);await at('m',0).click();if(wrong){await click('Столбики');await bad()}for(let i=0;i<3;i++)for(let j=0;j<v[i];j++)await $(`[data-c="${i}"][data-d="1"]`).click();await shot('_a');await click('Столбики');const a=v[1]+v[2];if(wrong)for(const e of await $('[data-n]').all())if(+(await e.innerText())!=a){await e.click();await bad()}await shot('_b');await at('n',a).click()}
if(t=='plate'){const put=async(x,j=1)=>{for(let i=0;i<j;i++)await at('p',x).click()},p=T.pre,cnt=x=>p.filter(y=>y==x).length,ex=async()=>{while(await $('[data-x]').count())await $('[data-x]').last().press('Enter')};const free=8-p.length;
if(wrong){await click('Тарелка');await bad();await put('s',free);await click('Тарелка');await bad();await shot('_bad');await ex();for(const x of ['c','v','b']){await put(x,free);await click('Тарелка');await bad();await ex()}if(!p.length){await put('v',3);await put('c',4);await put('b');await click('Тарелка');await bad();await ex()}}
const need={v:3-cnt('v'),c:2-cnt('c'),b:1-cnt('b')};let f=free;for(const x in need)for(let i=0;i<need[x];i++){await put(x);f--}await put('v',f);await click('Тарелка')}
if(t=='label'){if(wrong){await at('t',0).click();await at('o',0).click();await bad();for(const i of [1,2])await at('t',i).click()}else for(const i of [0,1,2])await at('t',i).click();const m=Math.max(...T.p.map(x=>x.all));if(wrong)for(const [i,x] of T.p.entries())if(x.all<m){await at('o',i).click();await bad()}await shot('_o');await at('o',T.p.findIndex(x=>x.all==m)).click()}
if(t=='work'){if(wrong){await click(T.btn);await bad()}for(let i=0;i<T.need[0];i++)await at('a',0).click();if(wrong){await click(T.btn);await bad()}for(let i=0;i<T.need[1];i++)await at('a',1).click();if(motion)await g.waitForTimeout(400);await shot('_a');await click(T.btn)}
if(t=='absorb'){if(wrong){await at('u',0).press('Enter');await bad();await $('[data-v]').first().press('Enter');await bad()}await click('Добавить');if(motion)await g.waitForTimeout(600);await shot('_a');for(let i=0;i<7;i++)motion?await at('u',i).click():await at('u',i).press('Enter')}
if(t=='body')for(const [i,q] of T.q.entries()){if(wrong)for(const x of WAY)if(x!=q[0]){await at('g',x).locator('rect').click();await bad()}if(!i&&wrong)await shot('_bad');await at('g',q[0]).locator(['rot','glo','zel'].includes(q[0])?'.sh':'rect').click()}
if(t=='path')for(const [i,x] of WAY.entries()){if(wrong){await at('r',T.odd).click();await bad();if(i<5){await at('r',WAY[5]).click();await bad()}if(i==2)await shot('_bad')}await at('r',x).click()}
if(t=='swap'){if(wrong){await click('Проверить');await bad()}const i=T.o.findIndex((x,i)=>x!=WAY[i]);await at('r',i).click();await at('r',T.o.indexOf(WAY[i])).click();await click('Проверить')}
assert.equal(await $('.fb.ok').count(),1,n+' '+JSON.stringify(T));if(motion)await g.waitForTimeout(600);await shot('_ok');await click('Дальше')}
const A=JSON.parse(await g.evaluate(()=>localStorage.getItem('atlas-sci')));assert.equal(A.L[les].d,1);assert.equal(A.L[les].i,15);const s=Object.values(A.L[les].s);assert.equal(s.length,6);assert.equal(s.reduce((x,y)=>x+y[1],0),9);assert.equal(s.reduce((x,y)=>x+y[0],0),wrong?0:9);
if(wrong){await click('Потренировать');assert.notEqual(await g.evaluate(()=>__t().t),'end')}
/* прогресс переживает перезагрузку, уход с острова всё убирает */
if(!QUICK||k<17){await g.reload();if(!wrong){await $('#w .res').waitFor();await click('На карту');await $('.stop.done').waitFor();await shot('_karta');await $('#map').click();await $('#a-map').waitFor();assert.equal(await $('#world *').count(),0)}}
await c.close();console.log('ок',n)}
const jobs=[];for(const [w,h] of QUICK?[[390,844],[360,640]]:[[390,844],[360,640],[720,900],[1100,700]])for(const les of [0,1])for(const wrong of [false,true])jobs.push([w,h,wrong,les,wrong?w==390:w<400,false]);
for(let i=0;i<(QUICK?2:8);i++)jobs.push([390,664,i%4>1,i%2,false,true]);
await Promise.all([1,2,3,4].map(async()=>{while(jobs.length)await run(...jobs.shift())}));
assert.deepEqual(errs,[]);console.log('Оба урока пройдены, ошибок нет');await b.close();server.close()}).on('error',e=>{throw e});
process.on('unhandledRejection',e=>{console.error(e);process.exit(1)});
