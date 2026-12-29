/* Проходит оба урока верными и неверными ответами на разных экранах. node proverka/uroki.js [папка для снимков] */
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{start}=require('./server');const SHOTS=process.argv[2];
(async()=>{const {s,url}=await start(path.join(__dirname,'..')),b=await chromium.launch(),errs=[];
async function run(w,h,wrong,les,shots){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;
g.on('pageerror',e=>errs.push(n+': '+e));const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click(),k_=v=>$(`[data-k="${v}"]`).click(),o_=i=>$(`[data-o="${i}"]`).click();
const num=async v=>{for(const d of String(v))await k_(d);await click('Готово')};
const bad=async()=>{assert.equal(await $('.fb').count(),1,n);assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят')};
await g.goto(url);await $('[data-w="0"]').click();await $(`[data-l="${les}"]`).click();let k=0,kinds=[];
for(;;){assert(++k<40);const T=await g.evaluate(()=>{const {t,a,b,fix,tot,o,p,q,r,u,kn,ask,ans,n,d}=__t();return{t,a,b,fix,tot,o,p,q,r,u,kn,ask,ans,n,d}});kinds.push(T.t);
assert(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+': шире экрана');
if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}.png`});
if(T.t=='end')break;if(T.t=='say'){await $('#panel .go').click();continue}
if(T.t=='rule'){await click('Увеличить');await click('Понятно');continue}if(T.t=='flip'){await click('Сравнить');await click('Понятно');continue}
if(T.t=='cut'){for(let j=0;j<T.b*T.n/T.d;j++){if(wrong&&j==1){await click('Прибить');await bad()}await $('[data-d="1"]').click()}await click('Прибить')}
if(T.t=='pick'){const pr=async(x,y)=>{await $('[data-s="0"]').click();await k_(x);await k_(y);await click('Проверить')};const [x,y]=T.ans;if(wrong&&x!=y){await pr(y,x);await bad()}await pr(x,y)}
if(T.t=='truth'){const ok=[0,1,2,3].filter(i=>T.o[i][1]);if(wrong){const i=[0,1,2,3].find(i=>!T.o[i][1]);await o_(i);await click('Проверить');await bad();await o_(i)}for(const i of ok)await o_(i);await click('Проверить')}
if(T.t=='mix'){const a=T.fix||(T.tot?T.tot/(T.a+T.b)*T.a:T.a),y=a*T.b/T.a,j=(i,d)=>$(`[data-j="${i}"][data-d="${d}"]`).click();if(!T.fix)for(let i=0;i<a;i++)await j(0,1);if(wrong){await j(1,1);await click('Перемешать');await bad();await j(1,-1)}for(let i=0;i<y;i++)await j(1,1);await click('Перемешать')}
if(T.t=='eq'){if(wrong)for(const [i,o] of T.o.entries())if(!o[2]){await o_(i);await click('Проверить');await bad();await o_(i)}for(const [i,o] of T.o.entries())if(o[2])await o_(i);await click('Проверить')}
if(T.t=='red'){if(wrong){await click('Короче');await bad()}let {p,q}=T;for(const d of [2,3,5,7])while(p%d==0&&q%d==0){await $(`[data-n="${d}"]`).click();p/=d;q/=d}await click('Короче')}
if(T.t=='bar'){const v=T.r[T.ask][1]*T.u;if(wrong){const x=v==T.u?v+1:T.u;await num(x);await bad();const kp=T.kn=='total'?T.r.reduce((s,x)=>s+x[1],0):T.kn=='diff'?T.r[0][1]-T.r[1][1]:T.r[T.kn][1];await num(99);await num(kp);await num(T.u)}await num(v)}
assert.equal(await $('.fb.ok').count(),1,n+' '+JSON.stringify(T));await click('Дальше')}
const A=JSON.parse(await g.evaluate(()=>localStorage.getItem('math6-otnosheniya')));assert.equal(A.L[les].d,1);
if(wrong){await click('Потренировать');assert.notEqual(await g.evaluate(()=>__t().t),'end')}
await c.close();console.log('ок',n,k,'экранов')}
for(const [w,h] of [[390,844],[360,640],[720,900],[1100,700]])for(const les of [0,1])for(const wrong of [false,true])await run(w,h,wrong,les,!wrong&&w<400);
for(let i=0;i<6;i++)await run(390,664,i%2==0,i%2);
assert.deepEqual(errs,[]);console.log('Все уроки пройдены, ошибок нет');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
