/* Проходит все уроки литературы верными и неверными ответами. node proverka/lit.js [папка для снимков] [номера уроков с нуля, через запятую] */
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{start}=require('./server');const SHOTS=process.argv[2]||'',ONLY=process.argv[3]?process.argv[3].split(',').map(Number):[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];
(async()=>{const {s,url}=await start(path.join(__dirname,'..')),b=await chromium.launch(),errs=[],seen=new Set();
async function run(w,h,wrong,les,shots){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;
g.on('pageerror',e=>errs.push(n+': '+e));
const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click();
const good=async()=>assert.equal(await $('.fb.ok').count(),1,n+': верный ответ не принят');
const bad=async()=>{assert.equal(await $('.fb').count(),1,n+': нет разбора');assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят');const t=await $('.fb').innerText();assert(!/undefined|null|NaN/.test(t)&&t.length>20,n+': '+t)};
const fits=async()=>{const r=await g.evaluate(()=>{const p=document.getElementById('panel');return[document.documentElement.scrollWidth<=innerWidth,p.scrollWidth<=p.clientWidth,/undefined|null|NaN/.test(p.innerText),[...p.querySelectorAll('button')].filter(b=>b.offsetHeight<34).map(b=>b.innerText)]});assert(r[0]&&r[1],n+': шире экрана');assert(!r[2],n+': пустое место в тексте');assert(!r[3].length,n+': мелкая кнопка '+r[3])};
await g.goto(url+'#literatura');await $(`[data-l="${les}"]`).click();let k=0;
const T_=()=>g.evaluate(()=>{const T=__t();return{t:T.t,h:T.h,p:T.p,o:T.o,w:T.w,d:T.d,s:T.s,e:T.e,a:T.a,n:T.n,k:T.k,l:T.l,i:T.i,no:T.no,g:T.g}});
const T_x8=[0,1,2,3,4,5,6,7];
async function step(T){
if(T.t=='say')return $('#panel .go').click();
if(T.t=='rule'){for(let i=0;i<4;i++)await click('Ещё пример');return click('Понятно')}
if(T.t=='mus'){if(wrong)for(const i of [0,1]){await $(`[data-o="${i}"]`).click();await bad()}await $('[data-o="no"]').click()}
if(T.t=='swap')for(const p of T.p.filter(p=>p.o)){const o=v=>$('.opts button').filter({hasText:new RegExp('^'+v.toLowerCase()+'$')});if(wrong)for(const v of p.w){await o(v).click();await bad()}await o(p.n).click()}
if(T.t=='sort'){let q=[...T.w],first=wrong;while(q.length){const c=q[0];if(first){first=false;for(let i=0;i<T.w.length;i++){const c=q[0];await $(`[data-p="${(c[2]+1)%T.n}"]`).click();await bad();q.push(q.shift())}continue}await $(`[data-p="${c[2]}"]`).click();q.shift()}}
if(T.t=='match')for(const c of T.w){const i=T.d.findIndex(d=>d[0]==c[0]);if(wrong)for(const j of T.d.keys())if(j!=i&&await $(`[data-d="${j}"]`).isEnabled()){await $(`[data-d="${j}"]`).click();await bad()}await $(`[data-d="${i}"]`).click()}
if(T.t=='find'){const ok=T.s.map((w,i)=>w[1]?i:-1).filter(i=>i>=0);assert.equal(ok.length,T.n,n);if(wrong){for(const i of T.s.keys())if(!ok.includes(i)){await $(`[data-i="${i}"]`).click();await click('Проверить');await bad();if(T.n>1)await $(`[data-i="${i}"]`).click()}if(T.n>1){await $(`[data-i="${ok[0]}"]`).click();await click('Проверить');await bad();await $(`[data-i="${ok[0]}"]`).click()}}for(const i of ok)await $(`[data-i="${i}"]`).click();await click('Проверить')}
if(T.t=='multi'){const ok=T.o.map((o,i)=>o[1]?i:-1).filter(i=>i>=0);assert.equal(ok.length,T.n,n);if(wrong){for(const i of T.o.keys())if(!ok.includes(i)){await $(`[data-o="${i}"]`).click();await click('Проверить');await bad();if(T.n>1)await $(`[data-o="${i}"]`).click()}}for(const i of ok)await $(`[data-o="${i}"]`).click();await click('Проверить')}
if(T.t=='order'){if(wrong){for(const e of [...T.e].reverse())await $(`[data-e="${e}"]`).click();await click('Проверить');await bad()}for(const e of T.e)await $(`[data-e="${e}"]`).click();await click('Проверить')}
if(T.t=='fill'){if(wrong){await click('ягоды');await click('траву');await click('Закрыть');await bad();await click('всё');await click('траву');await click('Закрыть');await bad();await click('ягоды');await click('Закрыть');await bad();await click('всё')}for(let i=0;i<3;i++)await click('траву');await click('ягоды');await click('Закрыть')}
if(T.t=='nit'){const ok=T.o.map((o,i)=>o[1]?i:-1).filter(i=>i>=0),no=[...T.o.keys()].filter(i=>!ok.includes(i));assert.equal(ok.length,2,n);const c=i=>$(`[data-o="${i}"]`).click();if(wrong)for(const p of [[ok[0],no[0]],[no[1],no[2]],[no[3],ok[1]]]){for(const i of p)await c(i);await bad()}for(const i of ok)await c(i)}
if(T.t=='golos')for(const l of T.s){if(wrong)for(const i of [0,1,2,3])if(i!=l[1]){await $(`[data-o="${i}"]`).click();await bad()}await $(`[data-o="${l[1]}"]`).click()}
if(T.t=='tuman'){await $('.fog').scrollIntoViewIfNeeded();const b=await $('.fog').boundingBox();if(wrong){await $('.fog').focus();for(let i=0;i<4;i++)await g.keyboard.press('Enter')}else{for(const y of [.12,.38,.64,.88]){if(await $('#qs button').count())break;await g.mouse.move(b.x+4,b.y+b.height*y);await g.mouse.down();await g.mouse.move(b.x+b.width-4,b.y+b.height*y,{steps:14});await g.mouse.up()}}const o=v=>$('#qs button').filter({hasText:v});if(wrong)for(const v of ['лакомством','Обидой']){await o(v).click();await bad()}await o('Знаком').click()}
if(T.t=='kudri'){for(const x of [[0,2,4],[1,2,5]]){for(const i of x)await $(`[data-q="${i}"]`).click();await g.waitForTimeout(1000)}}
const tx=(v,w='#w')=>$(w+' button').filter({hasText:v});
if(T.t=='spas')for(const p of T.s){if(wrong)for(const v of [p[1][0],p[2][0]]){await tx(v).click();await bad()}await tx(p[0]).click()}
if(T.t=='dosp'||T.t=='lico'){if(wrong)for(const [i,o] of T.o.entries())if(!o[1]){await $(`[data-o="${i}"]`).click();await bad()}for(const [i,o] of T.o.entries())if(o[1])await $(`[data-o="${i}"]`).click()}
if(T.t=='gorod'){for(const i of [0,1,2,3,4])await $(`[data-u="${i}"]`).click();if(wrong)await $('[data-u="2"]').click();await fits();await $('[data-o="1"]').click()}
if(T.t=='zvezdy'){if(wrong){await $('[data-q="4"]').click();await bad()}for(const i of [0,1,2,3,4,5,6])await $(`[data-q="${i}"]`).click();if(wrong)for(const v of ['плохо видит','не досталось']){await tx(v).click();await bad()}await tx('жалеет').click()}
if(T.t=='solnce'){await $('.sky').scrollIntoViewIfNeeded();if(wrong)for(const i of T_x8)await $(`[data-q="${i}"]`).press('Enter');else{const b=await $('.sky').boundingBox();for(const y of [.76,.87]){await g.mouse.move(b.x+4,b.y+b.height*y);await g.mouse.down();await g.mouse.move(b.x+b.width-4,b.y+b.height*y,{steps:40});await g.mouse.up()}}if(wrong)for(const v of ['никогда','скучно']){await tx(v).click();await bad()}await tx('берегут').click()}
if(T.t=='ozhiv')for(const p of T.s){if(wrong)for(const v of p.b){await tx(v[0]).click();await bad()}await tx(p.a).click()}
if(T.t=='doira')for(const [j,l] of T.s.entries()){const a=l.split(/[ -]/).map(y=>{const t=y.replace(/[^а-яё]/gi,'');return+(t==t.toUpperCase())});for(const b of a){if(wrong){await $(`[data-b="${1-b}"]`).click();await bad()}await $(`[data-b="${b}"]`).click()}if(j<T.s.length-1)await g.waitForFunction(n=>document.getElementById('cp').textContent.startsWith('Строка '+n),j+2);else await $('.fb.ok').waitFor()}
if(T.t=='ust')for(const [j,[a,b]] of T.s.entries()){const A=a.split(' '),B=b.split(' '),d=B.map((w,i)=>w==A[i]?-1:i).filter(i=>i>=0);assert.equal(d.length,1,n+': '+b);assert.equal(A.length,B.length);if(wrong)for(const i of B.keys())if(i!=d[0]){await $(`[data-i="${i}"]`).click();await bad()}await $(`[data-i="${d[0]}"]`).click();if(j<T.s.length-1)await g.waitForTimeout(800)}
if(T.t=='rubai'){const c=async(x,i)=>$(`[data-i="${i}"]`).click();for(const [i,x] of T.s.entries())if(!x[1]&&wrong){await c(x,i);await bad()}for(const [i,x] of T.s.entries())if(x[1])await c(x,i)}
if(T.t=='krasa')for(const x of T.s){if(wrong)for(const v of [x[3][0],x[4][0]]){await tx(v).click();await bad()}await tx(x[2]).click()}
if(T.t=='dopis')for(const s of T.s){if(wrong)for(const x of s)if(!x[1]){await tx(x[0]).click();await bad()}await tx(s.find(x=>x[1])[0]).click()}
if(T.t=='doroga')for(const p of T.s){if(wrong)for(const v of [p[1][0],p[2][0]]){await tx(v).click();await bad()}await tx(p[0]).click()}
if(T.t=='slogi')for(const [j,x] of T.s.entries()){const c=v=>$('.syl button').filter({hasText:new RegExp('^'+v+'$')}).click();for(const [i,y] of x[1].entries()){if(wrong){await c(x[2]);await bad();for(const z of x[1].slice(i+1)){await c(z);await bad()}}await c(y)}if(j<T.s.length-1)await g.waitForTimeout(850)}
if(T.t=='sink')for(const x of T.s){if(wrong)for(const v of [x[2][0],x[3][0]]){await tx(v).click();await bad()}await tx(x[1]).click()}
if(T.t=='most'){const c=i=>$(`[data-o="${i}"]`).click();for(const [i,x] of T.s.entries())if(!x[2]&&wrong){await c(i);await bad()}for(const [i,x] of T.s.entries())if(x[2])await c(i)}
if(T.t=='shifr')for(const w1 of [0,1])for(const [i,x] of T.o.entries())if(!!x[1]==!!w1&&(w1||wrong)){await $(`[data-o="${i}"]`).click();if(!w1)await bad()}
if(T.t=='lodka'){for(const i of [2,0,1]){await $(`[data-o="${i}"]`).click();await g.waitForTimeout(2050);await fits()}await tx('втроём').click();await $('.fb.ok').waitFor()}
const oi=i=>$(`[data-o="${i}"]`).click(),all3=async(a,b=[])=>{if(wrong)for(const v of b){await tx(v).click();await bad()}await tx(a).click()};
if(T.t=='kvart'){const pl=()=>$('#so .go').click();await pl();for(let i=0;i<2;i++){if(wrong)await pl();await $(`[data-q="${i}"]`).click();await $('[data-q="3"]').click();await pl()}await fits();await all3('научиться',['Сесть ещё','потолще'])}
if(T.t=='uha'){if(wrong)for(let i=0;i<4;i++)await $('[data-u="0"]').click();else{await $('[data-u="0"]').click();await $('[data-u="1"]').click()}await fits();await all3('не знать меры',['Уху','Гостей'])}
if(T.t=='dver')for(const p of T.s)await all3(p[0],[p[1][0],p[2][0]]);
if(T.t=='klaster'){for(const [i,x] of T.o.entries())if(!x[1]&&wrong){await oi(i);await bad()}for(const [i,x] of T.o.entries())if(x[1])await oi(i)}
if(T.t=='sad18')for(const x of T.s){await $('.zvb').click();await all3(x[0],x[2])}
if(T.t=='royal'){const rdy=()=>g.waitForFunction(()=>!document.querySelector('.klv button').disabled);await rdy();if(wrong){await $(`[data-q="${(T.s[0]+1)%5}"]`).click();await bad();await $('.zvb').click();await rdy()}for(const i of T.s)await $(`[data-q="${i}"]`).click()}
if(T.t=='ton')for(const x of T.s){await $('.zvb').click();await all3(x.a,x.o.filter(o=>o!=x.a))}
if(T.t=='kurs')for(const x of T.s){if(wrong)for(const d of ['s','yu','v','z'])if(d!=x[0]){await $(`[data-k="${d}"]`).click();await bad()}await $(`[data-k="${x[0]}"]`).click()}
if(T.t=='bereg'){for(const i of [2,0,3,1])await $(`[data-u="${i}"]`).click();await fits();await all3('Африка',['Америка','остров'])}
if(T.t=='meh'||T.t=='svody'||T.t=='kolok')for(let i=0;i<(T.t=='kolok'?5:4);i++){if(wrong)for(let j=T.t=='kolok'?4:3;j>i;j--){await oi(j);await bad()}await oi(i)}
if(T.t=='paint'){const o=v=>$('.chips button').filter({hasText:new RegExp('^'+v.toLowerCase()+'$')});if(wrong)for(const x of T.no){await o(x[0]).click();await bad()}for(const x of Object.values(T.k))await o(x[0]).click()}
if(T.t=='kazan')for(const [j,p] of T.p.entries()){if(wrong)for(const [i,v] of T.g.entries())if(v!=p[1]&&!T.p.slice(0,j).some(x=>x[1]==v)){await $(`[data-g="${i}"]`).click();await bad()}await $(`[data-g="${T.g.indexOf(p[1])}"]`).click()}
if(T.t=='coin')for(const i of [0,1,2])await $(`[data-m="${i}"]`).click();
if(T.t=='box'){for(const i of [0,1,2,3])await $(`[data-v="${i}"]`).click();const o=v=>$('#qs button').filter({hasText:v});if(wrong)for(const v of ['Мама','Дядя']){await o(v).click();await bad()}await fits();if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_box2.png`});await o('Учительница').click()}
if(T.t=='under'){await $('#w .go').click();const o=v=>$('.opts button').filter({hasText:v});if(wrong)for(let i=0;i<3;i++){if((await $(`[data-o="${i}"]`).innerText()).replace(/\u00a0/g,' ')==T.a)continue;await $(`[data-o="${i}"]`).click();await bad()}await fits();if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}under2.png`});await o(T.a).click()}
await good();if(shots&&SHOTS&&k%3==0)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}_ok.png`});await fits();await click('Дальше')}
for(;;){assert(++k<40);const T=await T_();seen.add(JSON.stringify(T.p||T.s||T.x||T.h));await fits();
if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}.png`});
if(T.t=='end')break;await step(T);
if(k==7){await g.reload();assert.equal((await T_()).t!=undefined,true);assert.equal(await g.evaluate(l=>JSON.parse(localStorage.getItem('atlas-lit')).L[l].i,les),7,n+': шаг потерян')}}
const A=await g.evaluate(()=>JSON.parse(localStorage.getItem('atlas-lit'))),info=await g.evaluate(()=>Miry.lit.info);
assert.equal(k,info.steps[les]);assert.equal(A.L[les].d,1);assert.equal(A.L[les].i,info.steps[les]-1);
assert.deepEqual(Object.keys(A.L[les].s).sort(),[...info.sk[les]].sort(),n+': умения');
const sum=Object.values(A.L[les].s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);assert.equal(sum[1],9);assert.equal(sum[0],wrong?0:9,n+': счёт');
if(wrong)for(const _ of info.sk[les]){if(!await $('#panel .go').filter({hasText:'Потренировать'}).count())break;await click('Потренировать');for(let i=0;i<3;i++){await fits();const T=await T_();assert.notEqual(T.t,'end');const w0=wrong;wrong=false;await step(T);wrong=w0}assert.equal((await T_()).t,'end')}
await click('На карту');assert.equal(await $('[data-l]').count(),info.les.length);await $('#map').click();await $('#atlas').waitFor({state:'visible'});
await c.close();console.log('ок',n,k,'экранов')}
/* третий аргумент: часть прогона, например 0/7, чтобы запускать части одновременно */
const [PA,PN]=(process.argv[4]||'0/1').split('/'),ON=i=>i%PN==PA;let q=0;
for(const [w,h] of [[390,844],[320,568],[360,640],[720,900],[1100,700]])for(const les of ONLY)for(const wrong of [false,true])if(ON(q++))await run(w,h,wrong,les,!wrong);
for(let i=0;i<4;i++)for(const les of ONLY)if(ON(q++))await run(390,664,i%2==0,les);
assert.deepEqual(errs,[]);console.log('Все уроки пройдены, разных экранов:',seen.size);await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
