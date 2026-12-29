/* Проходит уроки английского верными и неверными ответами, без голоса и с голосом.
   Запуск рядом с server.js: node eng.js [папка для снимков или -] [номера уроков через запятую, с 1]. Остров должен быть подключён в index.html. */
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),fs=require('fs');const {start}=require('./server');const SHOTS=process.argv[2]=='-'?'':process.argv[2],LES=(process.argv[3]||'1,2,3,4,5').split(',').map(x=>x-1);
(async()=>{const {s,url}=await start(path.join(__dirname,'..')),b=await chromium.launch(),errs=[],said=new Set();let phrases;
/* подставной голос: запоминает, что просили прочесть. mode: say читает, dead молчит с ошибкой, none голоса нет */
const fake=mode=>{window.__said=[];const x={getVoices:()=>mode=='none'?[]:[{name:'Test',lang:'en-US',localService:true},{name:'Ru',lang:'ru-RU'}],addEventListener(){},cancel(){},resume(){},speak(u){window.__said.push(u.text);setTimeout(()=>{if(mode=='dead')return u.onerror?.({error:'synthesis-failed'});u.onstart?.();setTimeout(()=>u.onend?.(),20)},5)}};Object.defineProperty(window,'speechSynthesis',{value:x,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t}};
async function run(w,h,wrong,les,mode,shots,mute){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:h==700?'no-preference':'reduce',serviceWorkers:'block'}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}, голос: ${mode}${mute?', звук выключен':''}`;
g.on('pageerror',e=>errs.push(n+': '+e));await g.addInitScript(fake,mode);if(mute)await g.addInitScript(()=>localStorage.setItem('atlas-zvuk','0'));
const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click();
const bad=async()=>{assert.equal(await $('.fb').count(),1,n);assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят');assert(!/undefined|null|NaN/.test(await $('.fb').innerText()),n+await $('.fb').innerText())};
const snap=async t=>{if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${t}.png`})};
await g.goto(url+'#anglijskij');await $('[data-l]').first().waitFor();if(!les)await snap('00map');await $(`[data-l="${les}"]`).click();let k=0;
for(;;){assert(++k<40);const T=await g.evaluate(()=>{const {bad,...t}=__t();return t}),id=String(k).padStart(2,0)+T.t;
assert(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.getElementById('panel').scrollWidth<=document.getElementById('panel').clientWidth),n+': шире экрана '+T.t);
assert(!/undefined|null|NaN/.test(await $('#in').innerText()),n+await $('#in').innerText());
if(T.ear){await g.waitForTimeout(60);assert.equal(await $('.eng').first().isVisible(),mode!='say'||!!mute,n+': слова на слух')}
await snap(id);if(T.t=='end')break;
if(T.t=='say'){await $('#panel .go').click();continue}
if(T.t=='touch'){assert(await $('#panel .go').isDisabled());for(const o of T.ks)await $(`[data-o="${o}"]`).click();await snap(id+'2');await click('Дальше');continue}
if(/^(flip|to|half|deg|rul)$/.test(T.t)){for(let i=0;i<7;i++)await $('.go.alt').click();await snap(id+'2');await click('Понятно');continue}
if(T.t=='hear'){if(wrong){await $(`[data-o="${T.o.find(o=>o!=T.k)}"]`).click();await bad();await snap(id+'x')}await $(`[data-o="${T.k}"]`).click()}
if(T.t=='place'){const all=async f=>{for(let i=0;i<3;i++){await $(`[data-s="${i}"]`).click();await $(`[data-o="${f(i)}"]`).click()}await click('Проверить')};if(wrong){await click('Проверить');await bad();for(let z=0;z<2;z++){await all(i=>T.rows[(i+1)%3].k);await bad()}await snap(id+'x')}await all(i=>T.rows[i].k)}
if(T.t=='sort'){const put=async f=>{for(const x of T.its){const s=$(`[data-p="${f(x.k)}"]`);if(await $(`[data-o="${x.k}"]`).isDisabled())continue;await $(`[data-o="${x.k}"]`).click();await s.click()}},out=async()=>{for(const x of T.ps)if(await $(`[data-p="${x.k}"] .got svg`).count())await $(`[data-p="${x.k}"]`).click()};
assert.equal(new Set(Object.values(T.ans)).size,T.its.length);if(wrong){await click('Проверить');await bad();const v=T.ps.map(x=>x.k),nx=k=>v[(v.indexOf(T.ans[k])+1)%v.length];for(let z=0;z<3;z++){await put(nx);await click('Проверить');await bad();await out()}await snap(id+'x')}await put(k=>T.ans[k]);await click('Проверить')}
if(T.t=='join'){const put=async f=>{for(let i=0;i<3;i++)await $(`[data-s="${i}"]`).click();for(let i=0;i<3;i++){await $(`[data-s="${i}"]`).click();await $(`[data-o="${T.o.indexOf(T.rows[f(i)][1])}"]`).click()}await click('Проверить')};if(wrong)for(let z=0;z<2;z++){await put(i=>(i+1)%3);await bad();await snap(id+'x')}await put(i=>i)}
if(T.t=='build'){const put=async l=>{while(await $('[data-p]').count())await $('[data-p]').first().click();for(const x of l)await $(`.bank [data-w="${x}"]`).first().click();await click('Сказать')};
if(wrong){await put(T.ans.slice(0,2));await bad();const a=T.ans,cases=[[a[1],a[0],...a.slice(2)],a.filter(x=>x!='to').concat(a.includes('to')?[]:T.extra),[...a.slice(0,-1),T.extra[0]],a.filter(x=>x!='me'),[a[0],...a.slice(2),a[1]]];for(const l of cases){if(l.join()==a.join()||T.alt&&l.join()==T.alt.join())continue;await put(l);await bad()}await snap(id+'x')}await put(T.alt&&k%2?T.alt:T.ans)}
if(T.t=='pick'){assert.equal(T.o.filter(o=>o[1]).length,1,n+JSON.stringify(T.o));assert.equal(new Set(T.o.map(o=>o[0])).size,T.o.length,JSON.stringify(T.o));if(wrong)for(const [i,o] of T.o.entries())if(!o[1]){await $(`[data-o="${i}"]`).click();await bad();await snap(id+'x')}await $(`[data-o="${T.o.findIndex(o=>o[1])}"]`).click()}
if(T.t=='do'){const mv=async(i,p)=>{await $(`[data-o="${i}"]`).click();await $(`[data-p="${p}"]`).click()},out=async p=>$(`[data-p="${p}"]`).click();
if(wrong){await click('Готово');await bad();const x=T.its.find(i=>!T.cmd.some(c=>c[0]==i)),p=T.ps[0];await mv(x,p);await click('Готово');await bad();await out(p);const [i,q]=T.cmd[0],o=T.ps.find(y=>y!=q);if(o){await mv(i,o);await click('Готово');await bad();await out(o)}await mv(i,q);await click('Готово');await bad();await snap(id+'x');await out(q)}
for(const [i,p] of T.cmd)await mv(i,p);await click('Готово')}
assert.equal(await $('.fb.ok').count(),1,n+' '+JSON.stringify(T));assert(!/undefined|null|NaN/.test(await $('.fb').innerText()));if(k%5==0&&mode=='say')await g.waitForTimeout(500);await snap(id+'ok');await click('Дальше')}
const A=JSON.parse(await g.evaluate(()=>localStorage.getItem('atlas-eng')));assert.equal(A.L[les].d,1);assert.equal(A.L[les].i,await g.evaluate(l=>Miry.eng.info.steps[l]-1,les));
const sk=await g.evaluate(()=>Miry.eng.info.sk);for(const q of sk[les]){assert(A.L[les].s[q]?.[1]>0,n+' нет умения '+q);assert.equal(A.L[les].s[q][0],wrong?0:A.L[les].s[q][1],n+q)}assert.equal(Object.keys(A.L[les].s).length,sk[les].length);
if(wrong){await click('Потренировать');assert.notEqual(await g.evaluate(()=>__t().t),'end')}
await $('#map').click();if(shots&&les)await snap('99map');(await g.evaluate(()=>window.__said)).forEach(x=>said.add(x));phrases=await g.evaluate(()=>Miry.eng.frazy());
await $('#map').click();await g.waitForFunction(()=>document.getElementById('world').hidden);await c.close();console.log('ок',n)}
const all=[];for(const les of LES){for(const [w,h] of [[390,844],[360,640],[320,568],[1100,700]])for(const wrong of [false,true])all.push([w,h,wrong,les,w==360?'none':'say',w==390]);
all.push([390,664,false,les,'dead'],[390,664,true,les,'say',false,true]);for(let i=0;i<4;i++)all.push([390,664,i%2<1,les,'say'])}
/* прогресс версии с двумя уроками читается и не стирается */
{const c=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),g=await c.newPage();g.on('pageerror',e=>errs.push('старый прогресс: '+e));await g.addInitScript(()=>localStorage.getItem('atlas-eng')||localStorage.setItem('atlas-eng',JSON.stringify({c:-1,L:[{i:15,s:{word:[2,2]},d:1},{i:6,s:{gear:[1,2]}}]})));await g.goto(url+'#anglijskij');await g.waitForSelector('[data-l]');const t=await g.locator('#in').innerText();assert(/с первой попытки 2 из 2/.test(t)&&/шаг 7 из 16/.test(t),t);await g.click('[data-l="2"]');await g.click('#panel .go');const o=JSON.parse(await g.evaluate(()=>localStorage.getItem('atlas-eng')));assert.deepEqual([o.L[0].d,o.L[1].i,o.L[2].i,o.L.length],[1,6,1,await g.evaluate(()=>Miry.eng.info.les.length)]);await c.close()}
await Promise.all([1,2,3,4].map(async()=>{for(let x;x=all.shift();)await run(...x)}));
const miss=[...said].filter(x=>!phrases.includes(x));assert.deepEqual(miss,[],'эти фразы звучат, но их нет в frazy()');console.log('Фраз для записи:',phrases.length,'прозвучало:',said.size);
assert.deepEqual(errs,[]);console.log('Все уроки пройдены, ошибок нет');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
