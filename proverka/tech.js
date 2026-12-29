/* Проходит оба урока технологии верными и неверными ответами на разных экранах.
   node proverka/tech.js [папка для снимков]. Остров открывается отдельно, без index.html: Zvuk заменён заглушкой. */
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),fs=require('fs');const SHOTS=process.argv[2];
const F=[path.join(__dirname,'../tech.js'),path.join(__dirname,'../../tech.js')].find(f=>fs.existsSync(f)),KEY='atlas-tech';
/* стили и шрифт берём настоящие, с главного экрана: от ширины букв зависят переносы */
const ROOT=path.dirname(F),STYLE=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
const PAGE=`<!DOCTYPE html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>${STYLE}</style><div id="world"></div><script>const Miry={},Zvuk=new Proxy({on:false},{get:(o,k)=>k=='on'?false:()=>{}});</script><script src="/tech.js"></script><script>let out=0;const go=(o={})=>Miry.tech.mount(document.getElementById('world'),{...o,exit(){out++}});go(location.hash?{go:'last'}:{})</script></html>`;
(async()=>{const s=require('http').createServer((q,r)=>{if(q.url.startsWith('/shrift/'))return r.end(fs.readFileSync(path.join(ROOT,'shrift',path.basename(q.url))));r.setHeader('content-type',q.url=='/tech.js'?'text/javascript':'text/html; charset=utf-8');r.end(q.url=='/tech.js'?fs.readFileSync(F):PAGE)});await new Promise(r=>s.listen(0,r));
const url=`http://localhost:${s.address().port}/`,b=await chromium.launch(),errs=[],seen={};
async function run(w,h,wrong,les,shots,motion='reduce'){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:motion,deviceScaleFactor:shots?1.5:1}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;g.setDefaultTimeout(8000);
g.on('pageerror',e=>errs.push(n+': '+e.stack));g.on('request',r=>{if(!r.url().startsWith(url))errs.push('чужой адрес '+r.url())});
const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click(),o_=i=>$(`[data-o="${i}"]`).click();
let k=0;const snap=async t=>{/* экран въезжает сбоку четверть секунды, мерим после */await g.evaluate(()=>{const e=document.getElementById('in');return e&&Promise.all(e.getAnimations().map(a=>a.finished.catch(()=>{})))});const wide=await g.evaluate(()=>[document.documentElement,document.getElementById('panel'),...document.querySelectorAll('#panel button,#panel p,#panel h2')].filter(e=>e&&e.offsetParent!==null&&e.scrollWidth>e.clientWidth+1).map(e=>e.innerText.slice(0,40)));if(wide.length)errs.push(n+' '+t+' не помещается: '+wide.join(' / '));if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les+1}_${String(k).padStart(2,0)}${t}.png`})};
const bad=async()=>{await $('.fb').waitFor();assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят');const t=await $('.fb').innerText();assert(!/undefined|NaN|null/.test(t),t);await snap(cur+'_no')};
const slide=v=>$('#w input').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))},v);let cur='';
const solveOne=async(T)=>{const t=T.t;
if(t=='cal'){if(wrong){await click('Прочитать');await bad()}await slide(T.m=='in'?99:0);assert.equal(+await $('#w input').inputValue(),T.v);await click('Прочитать')}
if(t=='use')for(const j of ['pil','shl','dre']){if(wrong){await $(`[data-k="${j=='pil'?'dre':'pil'}"]`).click();await bad()}await $(`[data-k="${j}"]:enabled`).click();await g.waitForTimeout(motion=='reduce'?60:1000)}
if(t=='job'){if(wrong){for(const [i,x] of T.o.entries())if(x!=T.k){await o_(i);await click('Взять');await bad()}}await o_(T.o.indexOf(T.k));await click('Взять')}
if(t=='fit'){assert.equal(T.o.filter(o=>o[1]).length,1);for(const o of T.o){const d=Math.round((T.hole-o[0])*10);assert.equal(d>=1&&d<=3,!!o[1])}if(wrong)for(const [i,x] of T.o.entries())if(!x[1]){await o_(i);await click('Вставить');await bad()}await o_(T.o.findIndex(x=>x[1]));await click('Вставить')}
if(t=='ang'){assert.notEqual(T.a,T.tgt);if(wrong){await click('Закрепить');await bad()}await slide(T.tgt);await click('Закрепить')}
if(t=='code'){if(wrong){for(let y=0;y<4;y++)for(let x=0;x<5;x++)if(T.r[y][x]=='0')await $(`[data-y="${y}"][data-x="${x}"]`).click();await click('Готово');await bad();for(let y=0;y<4;y++)for(let x=0;x<5;x++)if(T.r[y][x]=='0')await $(`[data-y="${y}"][data-x="${x}"]`).click()}
for(let y=3;y>=0;y--){for(let x=0;x<5;x++)if(T.r[y][x]=='1')await $(`[data-y="${y}"][data-x="${x}"]`).click();if(wrong&&y){await click('Готово');await bad()}}await click('Готово')}
if(t=='err'){const [y,x]=T.bad,p=(y,x)=>$(`[data-y="${y}"][data-x="${x}"]`).click();if(wrong){await click('Запустить');await bad();await p((y+1)%4,x);await click('Запустить');await bad();await p((y+1)%4,x)}await p(y,x);await click('Запустить')}
if(t=='chain'){const m=T.s.length;if(wrong){for(let i=m-1;i>=0;i--)await o_(i);await click('Начать');await bad();await o_(0);await click('Начать');await bad();await o_(0)}for(let i=0;i<m;i++)await o_(i);await click('Начать')}
if(t=='bot'){const d=x=>$(`[data-d="${x}"]`).click();if(wrong){/* врезаемся в край */const e=T.s[1]==0?'U':T.s[1]==3?'D':T.s[0]==0?'L':T.s[0]==4?'R':null;if(e){await d(e);await click('Пуск');await bad();await click('Стереть')}await d(T.sol[0]);if(T.sol.length>1){await click('Пуск');await bad()}await click('Стереть')}for(const x of T.sol)await d(x);await snap('bot_put');await click('Пуск')}
if(t=='wall'){if(wrong)for(const i of [T.bad?0:1,2,3]){await $(`[data-g="${i}"]`).click();await click('Пустить');await bad();await g.waitForTimeout(30)}await $(`[data-g="${T.bad?1:0}"]`).click();await click('Пустить')}
if(t=='fix'){if(wrong)for(const p of ['side','main','filt','whee','eyes','cont'])if(p!=T.k){await $(`[data-p="${p}"]`).click();await click('Почистить');await bad()}await $(`[data-p="${T.k}"]`).click();await click('Почистить')}
if(t=='tab'){if(T.two)T.rows.forEach((r,i)=>assert.equal(T.two.every(([c,v,k])=>(r[c]-v)*k>=0),i==T.ok,JSON.stringify(T)));if(wrong)for(const i of T.rows.keys())if(i!=T.ok){await o_(i);await click('Включить');await bad()}await o_(T.ok);await click('Включить')}
if(t=='btu'){if(wrong)for(const i of [0,1,2,3])if(i!=T.ok){await o_(i);await click('Повесить');await bad()}await o_(T.ok);await click('Повесить')}
if(t=='voz'){const ks=['con','teplo','uvl','osu'];if(wrong)for(const i of ks.keys())if(ks[i]!=T.k){await o_(i);await click('Включить');await bad();await g.waitForTimeout(40)}await o_(ks.indexOf(T.k));await click('Включить')}
if(t=='inv'){const wait=()=>click('Прошло'),d=q=>$(`[data-q="${q}"]`).click();if(wrong){for(let i=0;i<9&&!await $('.fb').count();i++)await wait();await bad();for(let i=0;i<6;i++)await d(1);for(let i=0;i<9&&!await $('.fb').count();i++)await wait();await bad()}
let t=T.go,p=0,ph=0,hold=0;for(let i=0;i<20&&hold<3;i++){const need=Math.max(0,Math.min(6,T.c[ph]+t-24));while(p<need){await d(1);p++}while(p>need){await d(-1);p--}await wait();t+=T.c[ph]-p;hold=t==24?hold+1:0;if(hold==1&&T.c.length>ph+1)ph++}}
if(t=='logs'){for(const [i,d] of T.o.entries()){const g_=d<14?0:d<25?1:2;await $('#ct').filter({hasText:`Бревно ${i+1} из`}).waitFor();if(wrong){await o_((g_+1)%3);await bad()}await o_(g_)}}
if(t=='kant'){const c=x=>$(`[data-c="${x}"]`).focus().then(()=>g.keyboard.press('Enter')),K={four:'lrtb',two:'tb',half:'h',quar:'vh',slab:'r'};if(wrong)for(const w of {four:['lr','vh'],two:['lt','lrtb','v'],half:['l','vh'],quar:['v','lr'],slab:['v','lr']}[T.g]){for(const x of w)await c(x);await click('Готово');await bad();await click('Новое')}for(const x of K[T.g])await c(x);await snap('kant_put');await click('Готово')}
if(t=='glue'){if(wrong){await click('Склеить');await bad()}for(const [i,v] of T.d.entries())if(v!=i%2)await o_(i);await click('Склеить')}
if(t=='mat'){if(wrong)for(const [i,x] of T.o.entries())if(x!=T.k){await o_(i);await click('Взять');await bad()}await o_(T.o.indexOf(T.k));await click('Взять')}
if(t=='lay'){let on=0;const set=async m=>{for(const i of T.p.keys())if((on^m)>>i&1)await o_(i);on=m};const sum=m=>T.p.reduce((a,v,i)=>a+(m>>i&1?v:0),0);let best=[];for(let m=1;m<1<<T.p.length;m++){if(T.L-sum(m)==T.best)best.push(m)}assert.deepEqual(best,[T.m]);if(wrong){await set((1<<T.p.length)-1);await click('Распилить');await bad();await set(T.m&-T.m);await click('Распилить');await bad()}await set(T.m);await click('Распилить')}
if(t=='nail'){const v=T.o.map(o=>o[1]*T.q),k=v.indexOf(Math.max(...v)),hit=async n=>{for(const i of [0,1,2])for(let j=0;j<n;j++)await $(`[data-n="${i}"]`).click({position:{x:20,y:60}})};if(wrong){await click('Выбрать');await bad()}await hit(3);if(wrong)for(const i of [0,1,2])if(i!=k){await o_(i);await click('Выбрать');await bad()}await o_(k);await click('Выбрать')}
if(t=='bend'){if(wrong){await o_(0);await click('Взять');await bad()}await click('Повесить');await snap('bend_put');await click('Снять');if(wrong)for(const i of [0,1,2])if(T.o[i]!=T.q){await o_(i);await click('Взять');await bad()}await o_(T.o.indexOf(T.q));await click('Взять')}
if(t=='pair'){const A=i=>$(`[data-a="${i}"]`).click(),B=i=>$(`[data-b="${i}"]`).click();if(wrong){await B(0);await bad();await A(0);await B(1);await bad()}for(const i of T.p.keys()){await A(i);await B(i)}}
if(t=='wet'){assert.equal(T.w/T.m*100,T.p);for(let i=0;i<4;i++)await click('Сушить');if(wrong)for(const [i,v] of T.o.entries())if(v!=T.p){await o_(i);await click('Записать');await bad()}await o_(T.o.indexOf(T.p));await click('Записать')}
if(t=='shr'){if(wrong){await click('Отпилить');await bad();await slide(T.w+8);await click('Отпилить');await bad()}await slide(T.w);await click('Отпилить')}
if(t=='dens'){T.o.forEach((o,i)=>assert(Math.abs(o[1]/o[0]-T.d[i])<1e-9));if(wrong)for(const i of [0,1,2])if(i!=T.k){await o_(i);await click('Опустить');await bad()}await o_(T.k);await click('Опустить')}
await $('.fb.ok').waitFor();const f=await $('.fb').innerText();assert(!/undefined|NaN|null/.test(f),f)};
const get=()=>g.evaluate(()=>JSON.parse(JSON.stringify(__t())));
await g.goto(url);if(shots)await snap('map');await $(`[data-l="${les}"]`).click();
for(;;){assert(++k<40);const T=await get();if(motion!='reduce')await g.waitForTimeout(600);cur=T.t;seen[T.t]=1;assert(await g.evaluate(()=>{const p=document.getElementById('panel');return document.documentElement.scrollWidth<=innerWidth&&p.scrollWidth<=p.clientWidth}),n+' '+T.t+': шире экрана');
const txt=await $('#in').innerText();assert(!/undefined|NaN|null/.test(txt),txt);const small=await g.evaluate(()=>[...document.querySelectorAll('#panel button')].filter(b=>{const r=b.getBoundingClientRect();return r.height<40||r.width<30}).length);assert.equal(small,0,T.t+': мелкие кнопки');
await snap(T.t);if(T.t=='end')break;if(T.t=='say'){await $('#panel .go').click();continue}
if(T.t=='rule'){for(let i=0;i<5;i++)await click('Другая');await click('Понятно');continue}if(T.t=='know'){for(let i=0;i<5;i++){await snap('know'+i);await click('Показать')}await click('Понятно');continue}if(T.t=='sense'){for(let i=0;i<4;i++)await click('Другой');await g.waitForTimeout(80);await snap('sense2');await click('Понятно');continue}
await solveOne(T);await snap(T.t+'_ok');
/* выход посреди урока не теряет место */
if(k==7){const i=(await g.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY)).L[les].i;await g.evaluate(()=>{location.hash='last'});await g.reload();assert.equal((await g.evaluate(()=>Miry.tech.data())).L[les].i,i);await solveOne(await get())}
await click('Дальше')}
const A=await g.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY),I=await g.evaluate(()=>Miry.tech.info);assert.equal(A.L[les].d,1);assert.equal(A.L[les].i,I.steps[les]-1);assert.equal(k,I.steps[les]);
const e=Object.entries(A.L[les].s);assert.deepEqual(e.map(x=>x[0]).sort(),[...I.sk[les]].sort());for(const [q,x] of e)assert(wrong?x[0]==0:x[0]==x[1],n+' '+q+x);
if(wrong){await click('Потренировать');for(let i=0;i<3;i++){await solveOne(await get());await click('Дальше')}assert.equal((await get()).t,'end')}
await click('На карту');await $('#map').click();assert.equal(await g.evaluate(()=>out),1);await g.evaluate(()=>{Miry.tech.unmount();document.getElementById('world').replaceChildren()});await g.waitForTimeout(30);
await c.close();console.log('ок',n)}
/* уход посреди анимации не вызывает ошибок */
{const c=await b.newContext(),g=await c.newPage();g.on('pageerror',e=>errs.push('уход: '+e));await g.goto(url);await g.locator('[data-l="1"]').click();await g.locator('#panel .go').click();const T=await g.evaluate(()=>__t());await g.locator(`[data-d="${T.sol[0]}"]`).click();await g.locator('.go',{hasText:'Пуск'}).click();await g.evaluate(()=>{Miry.tech.unmount();document.getElementById('world').replaceChildren()});await g.waitForTimeout(1200);
/* без памяти телефона берётся opt.data; чужие данные не ломают вход */
await g.evaluate(()=>{localStorage.clear();go({data:{c:1,L:[{i:3,s:{}},{i:5,s:{bot:[1,1]}}]},go:'last'})});assert.equal((await g.evaluate(()=>Miry.tech.data())).L[1].i,5);
await g.evaluate(()=>{Miry.tech.unmount();localStorage.clear();go({data:{c:-1,L:[{i:14,s:{mix:[2,2]}}]}})});assert.equal((await g.evaluate(()=>Miry.tech.data())).L[0].i,0);await c.close()}
/* второй довод: номера уроков через запятую, по умолчанию все */
const LES=(process.argv[3]||'1,2,3,4').split(',').map(x=>x-1),jobs=[];for(const les of LES){jobs.push([390,844,false,les,true],[360,640,true,les,true],[390,844,false,les,false,'no-preference']);for(const [w,h] of [[320,568],[720,900],[1100,700]])jobs.push([w,h,w==720,les,w==1100])}
for(let i=0;i<7*LES.length;i++)jobs.push([390,664,i%(2*LES.length)>=LES.length,LES[i%LES.length]]);
await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await run(...jobs.shift())}));
assert.deepEqual(errs,[]);console.log('Уроки технологии пройдены, ошибок нет. Виды экранов:',Object.keys(seen).join(' '));await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
