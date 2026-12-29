/* Проходит все уроки математики верными и неверными ответами на разных экранах. node proverka/uroki.js [папка для снимков] */
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{start}=require('./server');const SHOTS=process.argv[2];
(async()=>{const {s,url}=await start(path.join(__dirname,'..')),b=await chromium.launch(),errs=[];
async function run(w,h,wrong,les,shots){const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce',serviceWorkers:'block'}),g=await c.newPage(),n=`${w}x${h} урок ${les+1} ${wrong?'с ошибками':'без ошибок'}`;
g.on('pageerror',e=>errs.push(n+': '+e));const $=q=>g.locator(q),click=t=>$('#panel button.go').filter({hasText:t}).first().click(),k_=v=>$(`[data-k="${v}"]`).click(),o_=i=>$(`[data-o="${i}"]`).click();
const num=async v=>{for(const d of String(v))await k_(d);await click('Готово')};
const bad=async()=>{assert.equal(await $('.fb').count(),1,n);assert.equal(await $('.fb.ok').count(),0,n+': неверный ответ принят')};
await g.goto(url);await $('[data-w="0"]').click();await $(`[data-l="${les}"]`).click();let k=0,kinds=[];
for(;;){assert(++k<40);const T=await g.evaluate(()=>{const {t,a,b,fix,tot,o,p,q,r,u,kn,ask,ans,n,d,v,c,A,B,op,nums,me,s,top,den,val,pick,cs,g,sk}=__t();return{t,a,b,fix,tot,o,p,q,r,u,kn,ask,ans,n,d,v,c,A,B,op,nums,me,s,top,den,val,pick,cs,g,sk}});kinds.push(T.t);
assert(await g.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+': шире экрана');
if(shots&&SHOTS)await g.screenshot({path:`${SHOTS}/${w}_${les}_${String(k).padStart(2,0)}${T.t}.png`});
if(T.t=='end')break;if(T.t=='say'){await $('#panel .go').click();continue}
if(T.t=='rule'){await click('Увеличить');await click('Понятно');continue}if(T.t=='flip'){await click('Сравнить');await click('Понятно');continue}
if(T.t=='secret'){for(let i=0;i<4;i++)await click('Открыть');await click('Понятно');continue}if(T.t=='couple'){for(let i=0;i<5;i++)await click('Проверить');await click('Понятно');continue}
if(T.t=='level'){for(let i=0;i<4;i++)await click('Следующий');await click('Понятно');continue}if(T.t=='share'){for(let i=0;i<5;i++)await click('Ещё один');await click('Понятно');continue}
const pick3=async()=>{if(!T.pick)return;assert.equal(T.pick.filter(o=>o[1]).length,1);for(const [i,o] of T.pick.entries())if(wrong&&!o[1]){await $(`[data-c="${i}"]`).click();await bad()}await $(`[data-c="${T.pick.findIndex(o=>o[1])}"]`).click()};
/* дробь: пишет верх и низ; ответ проверки посчитан отдельно от кода урока */
const frac=async(a,b)=>{await $('[data-s="0"]').click();for(const d of String(a))await k_(d);await $('[data-s="1"]').click();for(const d of String(b))await k_(d);await click('Готово')},nod=(a,b)=>b?nod(b,a%b):a;
if(T.t=='scale'){const j=(p,m)=>(async()=>{for(let i=0;i<m;i++)await $(`[data-p="${p}"][data-d="1"]`).click()})();if(T.n){const go=()=>$('#panel .go').click();if(wrong){await go();await bad();await j('l',T.n);await go();await bad()}else await j('l',T.n);if(wrong){await j('r',T.n+1);await go();await bad();await $('[data-p="r"][data-d="-1"]').click()}else await j('r',T.n);await go()}
if(T.c>1){if(wrong){await click('Готово');await bad()}await j('p',T.c-1);await click('Готово')}assert.match(await $('.fb.ok').innerText(),new RegExp('весит '+T.val+'\\D'))}
if(T.t=='solve'){await pick3();let c=T.cs.reduce((a,x)=>a+x,0),q=T.n,r=c*T.val+q,once=wrong;const ans=async v=>{if(once){once=false;await num(v+1);await bad();await num(999);await bad()}await num(v)};
if(T.cs.length>1)await ans(c);const act=async ok=>{const o=(await $('[data-a]').allInnerTexts());if(wrong)for(const [i,t] of o.entries())if(t!=ok){await $(`[data-a="${i}"]`).click();await bad()}const i=o.indexOf(ok);assert(i>=0,n+' нет действия '+ok+o);await $(`[data-a="${i}"]`).click()};
if(q){await act('− '+q);r-=q;await ans(r)}if(c>1){await act('÷ '+c);r/=c;await ans(r)}assert.equal(r,T.val);assert((await $('#eq').innerText()).endsWith('= '+r))}
if(T.t=='cake'){const g0=(a,b)=>nod(a,b);let k=1;while(T.n*k%T.g)k++;assert(k<7&&T.d*k<=24,n+JSON.stringify(T));if(wrong&&k>1){await click('Раздать');await bad()}for(let i=1;i<k;i++)await $('[data-d="1"]').click();await click('Раздать');const e=T.n*k/T.g,D=T.d*k;if(wrong){if(T.n*k!=D){await frac(e,T.n*k);await bad()}await frac(99,1);await bad()}await frac(e,D)}
if(T.t=='turn'){await pick3();const f=i=>$(`[data-f="${i}"]`).click(),ch=async()=>{await click('Проверить запись')};if(wrong){await ch();await bad();await f(1);await ch();await bad();await f(1);await f(2);await ch();await bad();await f(0);await ch();await bad();await f(0);await f(1)}else{await f(1);await f(2)}await ch();
const a=T.n,b=T.d*T.g,q=nod(a,b);if(wrong){await frac(T.n*T.g,T.d);await bad();await frac(T.n,T.d+T.g);await bad()}if(T.sk=='cutf'){assert(q>1);await frac(a,b);await bad();assert.match(await $('.fb').innerText(),/короче/);await frac(a/q,b/q)}else await frac(a,b)}
if(T.t=='machine'){for(let i=0;i<4;i++)await click('Бросить');await click('Понятно');continue}
/* машина: ставит число, нажимает знаки по порядку; ответ считает сама, без кода урока */
const mach=async(top,den)=>{let v=0,sg=1;for(const x of top){if(typeof x=='string'){sg=x=='+'?1:-1;continue}v+=sg*(x.c?x.c*T.val:x)}if(den)v/=den;assert(Number.isInteger(v)&&v>0,n+': значение '+v+JSON.stringify(T));
if(wrong&&den){await $('[data-bar]').click();await bad()}await $('[data-z]').click();let once=wrong;
for(let q=0;q<6&&!await $('.fb.ok').count();q++){if(!await $('#an').count()){const o=await $('[data-op]').allInnerTexts();let i=o.indexOf('×');if(i<0)i=0;if(wrong){if(o.length>1){await $('[data-op]').nth(o.indexOf('×')?0:1).click();await bad()}if(den&&o.length){await $('[data-bar]').click();await bad()}}if(o.length)await $('[data-op]').nth(i).click();else await $('[data-bar]').click()}
const m=(await $('.known').last().innerText()).match(/(\d+) (.) (\d+)/),[x,y]=[+m[1],+m[3]],r=m[2]=='+'?x+y:m[2]=='−'?x-y:m[2]=='×'?x*y:x/y;if(once){once=false;await num(r+1);await bad();await num(999);await bad()}await num(r)}
const f=(await $('.fb.ok').innerText()).match(/= (\d+)\.$/);assert.equal(+f?.[1],v,n+JSON.stringify(T))};
if(T.t=='calc'){if(T.pick){assert.equal(T.pick.filter(o=>o[1]).length,1);for(const [i,o] of T.pick.entries())if(wrong&&!o[1]){await $(`[data-c="${i}"]`).click();await bad()}await $(`[data-c="${T.pick.findIndex(o=>o[1])}"]`).click()}await mach(T.top,T.den)}
if(T.t=='pack'){const j=(p,d)=>$(`[data-p="${p}"][data-d="${d}"]`).click();if(wrong){await click('Отправить');await bad();const e=T.c?-Math.sign(T.c):1,m=T.c?Math.abs(T.c):T.n;for(let i=0;i<m;i++)await j('c',e);await click('Отправить');await bad();for(let i=0;i<m;i++)await j('c',-e)}for(let i=1;i<T.n;i++)await j('n',1);for(let i=0;i<Math.abs(T.c);i++)await j('c',Math.sign(T.c));await click('Отправить')}
if(T.t=='expr'){const w=async(x,o,y)=>{for(const i of [0,1,2])if((await $(`[data-s="${i}"]`).innerText()).match(/[^?\s]/))await $(`[data-s="${i}"]`).click();for(const z of [x,o,y])await $(`[data-v="${z}"]`).click();await click('Наклеить')};
if(wrong){await click('Наклеить');await bad();for(const o of ['+','−','×','÷'])if(o!=T.op){await w(T.A,o,T.B);await bad()}if('−÷'.includes(T.op)){await w(T.B,T.op,T.A);await bad()}if(T.me){await w(T.A,'÷',T.me);await bad();assert.match(await $('.fb').innerText(),/забыли/)}await w(T.v,T.op,T.v);await bad()}
if('+×'.includes(T.op)&&k%2)await w(T.B,T.op,T.A);else await w(T.A,T.op,T.B)}
if(T.t=='sel'){assert.equal(T.o.filter(o=>o[1]).length,2);if(wrong)for(const i of [0,1,2,3])if(!T.o[i][1]){await o_(i);await click('Проверить');await bad();await o_(i)}const ok=[0,1,2,3].filter(i=>T.o[i][1]);if(wrong){await o_(ok[0]);await click('Проверить');await bad();await o_(ok[0])}for(const i of ok)await o_(i);await click('Проверить')}
if(T.t=='train'){if(wrong){await click('Записать');await bad()}for(let i=0;i<T.b;i++)await $('[data-d="1"]').click();await click('Записать');const v=T.op=='+'?T.a+T.b:T.a-T.b;if(wrong){await num(T.op=='+'?T.a:T.a+T.b);await bad();await num(99);await bad()}await num(v)}
if(T.t=='join'){let s=T.s,first=true;const tap=i=>$(`[data-t="${i}"]`).click(),read=async()=>g.evaluate(()=>[...document.querySelectorAll('[data-t]')].map(e=>{const b=e.querySelector('b').textContent,v=b.replace(/\d/g,''),n=v?+(b.replace(/\D/g,'')||1):+b;return[e.querySelector('em').textContent=='−'?-n:n,v]}));
if(wrong){await click('Короче');await bad();const i=s.findIndex(x=>x[1]),j=s.findIndex(x=>!x[1]);if(j>=0){await tap(i);await tap(j);await bad();assert.match(await $('.fb').innerText(),/разные/)}}
for(let q=0;q<6;q++){s=await read();let pr;for(let i=0;i<s.length;i++)for(let j=s.length-1;j>i;j--)if(s[i][1]==s[j][1])pr=[i,j];if(!pr)break;await tap(pr[1]);await tap(pr[0]);const v=s[pr[0]][0]+s[pr[1]][0];assert(v>0,n+': ушли за ноль '+JSON.stringify(s));if(wrong&&first){await num(v+20);await bad();first=false}await num(v)}
if(T.val){await click('Короче');const w=[0,0];T.s.forEach(([m,v])=>w[v?0:1]+=m);await mach([{c:w[0]},'+',w[1]],0)}else{await click('Короче');const f=await read(),sum=x=>T.s.filter(y=>!!y[1]==x).reduce((a,y)=>a+y[0],0);for(const [m,v] of f)assert.equal(m,sum(!!v),n+JSON.stringify(T.s))}}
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
/* несколько окон сразу, чтобы проверка шла быстрее */
const Q=[];for(const [w,h] of [[390,844],[360,640],[720,900],[320,568],[1100,700]])for(const les of [0,1,2,3,4,5,6])for(const wrong of [false,true])Q.push([w,h,wrong,les,!wrong&&w<400]);
for(let i=0;i<28;i++)Q.push([390,664,i%14<7,i%7]);if(process.env.LES)for(let i=Q.length;i--;)if(!process.env.LES.includes(Q[i][3]))Q.splice(i,1);
await Promise.all([1,2,3,4].map(async()=>{while(Q.length)await run(...Q.shift())}));
/* прогресс из версии с двумя уроками остаётся, новые уроки пустые; глава «Алгебра» стоит первой */
{const c=await b.newContext({serviceWorkers:'block'}),g=await c.newPage();await g.goto(url);await g.evaluate(()=>localStorage.setItem('math6-otnosheniya',JSON.stringify({c:1,L:[{i:15,s:{mix:[3,4]},d:1},{i:7,s:{frac:[1,2]}}]})));await g.reload();await g.locator('[data-w="0"]').click();await g.waitForSelector('[data-l]');
assert.deepEqual(await g.locator('[data-l]').evaluateAll(a=>a.map(e=>[e.dataset.l,e.querySelector('i').textContent])),[['2','1'],['3','2'],['4','3'],['5','4'],['6','5'],['0','6'],['1','7']]);
const t=await g.locator('[data-l]').allInnerTexts();assert.match(t[0],/Начать/);assert.match(t[5],/Пройден, с первой попытки 3 из 4/);assert.match(t[6],/шаг 8 из 16/);await g.locator('[data-l="2"]').click();const A=await g.evaluate(()=>JSON.parse(localStorage.getItem('math6-otnosheniya')));assert.equal(A.L.length,7);assert.equal(A.L[0].d,1);assert.equal(A.L[1].i,7);assert.deepEqual(A.L[1].s,{frac:[1,2]});
const I=await g.evaluate(()=>Miry.math.info);assert.deepEqual(I.sk.map(x=>x.length),[4,5,5,5,5,5,5]);await c.close()}
assert.deepEqual(errs,[]);console.log('Все уроки пройдены, ошибок нет');await b.close();s.close()})().catch(e=>{console.error(e);process.exit(1)});
