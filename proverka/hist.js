/* Проходит все уроки острова «История» верными и неверными ответами на разных экранах.
   node proverka/hist.js [папка для снимков]. Берёт hist.js, index.html и шрифты рядом с папкой proverka;
   если остров ещё не подключён в index.html, подключает его только в памяти, файлы не меняет. */
const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs'),path=require('path'),http=require('http');
const SHOTS=process.argv[2],ROOT=process.env.ATLAS||path.join(__dirname,'..'),HIST=path.join(__dirname,'..','hist.js');
const page=()=>{let h=fs.readFileSync(path.join(ROOT,'index.html'),'utf8');if(!h.includes("file:'hist.js'"))h=h.replace("{k:'hist',","{k:'hist',hash:'istoriya',file:'hist.js',les:['а','б'],steps:16,key:'atlas-hist',");return h};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0].slice(1)||'index.html';try{const d=u=='index.html'?page():u=='hist.js'?fs.readFileSync(HIST):fs.readFileSync(path.join(ROOT,path.normalize(u)));r.writeHead(200,{'content-type':u.endsWith('.js')?'text/javascript':u.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'});r.end(d)}catch{r.writeHead(404);r.end()}});
(async()=>{await new Promise(k=>srv.listen(0,k));const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch(),errs=[],seen=new Set();
async function run(w,h,wrong,les,shots){const x=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block',deviceScaleFactor:shots?2:1}),g=await x.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;g.setDefaultTimeout(5000);
g.on('pageerror',e=>errs.push(n+': '+e));const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click(),at=(a,v)=>$(`[data-${a}="${v}"]`).click();
const bad=async()=>{assert.equal(await $('.fb').count(),1,n);assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят');const t=await $('.fb').innerText();assert(!/undefined|null|NaN/.test(t)&&t.length>25,t)};
await g.goto(url);await $('[data-w="2"]').click();await at('l',les);let k=0,wrong2=false;
for(;;){assert(++k<40);const T=JSON.parse(await g.evaluate(()=>JSON.stringify(__t())));
assert(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.getElementById('panel').scrollWidth<=document.getElementById('panel').clientWidth),n+': шире экрана');
assert.deepEqual(await g.evaluate(()=>[...document.querySelectorAll('#panel button')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.innerText)),[],n+': текст не помещается');
assert(!/undefined|NaN|null/.test(await $('#panel').innerText()),n);
if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}.png`});
if(T.t=='end')break;if(T.t=='say'){await $('#panel .go').click();continue}
if(T.t=='rule1'){await click('Копнуть');await click('Копнуть');await click('Понятно');continue}if(T.t=='rule2'){await click('Показать');await click('Показать');await click('Понятно');continue}
if(T.t=='dig'){const col=await g.evaluate(()=>__t().col);if(wrong){await at('g',4);await bad()}for(let r=0;r<3;r++)for(let q=0;q<=r;q++){const i=q*4+col[r];if(await $(`[data-g="${i}"]`).isEnabled())await at('g',i)}}
if(T.t=='chip'){if(wrong){await at('h',4);await bad();await at('h',0);await at('h',5);await bad()}for(let i=wrong?1:0;i<4;i++)await at('h',i)}
if(T.t=='order'){const m=T.items.length,put=async a=>{for(const i of a)await at('k',i);await click('Проверить')},clear=async()=>{for(let i=0;i<m;i++)await at('s',0)};const seq=[...Array(m).keys()];
if(wrong){await put([...seq].reverse());await bad();assert.match(await $('.fb').innerText(),/обратный/);await clear();await put([1,0,...seq.slice(2)]);await bad();await clear()}await put(seq)}
if(T.t=='sort'){let first=true,guard=0;while(await $('[data-card]').count()){assert(++guard<20);const c=T.cards[+await $('[data-card]').getAttribute('data-card')];seen.add(c.x);if(wrong&&first){first=false;await at('b',(c.b+1)%T.bins.length);await bad();assert(await $(`[data-b="${(c.b+1)%T.bins.length}"]`).isDisabled())}await at('b',c.b)}assert.equal(guard,T.cards.length+(wrong?1:0),'ошибочная карточка возвращается')}
if(T.t=='multi'){if(wrong){await click('Проверить');await bad();for(const [i,o] of T.o.entries())if(!o.ok){await at('o',i);await click('Проверить');await bad();await at('o',i)}if(!T.single){const i=T.o.findIndex(o=>o.ok);await at('o',i);await click('Проверить');await bad();await at('o',i)}}for(const [i,o] of T.o.entries())if(o.ok)await at('o',i);await click('Проверить')}
if(T.t=='word'){const put=async(a,c)=>{await at('s',0);await at('k',a);await at('k',c);await click('Проверить')};const o=['палео','мезо','нео','энео'].filter(x=>x!=T.a.k);if(wrong)for(const p of [['лит',T.a.k],[o[0],'лит'],[T.a.k,o[1]],['лит','лит']]){await put(...p);await bad()}await put(T.a.k,'лит')}
if(T.t=='rule'){for(let i=0;i<T.X.length;i++)await click('Показать');await click(T.btn);continue}
if(T.t=='build'){for(let i=0;i<T.st.length;i++){if(wrong)for(const j of [T.st.length,...(i<T.st.length-1?[T.st.length-1]:[])]){await at("a",j);await bad()}await at('a',i)}}
if(T.t=='heat'){for(let i=0;i<4;i++)await click('Качнуть');if(wrong){await at('a',0);await bad()}await at('a',1)}
if(T.t=='plow')for(const i of wrong?[2,2,0,1]:[0,1,2])await at('a',i);
if(T.t=='forge'){const q=T.goal.flatMap((n,i)=>Array(n).fill(i));if(wrong){await at('z',T.goal.indexOf(0));await bad();await click('Нагреть');await bad()}for(const [j,i] of q.entries()){if(j&&j%3==0){if(wrong&&j==3){await at('z',i);await bad()}await click('Нагреть')}await at('z',i)}}
if(T.t=='tame'){if(wrong){await $('[data-ok="0"]').first().click();await bad()}for(let i=0;i<4;i++){if(wrong&&i==2){await $('[data-ok="0"]').first().click();await bad();i--;wrong2=true}await $('[data-ok="1"]').click();if(wrong&&i==1&&wrong2){wrong2=false;i=2;await $('[data-ok="1"]').click();await $('[data-ok="1"]').click();break}}}
if(T.t=='share'){const give=async a=>{for(const i of a)await at('p',i);await click('Готово')},one=[0,1,2,3].flatMap(i=>Array(T.k).fill(i));if(wrong){await give(one.map(i=>i==3?0:i));await bad();await click('Собрать');await give([0,...one.slice(0,-1)]);await bad();await click('Собрать')}await give(one)}
if(T.t=='weave'){if(wrong){await click('Проверить');await bad();await click('Проверить');await bad();assert.equal(await $('.cloth .off').count(),1)}for(const i of T.e)await at('c',i);await click('Проверить')}
if(T.t=='canal'){assert(T.path.length<=T.n);if(wrong){await at('g',T.b[0]);await bad();const f=[...Array(20).keys()].find(i=>!T.b.includes(i)&&i!=T.s*5&&!T.path.includes(i));if(f!=null){await at('g',f);await bad()}await at('g',T.path[0]);await click('Засыпать')}for(const i of T.path)await at('g',i)}
if(T.t=='alloy'){if(wrong){await click('Отлить');await bad();await at('t',1);await at('t',1);await click('Отлить');await bad();await at('t',-1)}else await at('t',1);await click('Отлить')}
assert.equal(await $('.fb.ok').count(),1,n+' '+T.t+' '+T.h);if(shots&&SHOTS&&['dig','chip','sort','order','build','tame','share','weave','canal','alloy','heat','forge','plow'].includes(T.t))await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}_ok.png`});await click('Дальше')}
assert.equal(k,16);const A=JSON.parse(await g.evaluate(()=>localStorage.getItem('atlas-hist')));assert.equal(A.L[les].d,1);assert.equal(A.L[les].i,15);
const info=await g.evaluate(()=>Miry.hist.info),s=A.L[les].s;assert.deepEqual(Object.keys(s).sort(),[...info.sk[les]].sort(),'в уроке встречаются все умения');const sum=Object.values(s).reduce((a,x)=>[a[0]+x[0],a[1]+x[1]],[0,0]);assert.deepEqual(sum,wrong?[0,9]:[9,9],n+JSON.stringify(s));
if(wrong){await click('Потренировать');assert.notEqual(await g.evaluate(()=>__t().t),'end')}
/* обновление страницы посреди урока не стирает прогресс; выход убирает разметку */
await $('#map').click();await g.reload();await $('.stop.done').waitFor();await $('#map').click();await $('#atlas').waitFor();assert.equal(await $('#world').innerHTML(),'');
await x.close();console.log('ок',n)}
const LES=(process.env.UROKI||'0,1,2,3,4').split(',').map(Number),jobs=[];for(const [w,h] of [[390,844],[360,640],[720,900],[1100,700]])for(const les of LES)for(const wrong of [false,true])jobs.push([w,h,wrong,les,!wrong&&w!=360]);
for(let i=0;i<35;i++)if(LES.includes(i%5))jobs.push([320+10*(i/5|0),664,(i+(i/5|0))%2==0,i%5]);
await Promise.all(Array.from({length:8},async()=>{for(let j;j=jobs.shift();)await run(...j)}));
/* память телефона закрыта: игра идёт, прогресс берётся из opt.data */
{const x=await b.newContext({serviceWorkers:'block'}),g=await x.newPage();g.on('pageerror',e=>errs.push(String(e)));await g.goto(url);await g.addScriptTag({url:url+'hist.js'});const r=await g.evaluate(()=>{Object.defineProperty(window,'localStorage',{get(){throw Error('закрыто')}});const w=document.createElement('div');document.body.append(w);Miry.hist.mount(w,{data:{c:1,L:[{i:15,s:{},d:1},{i:4,s:{}}]},go:'last',exit(){}});const t=__t().t,d=Miry.hist.data();Miry.hist.unmount();return[t,d.c,d.L[1].i]});assert.deepEqual(r,['rule2',1,4]);await x.close();console.log('ок без памяти телефона')}
/* прежний прогресс из двух уроков читается, новые уроки открыты с начала */
{const x=await b.newContext({serviceWorkers:'block'}),g=await x.newPage();g.on('pageerror',e=>errs.push(String(e)));await g.goto(url);const old={c:-1,L:[{i:15,s:{layer:[2,2]},d:1},{i:7,s:{tool:[1,1]}}]};await g.evaluate(o=>localStorage.setItem('atlas-hist',JSON.stringify(o)),old);await g.goto('about:blank');await g.goto(url+'#istoriya');await g.waitForSelector('[data-l="3"]');assert.equal(await g.locator('.stop.done').count(),1);assert.match(await g.innerText('[data-l="1"]'),/шаг 8 из 16/);await g.click('[data-l="2"]');const A=JSON.parse(await g.evaluate(()=>localStorage.getItem('atlas-hist')));assert.deepEqual(A.L.slice(0,2),old.L);assert.equal(A.L.length,await g.evaluate(()=>Miry.hist.info.les.length));await x.close();console.log('ок прежний прогресс цел')}
assert.deepEqual(errs,[]);console.log('Все уроки пройдены, ошибок нет. Разных карточек встретилось:',seen.size);await b.close();srv.close()})().catch(e=>{console.error(e);process.exit(1)});
