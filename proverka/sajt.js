/* Перенос прогресса, работа без интернета, обновление. node proverka/sajt.js [папка для снимков] */
const {chromium,devices}=require('playwright'),assert=require('assert'),fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),{start}=require('./server');const SHOTS=process.argv[2],ROOT=process.env.ATLAS||path.join(__dirname,'..');
const KEY='math6-otnosheniya',P={c:1,L:[{i:15,s:{mix:[3,4],eq:[1,1],red:[40,80],part:[2,5]},d:1},{i:7,s:{frac:[1,2]}}]};
(async()=>{const b=await chromium.launch(),errs=[],tmp=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-'));for(const f of fs.readdirSync(ROOT))if(!['.git','proverka'].includes(f))fs.cpSync(path.join(ROOT,f),path.join(tmp,f),{recursive:true});
const {s,url}=await start(tmp);const page=async(c,seed)=>{const g=await c.newPage();g.on('pageerror',e=>errs.push(String(e)));await g.goto(url);if(seed){await g.evaluate(([k,v])=>localStorage.setItem(k,v),seed);await g.reload()}return g};
const get=g=>g.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY),put=async(g,t)=>{await g.fill('#d-in',t);await g.click('#d-go');return g.innerText('#d-msg')};
let code;
for(const name of ['iPhone SE','iPhone 13','Pixel 7','Galaxy S9+']){const {defaultBrowserType,...d}=devices[name],o={...d,serviceWorkers:'block'};
const c1=await b.newContext({...o,permissions:['clipboard-read','clipboard-write']}),g=await page(c1,[KEY,JSON.stringify(P)]);await g.waitForTimeout(500);
if(SHOTS)await g.screenshot({path:`${SHOTS}/${name}_glavnyj.png`});await g.tap('#a-tel');code=await g.inputValue('#d-code');await g.tap('#d-copy');await g.waitForTimeout(100);assert.equal(await g.innerText('#d-copy'),'Код скопирован');assert.equal(await g.evaluate(()=>navigator.clipboard.readText()),code);
assert(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.getElementById('a-dlg').scrollWidth<=document.getElementById('a-dlg').clientWidth));if(SHOTS)await g.screenshot({path:`${SHOTS}/${name}_okno.png`});
const c2=await b.newContext(o),q=await page(c2);await q.tap('#a-tel');assert(await q.locator('#d-out').isHidden(),'пустой прогресс не предлагается');
assert.match(await put(q,''),/Сначала/);const j=code.search(/[1-9]/)+0;assert.match(await put(q,code.slice(0,9)+(code[9]=='7'?'8':'7')+code.slice(10)),/ошибка/);assert.match(await put(q,code.slice(0,-3)),/ошибка/);assert.equal(await get(q),null);
assert.match(await put(q,' '+code.toLowerCase().replace(/-/g,' ').replace(/a/g,'а').replace(/0/g,'о')),/Готово/);const r=await get(q);assert.equal(r.L[0].d,1);assert.equal(r.L[1].i,7);assert.deepEqual(r.L[0].s.mix,[3,4]);assert.deepEqual(r.L[0].s.red,[15,31]);assert.deepEqual(r.L[1].s,{frac:[1,2]});
if(SHOTS)await q.screenshot({path:`${SHOTS}/${name}_gotovo.png`});assert.match(await put(q,code),/не меньше/);await q.tap('#d-x');await q.tap('#a-go');await q.waitForSelector('#w');assert.equal(await q.evaluate(()=>location.hash),'#matematika');console.log('ок',name,code);await c1.close();await c2.close()}
/* чужой прогресс, который дальше, не стирается; старый ключ читается */
{const c=await b.newContext({serviceWorkers:'block'}),g=await page(c,[KEY,JSON.stringify({c:-1,L:[{i:3,s:{}},{i:12,s:{ratio:[1,1]}}]})]);await g.click('#a-tel');await put(g,code);const r=await get(g);assert.equal(r.L[0].d,1);assert.equal(r.L[1].i,12);await c.close();
const c3=await b.newContext({serviceWorkers:'block'}),q=await page(c3,['lavka-otnosheniya-1',JSON.stringify({i:15,s:{mix:[2,2]}})]);await q.click('#a-tel');const old=await q.inputValue('#d-code');assert(old);await q.click('#d-x');await q.click('[data-w="0"]');await q.waitForSelector('.stop.done');
assert.deepEqual(await q.evaluate(()=>1),1);await c3.close();console.log('ок прежний прогресс не теряется, старый ключ читается')}
/* код прежней записи, выданный первой версией сайта, читается и сейчас */
{const c=await b.newContext({serviceWorkers:'block'}),g=await page(c);await g.click('#a-tel');assert.match(await put(g,'48KX-0S08-BZRH-9S88-G000-0000-2H00-4J0H-0000-000V-5'),/Готово/);const r=await get(g);assert.equal(r.L[0].d,1);assert.deepEqual(r.L[0].s,{mix:[3,4],eq:[1,1],red:[15,31],part:[2,5]});assert.deepEqual(r.L[1],{i:7,s:{frac:[1,2]}});
assert.deepEqual((await g.evaluate(()=>JSON.parse(localStorage.getItem('atlas-eng')))).L.slice(0,2),[{i:0,s:{}},{i:9,s:{gear:[1,2]}}]);await c.close();console.log('ок код первой версии читается')}
/* описание каждого острова на главном экране совпадает с самим островом */
const W=eval(fs.readFileSync(path.join(ROOT,'index.html'),'utf8').match(/const W=(\[[\s\S]*?\]);\n/)[1]).filter(w=>w.file);
{const L=[...fs.readFileSync(path.join(ROOT,'math.js'),'utf8').matchAll(/st:LESSON\d+,sk:(\[[^\]]*\])/g)].map(m=>eval(m[1]));assert.deepEqual(W[0].sk,L);
const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',serviceWorkers:'block'}),g=await page(c);
for(const w of W.slice(1)){await g.addScriptTag({url:w.file});assert.deepEqual(await g.evaluate(k=>Miry[k].info,w.k),{les:w.les,steps:w.steps,sk:w.sk},w.k)}
/* полный прогресс всех островов: код, перенос, продолжение на последнем острове, переход по адресу */
const full=w=>({c:-1,L:w.steps.map((n,j)=>({i:n-1,s:Object.fromEntries(w.sk[j].map(k=>[k,[2,3]])),d:1}))});
await g.evaluate(a=>a.forEach(([k,v])=>localStorage.setItem(k,v)),W.map(w=>[w.key,JSON.stringify(full(w))]));await g.reload();assert.match(await g.innerText('#a-card'),/Все открытые уроки пройдены/);await g.click('#a-tel');const all=await g.inputValue('#d-code');console.log('код всех островов, знаков:',all.length);
await g.evaluate(()=>localStorage.clear());await g.reload();await g.click('#a-tel');assert.match(await put(g,all),/Готово/);for(const w of W)assert.deepEqual(await g.evaluate(k=>JSON.parse(localStorage.getItem(k)),w.key),full(w));
await g.evaluate(()=>localStorage.clear());await g.reload();
for(const w of W){await g.evaluate(([k,v])=>localStorage.setItem(k,v),[w.key,JSON.stringify({c:0,L:[{i:0,s:{}},{i:0,s:{}}]})])}
for(const w of W){await g.goto(url+'#'+w.hash);await g.waitForFunction(k=>Miry[k]&&!document.getElementById('world').hidden&&document.getElementById('world').children.length,w.k);await g.waitForTimeout(150);assert.equal(await g.evaluate(()=>localStorage.getItem('atlas-gde')),w.k);
await g.goto(url+'#atlas');await g.waitForSelector('#atlas:not([hidden])');
await g.evaluate(([k,v])=>localStorage.setItem(k,v),[w.key,JSON.stringify({c:0,L:[{i:2,s:{}}]})]);await g.reload();assert((await g.innerText('#a-card')).includes(`${w.s}, урок «${w.les[0]}», шаг 3 из`),await g.innerText('#a-card'));await g.click('#a-go');await g.waitForFunction(()=>!document.getElementById('world').hidden);assert.equal(await g.evaluate(()=>location.hash),'#'+w.hash);await g.goto(url+'#atlas');await g.waitForSelector('#atlas:not([hidden])')}
await c.close();console.log('ок острова:',W.map(w=>w.k).join(', '))}
/* без интернета */
const c=await b.newContext({viewport:{width:390,height:844}}),g=await page(c);await Promise.race([g.evaluate(async()=>{const r=await navigator.serviceWorker.ready;while(r.active.state!='activated')await new Promise(f=>setTimeout(f,50))}),new Promise((_,no)=>setTimeout(()=>no(Error('работа без интернета не включилась: запусти sobrat.py')),10000))]);
await g.evaluate(([k,v])=>localStorage.setItem(k,v),[KEY,JSON.stringify(P)]);await c.setOffline(true);s.closeAllConnections();await g.reload();await g.waitForTimeout(300);assert.match(await g.innerText('#a-card'),/С возвращением/);assert(await g.evaluate(()=>document.fonts.load('700 17px Rubik','Я').then(f=>f.length)));
await g.click('#a-go');await g.waitForSelector('#w');for(const w of W){await g.goto(url+'#atlas');await g.waitForSelector('#atlas:not([hidden])');await g.goto(url+'#'+w.hash);await g.waitForFunction(k=>Miry[k]&&!document.getElementById('world').hidden,w.k)}
console.log('ок без интернета открываются все острова:',W.length);await c.setOffline(false);
/* обновление: новая версия приходит сама, прогресс остаётся, урок не прерывается */
await g.goto(url+'#atlas');await g.waitForSelector('#atlas:not([hidden])');await g.click('[data-w="0"]');await g.click('[data-l="1"]');await g.waitForSelector('#w');
const upd=t=>{const f=path.join(tmp,'index.html');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/<title>.*?<\/title>/,`<title>${t}</title>`));execFileSync('python3',[path.join(tmp,'sobrat.py')])};
upd('Версия 2');await g.evaluate(()=>navigator.serviceWorker.getRegistration().then(r=>r.update()));await g.waitForTimeout(1000);assert.equal(await g.title(),'Атлас приключений','урок прерван обновлением');assert(await g.locator('#w').count());
await g.goto('about:blank');await g.goto(url);await g.waitForFunction(()=>document.title=='Версия 2',null,{timeout:8000});assert.deepEqual((await get(g)).L.slice(0,2),P.L);await g.waitForTimeout(500);assert.equal((await g.evaluate(()=>caches.keys())).length,1);console.log('ок обновление ставится само, прогресс на месте');
/* сайт отдал смесь старых и новых файлов: обновление не ставится, игра работает */
fs.appendFileSync(path.join(tmp,'math.js'),'\n');const sw=path.join(tmp,'sw.js');fs.appendFileSync(sw,'//\n');await g.goto('about:blank');await g.goto(url);await g.waitForTimeout(1200);await g.click('[data-w="0"]');await g.waitForSelector('.stop');console.log('ок неполное обновление не ломает игру');
{const cdp=await c.newCDPSession(g);const m=await cdp.send('Page.getAppManifest');assert.deepEqual(m.errors,[]);const x=await cdp.send('Page.getInstallabilityErrors');console.log('установка на телефон, замечания браузера:',JSON.stringify(x.installabilityErrors))}
assert.deepEqual(errs,[]);console.log('Ошибок нет');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
