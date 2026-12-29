/* Живая сцена, общая для всех островов. Мир рисует свою картинку как обычно (svg в #scene с меткой data-m),
   а этот слой раскладывает её на планы и добавляет объём, свет, воздух и движение.
   Первые два ребёнка svg с классом live или hop считаются героями: слева кот, справа гость. */
window.Scena=(()=>{
const NS='http://www.w3.org/2000/svg',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* в Safari фильтры света рисуются размыто, там остаются тени и свет без объёма */
const safari=/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent)||/iP(hone|ad|od)/.test(navigator.userAgent);
const N=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];

/* ---------- что висит и плавает наверху, выше обычной картинки (y меньше нуля) ---------- */
const lamp=(x,l,c)=>`<g class="z-sway" style="transform-origin:${x}px -420px"><path d="M${x}-420v${420+l}" stroke="#2b3338" stroke-width="3"/><path d="M${x-90} ${l+190}l66-176h48l66 176z" fill="url(#z-luch)"/><path d="M${x-26} ${l+16}q2-26 26-28q24 2 26 28z" fill="${c}"/><path d="M${x+6} ${l-10}q18 5 20 26h-12q0-16-8-26z" fill="#000" opacity=".18"/><ellipse cx="${x}" cy="${l+16}" rx="26" ry="5" fill="#fff3c4"/><circle cx="${x}" cy="${l+19}" r="7" fill="#fffbe6"/></g>`;
const cloud=(x,y,k,t)=>`<g class="z-cloud" style="animation-duration:${t}s;animation-delay:${-t*((x+500)/1300)}s"><path transform="translate(-600 ${y}) scale(${k})" d="M22 52q-22 0-20-17q3-14 20-13q8-22 32-20q20 1 26 17q14-9 27 1q9-2 20 5q22 0 21 14q-1 13-20 13z" fill="#fff" opacity=".8"/></g>`;
const birds=(y,c,t)=>`<g class="z-fly" style="animation-duration:${t}s"><g fill="none" stroke="${c}" stroke-width="2.500" stroke-linecap="round">${[[0,0],[22,9],[44,-3]].map(([x,d],i)=>`<path class="z-flap" style="animation-delay:${-i*.2}s" d="M${x-620} ${y+d}q6-7 9 0q3-7 9 0"/>`).join('')}</g></g>`;
const rope=(x,y,h,g)=>`<g class="z-sway" style="transform-origin:${x}px ${y}px;animation-delay:${-x%5}s"><path d="M${x} ${y}v${h}" stroke="#3a2a1e" stroke-width="2"/><g transform="translate(${x} ${y+h})">${g}</g></g>`;
const beam=(y,c,d)=>`<path d="M-600 ${y}h1600v16h-1600z" fill="${c}"/><path d="M-600 ${y+11}h1600v5h-1600z" fill="${d}"/>`;
const bulbs=(y,n=9)=>{let s=`<path d="M-600 ${y}${Array.from({length:13},()=>'q60 34 120 0').join('')}" fill="none" stroke="#2b3338" stroke-width="2"/>`;for(let i=0;i<n*3;i++){const x=-330+i*40,k=((x+600)%120)/120;s+=`<circle class="z-bulb" style="animation-delay:${-(i*.37)%3}s" cx="${x}" cy="${y+68*k*(1-k)+6}" r="5" fill="${['#ffc438','#ff7a5c','#7ad4ee','#9be08a'][i%4]}"/>`}return s};
const herb=c=>`<g fill="${c}"><path d="M0 0q-16 10-10 34q10-6 10-34zM0 0q16 10 10 34q-10-6-10-34zM0 0q-5 18 0 42q5-24 0-42z"/></g><path d="M-5 2h10v5h-10z" fill="#d92b57"/>`;
const plane=`<path d="M-34 6q30-14 66-6q8 3 8 7t-8 5h-58z" fill="#d92b57"/><path d="M-32 6l-10-16h10l10 13z" fill="#a81d42"/><path d="M-4 8l-16 18h12l22-18z" fill="#ffc438"/><path d="M-2-2l-8-14h9l15 13z" fill="#e0a21c"/><circle cx="18" cy="4" r="4" fill="#bfe9f2"/><ellipse class="z-prop" cx="42" cy="6" rx="2.500" ry="13" fill="#fff" opacity=".8"/>`;
const atom=`<g fill="none" stroke="#fff" stroke-width="2.500" opacity=".85"><ellipse rx="30" ry="11"/><ellipse rx="30" ry="11" transform="rotate(60)"/><ellipse rx="30" ry="11" transform="rotate(120)"/></g><circle r="8" fill="#ffc438"/><g class="z-spin"><circle cx="30" r="5" fill="#ff7a5c"/><circle cx="-15" cy="26" r="5" fill="#7ad4ee"/><circle cx="-15" cy="-26" r="5" fill="#9be08a"/></g>`;
const balloon=`<g class="z-float"><path d="M-30-40a30 32 0 0 1 60 0q0 22-22 40h-16q-22-18-22-40z" fill="#d92b57"/><path d="M-12-70q-10 34 6 70h12q16-36 6-70q-12-4-24 0z" fill="#ffc438"/><path d="M8 0q22-18 22-40a30 32 0 0 0-14-27q8 34-14 67z" fill="#000" opacity=".12"/><path d="M-8 0l2 14M8 0l-2 14" stroke="#7a4326" stroke-width="1.500"/><path d="M-8 14h16l-2 11h-12z" fill="#9a5a34"/></g>`;
const flags=y=>Array.from({length:27},(_,i)=>{const x=-420+i*42,k=((x+600)%120)/120,v=y+68*k*(1-k);return`<path class="z-flag" style="animation-delay:${-i*.3}s;transform-origin:${x}px ${v}px" d="M${x-9} ${v}h18l-9 20z" fill="${['#d92b57','#2f9fc4','#ffc438','#5fbf5a'][i%4]}"/>`}).join('');
const stal=(x,h,w,c)=>`<path d="M${x-w} -420h${2*w}l-${w*.7} ${420+h*.5}l-${w*.3} ${h*.5}l-${w*.35}-${h*.5}z" fill="${c}"/>`;
/* sky: воздух; svet: где источник света в долях сцены; p: частицы */
const M={
lavka:{v:beam(-60,'#7a4326','#5b301a')+rope(40,-46,24,herb('#5fa04c'))+rope(150,-46,14,herb('#8fbf5a'))+rope(330,-46,26,herb('#4d8f63'))+rope(-70,-46,20,herb('#8fbf5a'))+rope(480,-46,18,herb('#5fa04c'))+lamp(240,-30,'#ffc438'),sv:'255,205,120',at:'24% 35%',p:'pyl'},
dolina:{v:cloud(-300,-20,.9,90)+cloud(100,-120,1.3,120)+cloud(300,-70,.7,75)+birds(10,'#3c6e74',46)+`<g transform="translate(330 -50)">${balloon}</g>`,sv:'255,240,190',at:'49% 30%',p:'pux'},
lab:{v:rope(200,-420,350,atom)+lamp(76,-62,'#fffaf1')+lamp(326,-62,'#fffaf1'),sv:'215,255,240',at:'18% 25%',p:'pyl'},
pustynya:{v:cloud(-200,-80,1,140)+cloud(200,-150,1.3,110)+birds(-20,'#8a4a2a',38),sv:'255,244,205',at:'55% 28%',p:'pesok'},
peshchera:{v:stal(-40,-20,26,'#4a3528')+stal(60,-70,30,'#5b4434')+stal(150,-100,20,'#4a3528')+stal(240,-86,26,'#5b4434')+stal(330,-40,30,'#4a3528')+stal(430,-10,24,'#5b4434'),sv:'255,170,80',at:'50% 88%',p:'iskry',m:1},
cherdak:{v:`<path d="M-600-120l800-260 800 260v-24l-800-260-800 260z" fill="#2f2145"/>`+bulbs(-36)+rope(330,-120,40,'<path d="M-11 0h22l5 34h-32z" fill="#ffc438" class="z-bulb"/><path d="M-13-5h26v6h-26zM-17 33h34v6h-34z" fill="#7a4326"/>'),sv:'255,225,150',at:'50% 24%',p:'pyl'},
derevnya:{v:cloud(-260,-30,1,95)+cloud(60,-130,1.300,130)+cloud(280,-60,.8,80)+birds(0,'#4a6f86',42),sv:'255,240,190',at:'49% 24%',p:'pux'},
byuro:{v:`<path d="M-600-46${Array.from({length:13},()=>'q60 34 120 0').join('')}" fill="none" stroke="#7a4326" stroke-width="2"/>`+flags(-46)+rope(96,-420,300,plane)+lamp(320,-84,'#2f9fc4'),sv:'255,240,200',at:'50% 30%',p:'pyl'},
lager:{v:`<g fill="#fff">${Array.from({length:46},(_,i)=>`<circle class="z-star" style="animation-delay:${-(i*.7)%4}s" cx="${-300+(i*i*37+i*113)%1000}" cy="${-190+(i*i*29+i*71)%205}" r="${1+i%3*.6}"/>`).join('')}</g><path class="z-meteor" d="M330-150l46-20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,sv:'255,170,80',at:'50% 84%',p:'iskry',m:1},
masterskaya:{v:beam(-84,'#7a4326','#5b301a')+bulbs(-68)+rope(300,-70,22,`<g transform="scale(-1 1)">${plane}</g>`)+lamp(150,-52,'#d92b57'),sv:'255,225,150',at:'16% 32%',p:'pyl'},
dom:{v:rope(66,-420,392,'<path d="M-16 0l16-34 16 34" fill="none" stroke="#3a2a1e" stroke-width="2"/><g fill="#3f9150"><path d="M-4 2q-34-10-38 26q26 0 38-26zM4 2q34-10 38 22q-26 2-38-22z"/></g><g fill="#5fb56a"><path d="M-6 4q-26 4-22 40q20-12 22-40zM6 4q26 4 20 46q-20-14-20-46zM0 0q-16-14-4-28q16 8 4 28z"/></g><path d="M-20 0h40l-7 26h-26z" fill="#d97b4a"/><path d="M8 0h12l-7 26h-9z" fill="#b45c30"/><path d="M-22-3h44v7h-44z" fill="#e8925f"/>')+lamp(330,-70,'#ffc438')+`<rect x="150" y="-84" width="74" height="54" rx="4" fill="#fffaf1"/><path d="M157-77h60v40h-60z" fill="#7cc8e4"/><path d="M157-50q16-18 30-5q14-14 30 3v15h-60z" fill="#8fc96a"/>`,sv:'255,245,205',at:'46% 30%',p:'pyl'}};

const CSS=`
#scene .zh,#scene .zl,#scene .zl>div,#scene .zl>div>div,#scene canvas.zc,#scene .z-l{position:absolute;inset:0}
#scene .zh{overflow:hidden}
#scene .zl{will-change:transform;transition:translate .5s cubic-bezier(.2,.7,.3,1)}
#scene .zl svg{position:absolute;inset:0;overflow:visible}
#scene .zg{pointer-events:none}#scene .zg svg>*{pointer-events:auto;cursor:pointer}
.z-l{pointer-events:none;transition:opacity .6s}
.z-l.a{animation:z-dysh 7s infinite ease-in-out}
.zi{transform-origin:var(--ox) var(--oy);will-change:transform;animation:z-vdox 3.4s infinite ease-in-out}.zg.b .zi{animation-duration:2.900s;animation-delay:-1.200s}
.zact{transform-origin:var(--ox) var(--oy);will-change:transform}
@keyframes z-vdox{0%,100%{transform:none}50%{transform:scale(.988,1.022)}}
@keyframes z-dysh{50%{opacity:.72}}
.z-eye{transform-box:fill-box;transform-origin:50% 50%;animation:z-mig 4.600s infinite}.zg.b .z-eye{animation-delay:-2.100s}
@keyframes z-mig{0%,94%,100%{scale:1 1}97%{scale:1 .08}}
.z-zr{translate:var(--gx,0) var(--gy,0);transition:translate .22s}
.z-sway{animation:z-sway 6s infinite ease-in-out}@keyframes z-sway{0%,100%{transform:rotate(-1.600deg)}50%{transform:rotate(1.600deg)}}
.z-cloud{animation:z-cloud 90s infinite linear}@keyframes z-cloud{from{transform:translateX(0)}to{transform:translateX(1500px)}}
.z-fly{animation:z-fly 40s infinite linear}@keyframes z-fly{from{transform:translate(0,20px)}to{transform:translate(1500px,-50px)}}
.z-flap{transform-box:fill-box;transform-origin:50% 100%;animation:z-flap .7s infinite ease-in-out}@keyframes z-flap{50%{transform:scaleY(.2)}}
.z-bulb{animation:z-bulb 3s infinite}@keyframes z-bulb{50%{opacity:.55}}
.z-star{animation:z-bulb 4s infinite}
.z-prop{transform-box:fill-box;transform-origin:50% 50%;animation:z-flap .14s infinite}
.z-spin{animation:z-spin 9s infinite linear}@keyframes z-spin{to{transform:rotate(360deg)}}
.z-float{animation:z-float 7s infinite ease-in-out}@keyframes z-float{50%{transform:translate(8px,-14px)}}
.z-flag{animation:z-sway 2.400s infinite ease-in-out}
.z-meteor{animation:z-met 9s infinite}@keyframes z-met{0%,90%{transform:translate(0,0);opacity:0}92%{opacity:1}100%{transform:translate(-260px,113px);opacity:0}}
#world #panel{overflow-x:hidden}
/* правая половина: появление заданий, отклик кнопок и ответов */
#w.z-nov>*{animation:z-vverx .42s both cubic-bezier(.2,.9,.3,1.200)}#w.z-nov>:nth-child(2){animation-delay:.06s}#w.z-nov>:nth-child(3){animation-delay:.12s}#w.z-nov>:nth-child(n+4){animation-delay:.18s}
@keyframes z-vverx{from{transform:translateY(22px) scale(.97);opacity:0}}
#panel button:not(:disabled){transition:scale .16s cubic-bezier(.3,1.800,.5,1),background .15s}#panel button:not(:disabled):active{scale:.95}
@media(hover:hover){#panel button:not(:disabled):hover{scale:1.018}}
#fb .fb{animation:z-fb .38s cubic-bezier(.2,1.500,.4,1)}#fb .fb.ok{animation-name:z-ok}
@keyframes z-fb{0%{transform:translateX(-10px)}40%{transform:translateX(7px)}}
@keyframes z-ok{0%{transform:scale(.86);opacity:0}}
#w svg.pic{background:radial-gradient(90% 80% at 30% 15%,#f6fcfb,#cde5e6);box-shadow:inset 0 0 0 2px #fff8,inset 0 -10px 22px #0d4d5518,0 3px 0 #0d4d5514}
#dots i{transition:background .3s}#dots i.z-now{animation:z-now .6s cubic-bezier(.2,1.600,.4,1)}@keyframes z-now{0%{transform:scale(.4,1)}50%{transform:scale(1.050,1.900)}}
.z-iskra{position:fixed;left:0;top:0;z-index:15;width:22px;height:22px;margin:-11px;pointer-events:none}`;
const DEFS=`<svg id="z-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="z-luch" x2="0" y2="1"><stop stop-color="#fff0b8" stop-opacity=".5"/><stop offset="1" stop-color="#fff0b8" stop-opacity="0"/></linearGradient>
<radialGradient id="z-ten"><stop stop-color="#000" stop-opacity=".42"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="z-obem" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="7" result="b"/>
<feDiffuseLighting in="b" surfaceScale="7" diffuseConstant="1.080" lighting-color="#fff6e6" result="d"><feDistantLight azimuth="232" elevation="58"/></feDiffuseLighting>
<feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".95" k2=".12" k3="0" k4="0" result="l"/>
<feSpecularLighting in="b" surfaceScale="5" specularConstant=".42" specularExponent="16" lighting-color="#fff" result="s"><feDistantLight azimuth="232" elevation="52"/></feSpecularLighting>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feMerge result="m"><feMergeNode in="l"/><feMergeNode in="s2"/></feMerge><feComposite in="m" in2="SourceAlpha" operator="in"/></filter>
<filter id="z-obem2" x="-6%" y="-6%" width="112%" height="116%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b"/><feDiffuseLighting in="b" surfaceScale="4" diffuseConstant="1.080" lighting-color="#fff6e6" result="d"><feDistantLight azimuth="232" elevation="60"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1=".9" k2=".16" k3="0" k4="0" result="l"/><feComposite in="l" in2="SourceAlpha" operator="in" result="m"/><feOffset in="b" dx="3" dy="5" result="o"/><feComponentTransfer in="o" result="t"><feFuncR type="linear" slope="0"/><feFuncG type="linear" slope="0"/><feFuncB type="linear" slope="0"/><feFuncA type="linear" slope=".3"/></feComponentTransfer><feMerge><feMergeNode in="t"/><feMergeNode in="m"/></feMerge></filter></defs></svg>`;

let sc,zh,cv,cx,mo,mo2,ro,raf=0,parts=[],cur='',g=[],timer,k=1,ox=0,base=0,W=0,H=0,gazeT;
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
const svg=()=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 400 260');s.setAttribute('preserveAspectRatio','xMidYMax meet');return s};

/* ---------- раскладка картинки на планы ---------- */
function take(){const s=sc?.querySelector(':scope>svg');if(!s)return;const m=s.dataset.m||'lavka',T=M[m]||M.lavka,ch=[...s.children],who=ch.filter(e=>e.matches('.live,.hop')).slice(0,2);
s.remove();if(!zh){zh=el('div','zh');zh.innerHTML='<div class="zl z0"></div><div class="z-l a"></div><canvas class="zc"></canvas><div class="zl zg a"></div><div class="zl zg b"></div><div class="zl z3"></div><div class="z-l v"></div>';sc.prepend(zh);cv=zh.querySelector('canvas');cx=cv.getContext('2d');zh.addEventListener('pointerdown',poke);cur='';g=[]}
const [bk,li,,c1,c2,fr,vi]=zh.children,ib=ch.indexOf(who[0]),ie=ch.indexOf(who[who.length-1]);
const B=svg(),F=svg();
if(m!=cur){cur=m;const out=T.p=='pux'||T.p=='pesok';const d=svg();d.innerHTML=T.v;d.setAttribute('class','z-verh');bk.replaceChildren(d);
li.style.background=`radial-gradient(60% 55% at ${T.at},rgba(${T.sv},${T.m?.34:.4}),rgba(${T.sv},0))`;
vi.style.background=`radial-gradient(75% 70% at 50% 55%,transparent 55%,rgba(8,20,34,${T.m?.46:out?.14:.28})),linear-gradient(rgba(8,20,34,${T.m?.22:out?0:.16}),transparent 35%)`;seed(T.p)}
ch.slice(0,ib<0?ch.length:ib).forEach(e=>B.append(e));if(ie>=0)ch.slice(ie+1).forEach(e=>F.append(e));
volume(B);volume(F);
/* верхние украшения лежат поверх стены, но под полками и окнами: сразу после первых заливок */
const v=bk.querySelector('.z-verh');bk.querySelector('svg:not(.z-verh)')?.remove();bk.prepend(B);bk.append(v);
/* тени под героями */
who.forEach((_,i)=>{const e=document.createElementNS(NS,'ellipse');e.setAttribute('cx',i?338:74);e.setAttribute('cy',231);e.setAttribute('rx',58);e.setAttribute('ry',9);e.setAttribute('fill','url(#z-ten)');F.append(e);const f=F.querySelector('path');if(f)F.insertBefore(e,F.children[Math.min(2,F.children.length-1)])});
fr.replaceChildren(F);
[c1,c2].forEach((c,i)=>hero(c,who[i],i));size()}

/* объём предметам: соседние неподвижные рисунки собираем вместе, землю, стены и всё движущееся не трогаем */
const flat=e=>e.tagName=='defs'||e.hasAttribute('stroke')&&e.tagName=='g'||/^M-?(6|10)00/.test(e.getAttribute('d')||'')||e.matches('[class]:not([class=""],.hop),[opacity]')||!!e.querySelector('[class]:not([class=""])')||e.tagName=='circle'&&+e.getAttribute('r')>19;
function volume(s){if(safari)return;let run=null;for(const e of [...s.children]){if(flat(e)){run=null;continue}if(!run){run=document.createElementNS(NS,'g');run.setAttribute('filter','url(#z-obem2)');e.before(run)}run.append(e)}}

function hero(c,e,i){if(!e){c.replaceChildren();g[i]=null;return}
const happy=e.classList.contains('hop'),html=e.innerHTML,old=g[i];e.removeAttribute('class');
if(old&&old.html==html){if(happy&&!old.happy)joy(i);old.happy=happy;return}
const eyes=document.createElementNS(NS,'g'),cs=[...e.querySelectorAll('circle')];let moved=false;
/* глаза: белый круг и зрачок. Переносим их на свой слой, чтобы моргание не пересчитывало объём */
const wh=cs.filter(x=>+x.getAttribute('r')==6&&x.getAttribute('fill')=='#fff'),bl=cs.filter(x=>+x.getAttribute('r')==3&&x.getAttribute('fill')=='#15323a');
const plain=x=>{for(let p=x.parentNode;p&&p!=e;p=p.parentNode)if(p.classList?.length)return false;return true};
if(wh.length==2&&bl.length==2&&plain(wh[0])){const par=wh[0].parentNode;let q=eyes;const chain=[];for(let p=par;p!=e;p=p.parentNode)chain.unshift(p);chain.forEach(p=>{const n=p.cloneNode(false);q.append(n);q=n});
wh.forEach((w,j)=>{const o=document.createElementNS(NS,'g');o.setAttribute('class','z-eye');w.setAttribute('r',6.6);bl[j].setAttribute('class','z-zr');bl[j].setAttribute('r',3.5);o.append(w,bl[j]);const h=document.createElementNS(NS,'circle');h.setAttribute('cx',+bl[j].getAttribute('cx')+1.200);h.setAttribute('cy',+bl[j].getAttribute('cy')-1.300);h.setAttribute('r',1.100);h.setAttribute('fill','#fff');h.setAttribute('class','z-zr');o.append(h);q.append(o)});moved=true}
const s1=svg();s1.append(e);const box=el('div','zact'),id=el('div','zi');id.append(s1);if(moved){const s2=svg();s2.append(eyes);id.append(s2)}box.append(id);
const fresh=!old||old.key!=key(html);c.replaceChildren(box);g[i]={html,happy,key:key(html),box,c};
/* внутри героя что-то движется само (крылья, вихрь): тогда без фильтра, иначе он считался бы каждый кадр */
if(!safari&&!e.getAnimations?.({subtree:true}).length)e.setAttribute('filter','url(#z-obem)');
if(fresh&&!calm)box.animate([{transform:`translateX(${i?120:-120}px) rotate(${i?8:-8}deg)`,opacity:0},{transform:`translateX(${i?-8:8}px) rotate(${i?-3:3}deg)`,opacity:1,offset:.7},{transform:'none'}],{duration:620,easing:'cubic-bezier(.2,.8,.3,1)'});
if(happy)joy(i)}
/* тот же герой с другим настроением узнаётся по первым контурам */
const key=h=>(h.match(/ d="[^"]{12,}"/)||[''])[0];

/* ---------- движения героев ---------- */
const act=(i,f,o)=>{const b=g[i]?.box;if(b&&!calm)b.animate(f,{easing:'ease-in-out',...o})};
const J=(h,r)=>[{transform:'none'},{transform:'scale(1.080,.88)',offset:.14},{transform:`translateY(${-h}px) scale(.95,1.070) rotate(${r}deg)`,offset:.4},{transform:'scale(1.090,.9)',offset:.68},{transform:'scale(.98,1.030)',offset:.84},{transform:'none'}];
const joy=i=>act(i,J(Math.max(16,H*.075),i?-5:5),{duration:720,iterations:2,delay:i?0:110});
const sad=()=>{act(0,[{transform:'none'},{transform:'rotate(-7deg) translateY(2px)',offset:.3},{transform:'rotate(-7deg) translateY(2px)',offset:.75},{transform:'none'}],{duration:1100});act(1,[{transform:'none'},{transform:'rotate(4deg)'},{transform:'rotate(-4deg)'},{transform:'rotate(3deg)'},{transform:'none'}],{duration:700});look(0,2.200,1200)};
const IDLE=[i=>act(i,[{transform:'none'},{transform:'rotate(5deg)',offset:.3},{transform:'rotate(5deg)',offset:.7},{transform:'none'}],{duration:1700}),i=>act(i,[{transform:'none'},{transform:'rotate(-5deg)',offset:.3},{transform:'rotate(-5deg)',offset:.7},{transform:'none'}],{duration:1700}),i=>act(i,J(H*.035,0),{duration:560}),i=>act(i,[{transform:'none'},{transform:'scale(1.030,.95)'},{transform:'scale(.98,1.040)'},{transform:'none'}],{duration:900})];
function look(x,y,ms=1400){if(!zh)return;zh.style.setProperty('--gx',x+'px');zh.style.setProperty('--gy',y+'px');clearTimeout(gazeT);gazeT=setTimeout(()=>{zh?.style.setProperty('--gx','0px');zh?.style.setProperty('--gy','0px')},ms)}
const panelSide=()=>innerWidth>=820?[2.400,-.4]:[0,2.200];
function poke(e){const r=sc.getBoundingClientRect(),i=e.target.closest?.('.zg.a')?0:e.target.closest?.('.zg.b')?1:-1;if(i<0)return;act(i,J(Math.max(14,H*.06),i?-9:9),{duration:620});Zvuk.tap(i?587:494);burst(e.clientX-r.x,e.clientY-r.y,9)}

/* ---------- частицы: пыль в луче, песок, искры, пух ---------- */
let kind='';
const spawn=(p={},any)=>{const a=any?Math.random():1;
if(kind=='iskry')return Object.assign(p,{x:ox+N(182,218)*k,y:H-(28+a*0)*k-(any?Math.random()*H*.6:0),vx:N(-9,9),vy:-N(24,60),r:N(1,2.600),t:0,l:N(1.600,3.800),c:pick(['255,196,56','255,138,60','255,225,140'])});
if(kind=='pesok')return Object.assign(p,{x:any?Math.random()*W:-10,y:N(H*.35,H),vx:N(50,130),vy:N(-6,6),r:N(.8,2),t:0,l:20,c:'255,241,207'});
if(kind=='pux')return Object.assign(p,{x:any?Math.random()*W:-10,y:N(0,H*.9),vx:N(8,24),vy:N(-4,5),r:N(1.200,3),t:any?N(0,8):0,l:N(14,24),c:'255,255,255'});
return Object.assign(p,{x:Math.random()*W,y:Math.random()*H,vx:N(-5,5),vy:N(-7,2),r:N(.8,2.400),t:any?N(0,6):0,l:N(6,11),c:'255,240,200'})};
function seed(p){size();kind=p;parts=[];if(!calm)for(let i=0;i<(p=='pesok'?34:28);i++)parts.push(spawn({},true))}
function burst(x,y,n){if(calm)return;for(let i=0;i<n;i++){const a=N(0,6.283),v=N(60,190);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,r:N(3,6),t:0,l:N(.6,1.100),c:pick(['255,196,56','217,43,87','122,212,238','255,250,241']),one:1,gr:320,a:a})}wake()}
let was=0;
function tick(t){raf=0;if(!zh||!zh.isConnected)return;if(document.hidden){return}
const d=Math.min(.05,(t-was)/1000||0);if(t-was>=30){was=t;const q=cv.width/W||1;cx.setTransform(q,0,0,q,0,0);cx.clearRect(0,0,W,H);
parts=parts.filter(p=>{p.t+=d;p.x+=p.vx*d+(p.one?0:Math.sin(p.t*1.300+p.r*9)*.25);p.y+=p.vy*d;if(p.gr)p.vy+=p.gr*d;const f=p.t/p.l;if(f>=1||p.x>W+20||p.y<-20||p.y>H+20){if(p.one)return false;spawn(p);return true}
const al=p.one?1-f:Math.min(1,f*5,(1-f)*3)*(kind=='pyl'?.5:.75);cx.fillStyle=`rgba(${p.c},${al})`;
if(p.one){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a+p.t*6);cx.beginPath();for(let i=0;i<10;i++){const r=i%2?p.r*.45:p.r,a=i*.628;cx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}cx.fill();cx.restore()}else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}return true})}
wake()}
const wake=()=>{if(!raf&&!calm)raf=requestAnimationFrame(tick)};

function size(){if(!zh)return;W=sc.clientWidth;H=sc.clientHeight;if(!W||!H)return;const q=Math.min(devicePixelRatio||1,1.500),w=Math.round(W*q),h=Math.round(H*q);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h;cv.style.cssText=`width:${W}px;height:${H}px`}
k=Math.min(W/400,H/260);ox=(W-400*k)/2;const oy=H-28*k;[74,338].forEach((x,i)=>{const c=zh.children[3+i];c.style.setProperty('--ox',ox+x*k+'px');c.style.setProperty('--oy',oy+'px')})}

/* ---------- отклик на задания ---------- */
const STAR='<svg viewBox="0 0 24 24"><path d="M12 1l3.200 7.200 7.800.8-5.900 5.200 1.700 7.800-6.800-4-6.800 4 1.700-7.800-5.900-5.200 7.800-.8z" fill="#ffc438" stroke="#e0a21c"/></svg>';
/* звёзды летят от ответа к полоске пути */
function stars(from){const to=document.querySelector('#dots i.on:last-of-type')||[...document.querySelectorAll('#dots i.on')].pop();const a=from.getBoundingClientRect(),o=[...document.querySelectorAll('#dots i.on')].pop()?.getBoundingClientRect()||a;
for(let i=0;i<7;i++){const s=el('div','z-iskra');s.innerHTML=STAR;document.body.append(s);const x=a.x+a.width*N(.1,.9),y=a.y+N(0,20),mx=x+N(-90,90),my=y-N(50,130);
s.animate([{transform:`translate(${x}px,${y}px) scale(0)`},{transform:`translate(${mx}px,${my}px) scale(1.200) rotate(${N(-160,160)}deg)`,offset:.45,easing:'ease-in'},{transform:`translate(${o.x+o.width/2}px,${o.y+4}px) scale(.35) rotate(360deg)`,opacity:.9}],{duration:N(850,1200),delay:i*45,easing:'ease-out',fill:'both'}).onfinish=()=>s.remove()}}
function seen(l){let task=false,f=null;for(const m of l){if(m.target.id=='dots')task=true;for(const n of m.addedNodes)if(n.nodeType==1&&n.matches('.fb'))f=n}
if(task){const w=document.getElementById('w'),d=[...document.querySelectorAll('#dots i.on')].pop();if(w&&!calm){w.classList.add('z-nov');setTimeout(()=>w.classList.remove('z-nov'),750);d?.classList.add('z-now')}look(...panelSide())}
if(f){if(f.classList.contains('ok')){if(!calm){stars(f);zh?.animate([{scale:1},{scale:1.030},{scale:1}],{duration:900,easing:'ease-in-out'})}look(...panelSide(),900);wake();burst(ox+200*k,H*.45,16)}else sad()}}
function move(e){if(!zh||calm||e.pointerType=='touch'&&e.type=='pointermove')return;const r=sc.getBoundingClientRect(),x=(e.clientX-r.x-r.width/2)/r.width,y=(e.clientY-r.y-r.height*.6)/r.height,c=(v,m)=>Math.max(-m,Math.min(m,v));look(c(x*6,2.600),c(y*5,2.300),2600);
if(e.pointerType=='touch')return;const X=c(x,1),Y=c(y,1);[[0,-5],[3,2],[4,2],[5,7]].forEach(([i,m])=>{zh.children[i].style.translate=`${X*m}px ${Y*m*.5}px`})}

return{mount(root){window.Scena.unmount();sc=root.querySelector('#scene');if(!sc)return;
if(!document.getElementById('z-defs')){document.body.insertAdjacentHTML('beforeend',DEFS);const s=el('style');s.textContent=CSS;document.head.append(s)}
take();mo=new MutationObserver(take);mo.observe(sc,{childList:true});
mo2=new MutationObserver(seen);const d=root.querySelector('#dots'),n=root.querySelector('#in');if(d)mo2.observe(d,{childList:true});if(n)mo2.observe(n,{childList:true,subtree:true});
ro=new ResizeObserver(size);ro.observe(sc);root.addEventListener('pointermove',move);root.addEventListener('pointerdown',move);document.addEventListener('visibilitychange',wake);
if(!calm)timer=setInterval(()=>{if(document.hidden||!zh)return;const r=Math.random();if(r<.5)pick(IDLE)(Math.random()*2|0);else look(N(-2.200,2.200),N(-1,1.800),1100)},2600);wake()},
unmount(){mo?.disconnect();mo2?.disconnect();ro?.disconnect();clearInterval(timer);clearTimeout(gazeT);if(raf)cancelAnimationFrame(raf);raf=0;document.removeEventListener('visibilitychange',wake);const r=sc?.closest('#world');r?.removeEventListener('pointermove',move);r?.removeEventListener('pointerdown',move);sc=zh=null;parts=[];g=[];cur=''},M,
/* готовые украшения верха для новых мест: Scena.M.имя={v:рисунок,sv:'r,g,b',at:'x% y%',p:'pyl|pesok|pux|iskry',m:1 если темно} */
D:{lamp,cloud,birds,rope,beam,bulbs,herb,plane,atom,balloon,flags,stal}}})();
