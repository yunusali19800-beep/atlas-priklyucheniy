/* Мир математики «Приключения в числах». Загружается из index.html при входе на остров.
   Ключи прогресса math6-otnosheniya и lavka-otnosheniya-1 не менять. */
{
const HTML=`<style>
#app{height:100%;display:flex;flex-direction:column}
#top{display:flex;align-items:center;gap:12px;padding:8px 16px;color:#fff;background:#0d4d55}
#top h1{flex:1;font-size:18px;line-height:1.1;margin:0;font-weight:800}
#dots{flex:1;display:flex;gap:4px}
#dots i{flex:1;height:8px;border-radius:4px;background:#2b7d86}
#dots i.on{background:var(--gold)}
.tb[hidden]{display:none}.tb{background:#2b7d86;color:#fff;border-radius:12px;height:44px;padding:0 12px;font-size:14px;font-weight:500}
#main{flex:1;min-height:0;display:flex;flex-direction:column}
#scene{position:relative;height:clamp(150px,31vh,300px);flex:none;overflow:hidden}#scene.sm{height:clamp(96px,19vh,220px)}b{white-space:nowrap}
.fx{position:absolute;inset:0;pointer-events:none}.fx i{position:absolute;top:-14px;width:10px;height:14px;border-radius:3px;animation:conf 1.5s forwards ease-in}
@keyframes conf{to{transform:translate(var(--dx),320px) rotate(var(--r));opacity:.2}}
.jet{animation:jet .5s forwards;transform-origin:50% 60px;transform-box:view-box}@keyframes jet{0%{transform:scaleY(0)}45%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}
.dr{opacity:0;animation:dr .4s .15s}@keyframes dr{0%{opacity:1}100%{transform:translate(var(--dx),-34px);opacity:0}}
.live{animation:live 3.4s infinite ease-in-out;transform-origin:50% 232px;transform-box:view-box}.l2{animation-duration:2.7s;animation-delay:-1s}@keyframes live{50%{transform:scaleY(1.025)}}
.turn{animation:turn .28s}@keyframes turn{from{transform:translateX(26px);opacity:0}}
@media (prefers-reduced-motion:reduce){.fx{display:none}}
#scene svg{overflow:visible;display:block;width:100%;height:100%}
#panel{flex:1;min-height:0;overflow:auto;background:var(--paper);border-radius:22px 22px 0 0;padding:18px 16px 24px}
#in{max-width:560px;margin:auto}
@media(min-width:820px){#main{flex-direction:row}#scene,#scene.sm{height:100%;width:50%}#panel{border-radius:0;padding:36px 32px}}
@keyframes up{to{transform:translateY(-26px);opacity:0}}
.bub{animation:up 1.8s infinite linear}
@keyframes hop{50%{transform:translateY(-7px)}}
.hop{animation:hop .5s 4}
</style>
<div id="app"><div id="top"><button id="map" class="tb">Атлас</button><h1 id="ttl">Приключения в числах</h1><div id="dots" aria-hidden="true"></div><button id="snd" class="z-btn"></button></div>
<div id="main"><div id="scene" aria-hidden="true"></div>
<style>
h2{font-size:clamp(23px,6vw,30px);line-height:1.12;margin:0 0 8px;font-weight:800}
p{margin:0 0 12px}
.go{display:block;width:100%;min-height:54px;border-radius:16px;background:var(--red);color:#fff;font-weight:700;font-size:19px;box-shadow:0 4px 0 #9d1a3b;margin-top:14px}
.go:active{transform:translateY(3px);box-shadow:0 1px 0 #9d1a3b}
.go.alt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.fb{border-radius:14px;padding:12px 14px;margin-top:12px;background:#ffe9b8}
.fb.ok{background:#cfeef6}.fb b{display:block;font-size:18px}
.mix{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
.jar{border-radius:16px;padding:10px;text-align:center;background:#fff;box-shadow:inset 0 0 0 2px var(--line)}
.jar>b{font-size:16px}
.cups{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;align-content:flex-start;min-height:52px;margin:8px 0}
.cups i{width:18px;height:22px;border-radius:2px 2px 6px 6px}
.pm{display:flex;align-items:center;justify-content:space-between}
.pm button{width:48px;height:48px;border-radius:14px;color:#fff;font-size:28px;font-weight:700;line-height:1}
.pm button:disabled{opacity:.25}
.pm span{font-size:28px;font-weight:800}
.opts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.opts button{min-height:62px;border-radius:16px;background:#fff;font-size:24px;font-weight:800;box-shadow:inset 0 0 0 2px var(--line)}
.opts button.sel{box-shadow:inset 0 0 0 4px var(--blue);background:#e4f5fa}
.big{font-size:52px;font-weight:800;text-align:center;line-height:1.1;margin:6px 0 10px}
.log{text-align:center;min-height:24px;color:#5b6c70}
.divs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.divs button{height:54px;border-radius:14px;background:var(--blue);color:#fff;font-size:21px;font-weight:700;background:#1d7f9f}
.bars{margin:4px 0 12px}
.row{display:grid;grid-template-columns:76px minmax(0,1fr);gap:8px;align-items:center;margin:7px 0}
.row>span{font-weight:500;font-size:15px}
.track{display:flex;align-items:center;gap:6px}
.seg{display:flex;height:38px;flex:none}
.seg i{flex:1;border:2px solid var(--paper);border-radius:7px;font-style:normal;font-weight:700;display:grid;place-items:center;font-size:15px;color:#fff}
.val{font-weight:800;font-size:19px;white-space:nowrap}
.known{font-weight:700;padding:7px 12px;background:#efe4cf;border-radius:10px;display:inline-block;font-size:16px}
.ans{height:54px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 3px var(--blue);font-size:30px;font-weight:800;display:grid;place-items:center;margin-bottom:8px}
.al{display:flex;gap:8px;align-items:center;margin-bottom:8px}.al .ans{flex:1;margin:0}
.keys{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.keys button{height:48px;border-radius:12px;background:#fff;font-size:21px;font-weight:700;box-shadow:inset 0 0 0 2px var(--line)}
.ask{font-weight:700;margin-bottom:8px}
.fr{display:inline-grid;vertical-align:middle;text-align:center;line-height:1.05;font-weight:700;margin:0 3px;font-size:.88em}.fr i{font-style:normal;padding:1px 3px}.fr i+i{border-top:2px solid}
.slots{display:flex;justify-content:center;align-items:center;gap:10px;margin:6px 0 12px}.slots.f{flex-direction:column;gap:6px}
.slots button{width:84px;height:58px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 3px var(--blue);font-size:30px;font-weight:800}.slots hr{width:104px;border:0;height:4px;border-radius:2px;background:var(--ink);margin:0}.slots b{font-size:34px}
.opts.one{grid-template-columns:minmax(0,1fr)}.opts.one button{font-size:17px;font-weight:500;min-height:54px;padding:6px 14px;text-align:left}
.stop{display:grid;grid-template-columns:52px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;background:none;padding:10px 0;position:relative}
.stop+.stop::before{content:"";position:absolute;left:23px;top:-15px;height:30px;border-left:6px dotted var(--gold)}
.stop>i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:22px;background:var(--red);color:#fff;z-index:1}
.stop.done>i{background:var(--blue)}.stop:disabled{cursor:default}.stop:disabled>i{background:#d9cdb6;color:#6b6250}
.stop b{display:block;font-size:19px;white-space:normal}.stop span{font-size:15px;color:#4d5f64}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:12px 0}
.res div{grid-column:1/-1;height:12px;border-radius:6px;background:#eadfca;overflow:hidden;margin-bottom:8px}
.res div i{display:block;height:100%;background:var(--blue)}
.res b{font-weight:700}
</style>
<div id="panel"><div id="in" aria-live="polite"><h2>Приключения в числах</h2><p>Открываем дверь…</p></div></div></div></div>`;
/* всё состояние живёт внутри run: каждый вход начинается чисто, прогресс читается из памяти телефона */
const run=(opt,stop)=>{
const $=i=>document.getElementById(i), R=a=>a[Math.random()*a.length|0], N=(a,b)=>a+(Math.random()*(b-a+1)|0);
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const ch=n=>pl(n,'часть','части','частей'), st=n=>pl(n,'стакан','стакана','стаканов');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const PAIRS=[[2,3],[3,4],[2,5],[3,5],[4,5],[1,4]];
const SK={mix:'Смешивать по рецепту',eq:'Узнавать равные отношения',red:'Сокращать отношение',part:'Делить на части',frac:'Записывать сравнение дробью',whole:'Находить часть от целого',ratio:'Переходить от дроби к отношению',truth:'Сравнивать двумя способами',fbar:'Находить длину по дроби'};
const fr=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const COL=['#d92b57','#1d7f9f','#b8740a'];

/* ---------- звук ---------- */
const beep=f=>Zvuk.tap(f), yes=Zvuk.yes, no=Zvuk.no;

/* ---------- сцена ---------- */
const lerp=f=>{const a=[122,212,238],b=[217,43,87];return`rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*f))})`};
const face=(x,y,happy)=>`<circle cx="${x-11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-10}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+10}" cy="${y+1}" r="3" fill="#15323a"/><path d="M${x-8} ${y+(happy?12:17)}q8 ${happy?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`;
const CAT=`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M62 158h24v20h-24z" fill="#3d3a4c"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,136,true)}<path d="M70 143h8l-4 5z" fill="#f2a3b3"/><path d="M50 146l-18-3M50 151l-17 4M98 146l18-3M98 151l17 4" stroke="#d9d3e6" stroke-width="1.6" stroke-linecap="round"/><path d="M62 178l12 7 12-7v14l-12-7-12 7z" fill="#ffc438"/><path d="M42 118q32-14 64 0l-6 5q-26-10-52 0z" fill="#d92b57"/><path d="M54 114q6-34 32-46q-4 20 10 46q-22-6-42 0z" fill="#d92b57"/><path d="M53 108q22-7 41 0l2 6q-22-6-42 0z" fill="#ffc438"/>`;
const WHO={
dragon:h=>`<path d="M300 232q-8-62 14-84q22-18 46 0q24 24 14 84z" fill="#5aa845"/><path d="M322 232q-4-40 15-46q20 6 16 46z" fill="#d9ecb0"/><path d="M372 180q22-22 24-2q-4 14-20 18z" fill="#3f8431"/><path d="M314 122l-5-20 14 10zM352 112l14-10-4 20z" fill="#ffc438"/><ellipse cx="338" cy="136" rx="33" ry="28" fill="#68b851"/>${face(338,130,h)}${h?'':'<circle cx="300" cy="118" r="7" fill="#fff" opacity=".7"/><circle cx="288" cy="104" r="10" fill="#fff" opacity=".5"/>'}`,
yeti:h=>`<path d="M296 232q-10-112 42-120q54 8 42 120z" fill="#e9f3f6"/><path d="M362 232q14-60-10-112q34 18 28 112z" fill="#bcd5de"/><ellipse cx="338" cy="148" rx="27" ry="25" fill="#8fc3d6"/>${face(338,143,h)}<path d="M308 186q30 16 62 0l0 12q-32 14-62 0z" fill="#d92b57"/>`,
goat:h=>`<path d="M300 236q-8-56 16-74h44q24 20 16 74z" fill="#f4efe4"/><path d="M360 162q24 20 16 74h-20q8-44-6-74z" fill="#d8cdb8"/><path d="M318 118q-20-6-18-28q14 14 26 16zM358 118q20-6 18-28q-14 14-26 16z" fill="#8a6a4a"/><path d="M306 128l-18 8 20 8zM370 128l18 8-20 8z" fill="#d8cdb8"/><ellipse cx="338" cy="138" rx="28" ry="32" fill="#f4efe4"/>${face(338,132,h)}<path d="M330 168h16l-8 20z" fill="#d8cdb8"/>`,
hog:h=>`<path d="M290 236l-6-20 10 2-6-22 13 5-1-24 14 9 4-23 12 13 9-21 9 21 12-13 4 23 14-9-1 24 13-5-6 22 10-2-6 20z" fill="#6d4a35"/><path d="M308 236q-4-54 30-58q34 4 30 58z" fill="#efd2a8"/>${face(338,200,h)}<ellipse cx="338" cy="207" rx="5" ry="4" fill="#15323a"/>`,
bat:h=>{const c=h?'#a9b8bf':'#7b4a6b',d=h?'#8799a1':'#5c3450';return`<path d="M270 74q70-14 170 0v12q-90-12-170 0z" fill="#7a4326"/><g transform="${h?'':'rotate(180 338 140)'}"><path d="M326 178v26M350 178v26" stroke="${d}" stroke-width="6" stroke-linecap="round"/><path d="M312 150q-42-24-46 14q14-6 18 8q10-10 28 2zM364 150q42-24 46 14q-14-6-18 8q-10-10-28 2z" fill="${d}"/><path d="M318 118l-8-30 22 16zM358 118l8-30-22 16z" fill="${d}"/><ellipse cx="338" cy="146" rx="31" ry="38" fill="${c}"/>${face(338,136,!h)}<path d="M332 ${h?148:149}l3 7 3-7zM339 ${h?148:149}l3 7 3-7z" fill="#fff"/></g>`},
cat:()=>`<g transform="translate(264 0)">${CAT}</g>`,
boss:h=>`<path d="M290 236q-16-40 6-60q-10-40 26-50q30-28 54 4q30 12 18 48q16 26-4 58q-14-12-26 0q-12-12-24 0q-14-12-26 0q-12-12-24 0z" fill="${h?'#b9c6cb':'#5c6f86'}"/><g fill="#fff"><circle cx="328" cy="158" r="12"/><circle cx="356" cy="152" r="15"/></g><circle cx="331" cy="159" r="5"/><circle cx="352" cy="155" r="6"/><path d="M324 188q18 ${h?-10:14} 38 -2" fill="none" stroke="#15323a" stroke-width="4" stroke-linecap="round"/>`};
let th=0,view={who:'dragon',happy:false,f:.4};
const put=h=>{const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',h)};
function valley(){const n=view.happy?9:4;put(`<svg data-m="dolina" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="sy" x2="0" y2="1"><stop stop-color="#6cc3dc"/><stop offset="1" stop-color="#ffe3b0"/></linearGradient></defs>
<path d="M-600-300h1600v620h-1600z" fill="#6cc3dc"/><path d="M-600 0h1600v230h-1600z" fill="url(#sy)"/><circle cx="196" cy="58" r="24" fill="#ffc438"/><path d="M-600 190q120-90 260-20q120-80 260 0q110-110 230-30q120-90 240 10q130-70 260 0q130-60 350 20v130h-1600z" fill="#8cc7b4"/><path d="M-600 214q300-60 620-14q190-46 380 0q300-50 600 10v110h-1600z" fill="#5aa38c"/>
<path d="M120 320l14-92h146l14 92z" fill="#2f7f9c"/><path d="M150 252q14-7 28 0t28 0t28 0" fill="none" stroke="#a7dcea" stroke-width="4" stroke-linecap="round"/>
<g class="live"><path d="M58 232q-10-62 22-66q34 4 26 66z" fill="#7a4a2c"/><path d="M66 232q0-42 15-44q17 2 17 44z" fill="#d9a873"/><path d="M52 222q-34 2-32-26q22-4 38 14z" fill="#54331f"/><circle cx="56" cy="118" r="9" fill="#54331f"/><circle cx="106" cy="118" r="9" fill="#54331f"/><ellipse cx="81" cy="138" rx="32" ry="29" fill="#8d5836"/><path d="M46 124q35-46 70 0q-35-9-70 0z" fill="#ffc438"/><path d="M42 122q39-12 78 0v6q-39-11-78 0z" fill="#e0a21c"/>${face(81,136,true)}<ellipse cx="81" cy="143" rx="6" ry="4" fill="#15323a"/><path d="M76 154h10v8h-10z" fill="#fff"/></g>
<g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 226h716q18 0 14 20l-12 80h-718z" fill="#b5613a"/><path d="M1000 226h-718q-16 0-13 20l12 80h719z" fill="#b5613a"/><path d="M-600 226h716q16 0 14 11h-730zM1000 226h-718q-14 0-13 11h731z" fill="#e08a52"/>
<path d="M118 219q82 ${view.happy?10:26} 164 0" fill="none" stroke="#54331f" stroke-width="3"/>${Array.from({length:n},(_,i)=>`<rect x="${122+i*17.6}" y="${220+(view.happy?5:12)*Math.sin((i+.5)/9*3.14)}" width="15" height="9" rx="2" fill="#f0bd76" stroke="#8a5a2c" stroke-width="1.5"/>`).join('')}</svg>`)}
/* струя в котёл и конфетти */
const add=(h,ms)=>{const d=document.createElement('div');d.className='fx';d.innerHTML=h;$('scene').append(d);setTimeout(()=>d.remove(),ms)};
const pour=c=>add(`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><path class="jet" d="M193 60h14l-3 116h-8z" fill="${c}"/><g fill="${c}"><circle class="dr" style="--dx:-34px" cx="190" cy="172" r="6"/><circle class="dr" style="--dx:32px" cx="210" cy="172" r="5"/><circle class="dr" style="--dx:8px" cx="201" cy="170" r="4"/></g></svg>`,600);
const party=n=>add(Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join(''),2200);
function scene(o={}){Object.assign(view,o);if(th==1)return valley();const c=lerp(view.f),bt=(x,y,col,w=16)=>`<path d="M${x} ${y}v-14h-2v-5h${w-6}v5h-2v14q10 4 10 14v12q0 4-4 4h-${w+4}q-4 0-4-4v-12q0-10 10-14z" transform="translate(0 -22)" fill="${col}"/><rect x="${x-6}" y="${y-8}" width="4" height="14" rx="2" fill="#fff" opacity=".45"/>`;
put(`<svg data-m="lavka" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="#ffd98a"/><stop offset="1" stop-color="#ff9f7a"/></linearGradient></defs>
<path d="M-600-600h1600v900h-1600z" fill="#12666f"/><path d="M-600 206h1600v100h-1600z" fill="#0d4d55"/>
<rect x="22" y="18" width="88" height="92" rx="44" fill="#7a4326"/><rect x="29" y="25" width="74" height="79" rx="37" fill="url(#sk)"/><path d="M29 84q20-18 38-6q18-14 36 4q-6 22-37 22t-37-20z" fill="#c65b55"/><path d="M64 25h4v79h-4z" fill="#7a4326"/>
<path d="M136 64h250v8h-250zM136 20h250v6h-250z" fill="#7a4326"/>${bt(150,58,'#ffc438')}${bt(184,58,'#d92b57')}${bt(218,58,'#7ad4ee')}${bt(252,58,'#f08a4b')}${bt(286,58,'#fffaf1')}
<g class="live">${CAT}</g>
<g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v7h-1600z" fill="#c07a4a"/>
<path d="M146 176q-10 72 54 72t54-72z" fill="#2b3338"/><path d="M226 176q8 50-18 72q56-4 46-72z" fill="#1c2226"/><ellipse cx="200" cy="176" rx="58" ry="14" fill="#48545a"/><ellipse cx="200" cy="176" rx="49" ry="10" fill="${c}"/><g fill="${c}"><circle class="bub" cx="180" cy="168" r="6"/><circle class="bub" cx="204" cy="164" r="8" style="animation-delay:.6s"/><circle class="bub" cx="222" cy="168" r="5" style="animation-delay:1.1s"/></g></svg>`)}

/* ---------- задания: числа каждый раз новые ---------- */
const G={
mixFix(){const [a,b]=R(PAIRS.slice(0,4)),k=N(2,3);return{sk:'mix',t:'mix',a,b,fix:a*k,who:'yeti',h:'Снежный гость икает',x:`Рецепт от икоты: сироп и вода <b>${a} : ${b}</b>. Сиропа в котле уже ${st(a*k)}. Сколько нужно воды?`}},
eq(){const [a,b]=R(PAIRS.slice(0,4)),[k,m]=R([[2,4],[3,2],[2,5],[3,4]]);const o=[[a*k,b*k,1],[a*m,b*m,1],[a+2,b+2,0],[a*k,b*k+(R([1,2])),0]].sort(()=>Math.random()-.5);return{sk:'eq',t:'eq',a,b,o,who:'dragon',h:'Найди тот же вкус',x:`Гостю понравилось зелье <b>${a} : ${b}</b>. Какие ещё будут точно такими же на вкус? Выбери все.`}},
red(){const [a,b]=R(PAIRS.slice(0,5)),k=R([6,10,12,15]);return{sk:'red',t:'red',p:a*k,q:b*k,who:'yeti',h:'Рецепт слишком длинный',x:'Сделай его коротким. Дели оба числа, пока это возможно.'}},
total(){const [a,b]=R(PAIRS.slice(0,5)),u=N(3,7);return{sk:'part',t:'bar',r:[['Мята',a],['Мёд',b]],u,kn:'total',ask:1,who:'dragon',h:'Сонный чай',x:`Мяту и мёд берут <b>${a} : ${b}</b>. Всего нужно ${pl((a+b)*u,'капля','капли','капель')}. Сколько из них мёда?`}},
row(){const [a,b]=R(PAIRS.slice(0,5)),u=N(4,8);return{sk:'part',t:'bar',r:[['Мята',a],['Мёд',b]],u,kn:1,ask:0,who:'yeti',h:'Мёд уже отмерили',x:`Мята и мёд <b>${a} : ${b}</b>. Мёда налили ${pl(b*u,'каплю','капли','капель')}. Сколько нужно мяты?`}},
diff(){const [a,b]=R([[5,2],[7,3],[5,3],[7,4]]),u=N(3,6);return{sk:'part',t:'bar',r:[['Роса',a],['Соль',b]],u,kn:'diff',ask:0,who:'dragon',h:'На сколько больше?',x:`Роса и соль <b>${a} : ${b}</b>. Росы на ${pl((a-b)*u,'каплю','капли','капель')} больше, чем соли. Сколько капель росы?`}},
order(){const [a,b]=R([[2,5],[2,3],[3,4]]);return{sk:'mix',t:'mix',a,b,tot:(a+b)*2,who:'boss',h:'Путаник меняет порядок',x:`Осторожно, порядок другой: <b>вода и сироп ${b} : ${a}</b>. Приготовь ровно ${st((a+b)*2)}.`}},
three(){const r=R([[1,2,4],[2,3,5],[1,3,4]]),u=N(3,5),s=r[0]+r[1]+r[2];return{sk:'part',t:'bar',r:[['Мята',r[0]],['Роса',r[1]],['Мёд',r[2]]],u,kn:'total',ask:2,who:'boss',h:'Сразу три банки',x:`Мята, роса и мёд <b>${r.join(' : ')}</b>. Всего ${pl(s*u,'капля','капли','капель')}. Сколько мёда?`}}};
const mmm=n=>n+'&nbsp;m';
Object.assign(G,{
frac(){const [a,b]=R(PAIRS.slice(0,5));return{sk:'frac',t:'pick',sep:'/',ans:[a,b],A:a,B:b,rows:[['Короткая',a],['Длинная',b]],who:'hog',h:'Какая это часть?',x:`Короткая и длинная доски относятся как <b>${a} : ${b}</b>. Какую часть составляет короткая <b>от длинной</b>?`,why:`После слова «от» стоит длинная, в ней ${ch(b)}. Это знаменатель. В короткой ${ch(a)}, это числитель.`}},
flip(){const [a,b]=R(PAIRS.slice(0,5));return{sk:'frac',t:'pick',sep:'/',ans:[b,a],A:b,B:a,rows:[['Короткая',a],['Длинная',b]],who:'bat',h:'Всё вверх ногами',x:`Короткая и длинная доски относятся как <b>${a} : ${b}</b>. Какую часть составляет длинная <b>от короткой</b>?`,why:`Теперь сравниваем с короткой, значит, ${a} внизу. Дробь больше 1, потому что длинная доска больше.`}},
whole(){const [a,b]=R(PAIRS.slice(0,5));return{sk:'whole',t:'pick',sep:'/',ans:[a,a+b],A:a,B:b,rows:[['Дуб',a],['Сосна',b]],who:'goat',h:'Доля во всём мосту',x:`Дубовых и сосновых досок в мосту <b>${a} : ${b}</b>. Какую часть <b>всех</b> досок составляют дубовые?`,why:`Всего ${a} + ${b} = ${ch(a+b)}. Дубовых из них ${a}.`}},
ratio(){const [a,b]=R(PAIRS.slice(0,5));return{sk:'ratio',t:'pick',sep:':',ans:[a,b],A:a,B:b,who:'hog',h:'От дроби к отношению',x:`Дубовые доски составляют ${fr(a,a+b)} всех досок, остальные сосновые. Запиши отношение <b>дубовых к сосновым</b>.`,why:`Всего ${ch(a+b)}. Дубовых ${a}, значит, сосновых ${a+b} − ${a} = ${b}.`}},
truth(){const x=N(2,4),k=N(2,5),o=[[`Короткая составляет ${fr(1,k)} длинной`,1],[`Длинная в ${pl(k,'раз','раза','раз')} длиннее короткой`,1],[`Короткая относится к длинной как ${k}&nbsp;:&nbsp;1`,0,`Короткая названа первой, а в ней меньше метров: ${x} : ${x*k} = 1 : ${k}.`],[`Короткая составляет ${fr(1,k+1)} длинной`,0,`${fr(1,k+1)} получится, если сравнивать с обеими досками вместе. А здесь нужно только с длинной: ${fr(x,x*k)} = ${fr(1,k)}.`]].sort(()=>Math.random()-.5);return{sk:'truth',t:'truth',o,x1:x,k,who:'goat',h:'Что здесь правда?',x:`Короткая доска ${mmm(x)}, длинная ${mmm(x*k)}. Выбери все верные фразы.`}},
fRow(){const [a,b]=R(PAIRS.slice(0,5)),u=N(3,8);return{sk:'fbar',t:'bar',r:[['Короткая',a],['Длинная',b]],u,kn:1,ask:0,who:'hog',h:'Отпили точно',x:`Короткая доска составляет ${fr(a,b)} длинной. Длинная ${mmm(b*u)}. Сколько метров в короткой?`}},
fBack(){const [a,b]=R(PAIRS.slice(0,4)),u=N(3,8);return{sk:'fbar',t:'bar',r:[['Короткая',a],['Длинная',b]],u,kn:0,ask:1,who:'goat',h:'Длинная потерялась',x:`Короткая доска ${mmm(a*u)}, и это ${fr(a,b)} длинной. Сколько метров было в длинной?`}},
fDiff(){const [a,b]=R([[2,5],[3,7],[3,5],[4,7],[5,8]]),u=N(3,6);return{sk:'fbar',t:'bar',r:[['Длинная',b],['Короткая',a]],u,kn:'diff',ask:0,who:'bat',h:'Последняя доска',x:`Короткая доска составляет ${fr(a,b)} длинной и короче её на ${mmm((b-a)*u)}. Сколько метров в длинной?`}}});
const boss=(g,n)=>()=>({...g(),boss:n});
const LESSON1=[
()=>({t:'say',who:'dragon',h:'Дракончик охрип',x:'Вместо огня у него выходит только дым. Кот-ученик нашёл рецепт, но сам считать не любит. Поможешь?',btn:'Помочь'}),
()=>({t:'mix',a:1,b:3,who:'dragon',h:'Первое зелье',x:'Рецепт: сироп и вода <b>1 : 3</b>. На 1 стакан сиропа идёт 3 стакана воды. Наливай!'}),
()=>({t:'mix',a:1,b:3,fix:2,who:'dragon',h:'Дракончик просит ещё',x:'Вкус должен остаться тем же, <b>1 : 3</b>. Сиропа теперь 2 стакана. Сколько воды?'}),
()=>({t:'mix',a:1,b:3,tot:12,who:'dragon',h:'Большой котёл',x:'Снова <b>1 : 3</b>, но в котле должно быть ровно 12 стаканов вместе.'}),
()=>({t:'rule',who:'dragon'}),
G.mixFix,G.eq,G.red,G.total,G.row,G.diff,
()=>({t:'say',who:'boss',h:'Явился Путаник!',x:'Он перепутал рецепты и напустил туману. Прогнать его можно тремя верными зельями.',btn:'Прогнать Путаника'}),
boss(G.order,3),boss(G.three,2),boss(G.diff,1),
()=>({t:'end',who:'boss'})];
const POOL={frac:[G.frac,G.flip],whole:[G.whole],ratio:[G.ratio],truth:[G.truth],fbar:[G.fRow,G.fBack,G.fDiff],mix:[G.mixFix,G.order],eq:[G.eq],red:[G.red],part:[G.total,G.row,G.diff,G.three]};

/* ---------- состояние ---------- */
const LESSON2=[
()=>({t:'say',who:'goat',h:'Мост без середины',x:'Козлик идёт к бабушке, а в мосту дыра. Бобёр готов помочь, только его чертёж записан дробями. Разберёмся?',btn:'К мосту'}),
()=>({t:'cut',b:8,n:3,d:8,who:'goat',h:'Первая доска',x:`Нижняя доска поделена на 8 равных кусочков. Сделай верхнюю длиной ${fr(3,8)} нижней.`}),
()=>({t:'cut',b:6,n:2,d:3,who:'goat',h:'Кусочков шесть, а в дроби три',x:`Сделай верхнюю доску длиной ${fr(2,3)} нижней.`}),
()=>({t:'cut',b:4,n:5,d:4,who:'goat',h:'Дробь больше единицы',x:`Теперь верхняя должна составлять ${fr(5,4)} нижней.`}),
()=>({t:'flip',who:'goat'}),
G.frac,G.whole,G.truth,G.ratio,G.fRow,G.fBack,
()=>({t:'say',who:'bat',h:'Прилетел Перевёртыш!',x:'Он висит вниз головой и переворачивает все дроби. Три верных ответа поставят его на ноги.',btn:'Начать'}),
boss(G.flip,3),boss(()=>({...G.ratio(),who:'bat'}),2),boss(G.fDiff,1),
()=>({t:'end',who:'bat'})];
const L=[
{n:'Лавка зелий',d:'Что такое отношение и части',st:LESSON1,sk:['mix','eq','red','part'],hp:n=>'Осталось прогнать туман: '+pl(n,'зелье','зелья','зелий'),end:['Туман рассеялся!','Путаник ушёл учить порядок чисел.']},
{n:'Мастерская мостов',d:'Отношение и дробь',st:LESSON2,sk:['frac','whole','truth','ratio','fbar'],hp:n=>'Перевёртыш держится: '+pl(n,'ответ','ответа','ответов'),end:['Мост готов!','Перевёртыш встал на ноги, а козлик уже у бабушки.']}];
const SOON=[['Три друга','Отношение трёх величин'],['Весы перемен','Когда отношение меняется']];
const KEY='math6-otnosheniya';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T,train=null,first=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON;
const open=c=>{train=null;A.c=c;if(c<0){save();return home()}th=c;S=A.L[c];LESSON=L[c].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;$('dots').style.visibility='';save();show()};
function home(){key=null;th=1;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'cat',happy:true});$('panel').scrollTop=0;
$('in').innerHTML='<h2>Глава «Отношения»</h2>'+L.map((l,i)=>{const p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520,.1);open(+e.dataset.l)})}let ti=0;
const idx=()=>train?ti:S.i;
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){T=list()[idx()]();first=true;$('dots').innerHTML=list().map((_,i)=>`<i class="${i<=idx()?'on':''}"></i>`).join('');
$('scene').className=/bar|pick|truth|cut/.test(T.t)?'sm':'';scene({who:T.who,happy:T.t=='end',f:.4});$('panel').scrollTop=0;
const hp=T.boss?`<p class="known">${L[A.c].hp(T.boss)}</p>`:'';
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>${hp}`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
function fb(ok,head,txt){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?yes():no();if(ok)$('fb').append(btn('Дальше',next));$('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
const win=txt=>{mark(true);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt)};
const lose=(h,txt)=>{mark(false);fb(false,h,txt)};
let key=null;

const UI={
say(){key=null;$('w').append(btn(T.btn,next))},

mix(){key=null;let a=T.fix||0,b=0,done=false;
const cups=(n,c)=>`<i style="background:${c}"></i>`.repeat(n);
const draw=()=>{$('w').innerHTML=`<div class="mix">${[['Сироп',a,'#d92b57',T.fix],['Вода',b,'#2f9fc4']].map(([n,v,c,l],i)=>`<div class="jar"><b>${n}</b><div class="cups">${cups(v,c)}</div><div class="pm"><button data-j="${i}" data-d="-1" aria-label="${n}: убрать стакан" style="background:${c}" ${done||l||!v?'disabled':''}>−</button><span>${v}</span><button data-j="${i}" data-d="1" aria-label="${n}: добавить стакан" style="background:${c}" ${done||l||v>=24?'disabled':''}>+</button></div></div>`).join('')}</div>`;
if(!done)$('w').append(btn('Перемешать',check));
$('w').querySelectorAll('[data-j]').forEach(e=>e.onclick=()=>{e.dataset.j=='0'?a+=+e.dataset.d:b+=+e.dataset.d;const up=e.dataset.d>0,s=e.dataset.j=='0';up?Zvuk.pour(a+b):beep(300);$('fb').innerHTML='';draw();if(a+b)scene({f:a/(a+b),happy:false});if(up)pour(s?'#d92b57':'#2f9fc4')})};
const check=()=>{const A=T.a,B=T.b;
if(!a||!b)return lose('Котёл не готов','Нужны и сироп, и вода.');
if(a*B==b*A){if(T.tot&&a+b!=T.tot)return lose('Вкус верный, но…',`в котле ${st(a+b)}, а нужно ${T.tot}. В рецепте ${ch(A+B)}: сколько стаканов в одной?`);
const k=a/A;done=true;draw();return win(T.tot?`${A} + ${B} = ${ch(A+B)}. ${T.tot} ÷ ${A+B} = ${T.tot/(A+B)} в одной части. Сиропа ${a}, воды ${b}.`:k==1?`Сироп и вода ${A} : ${B}. Дракончик пробует!`:Number.isInteger(k)?`Сиропа стало в ${k} раза больше, значит, и воды в ${k} раза больше: ${B} × ${k} = ${b}.`:`Отношение ${a} : ${b} то же, что ${A} : ${B}.`)}
if(a*A==b*B&&A!=B)return lose('Наоборот!','Сироп и вода поменялись местами. Прочитай, что в рецепте названо первым.');
if(T.fix&&T.fix!=A&&b-B==a-A)return lose('Вкус изменился',`Сиропа и воды добавлено поровну, по ${a-A}. А нужно увеличить во столько же <b>раз</b>. Во сколько раз ${a} больше, чем ${A}?`);
lose(a*B>b*A?'Слишком сладко':'Слишком водянисто',a*B>b*A?`Воды мало. На ${st(A)} сиропа нужно ${st(B)} воды.`:`Воды многовато. На ${st(A)} сиропа нужно ${st(B)} воды.`)};
draw()},

rule(){key=null;$('in').firstChild&&0;$('w').innerHTML=`<h2>Секрет всех рецептов</h2><p>Отношение показывает, сколько <b>частей</b> каждого берут. Все части одинаковые.</p>${bars([['Сироп',1],['Вода',3]],3)}<p id="ru"></p>`;
let u=1;const d=()=>{$('w').querySelector('.bars').outerHTML=bars([['Сироп',1],['Вода',3]],u,true);$('ru').innerHTML=`В одной части ${st(u)}. Получаем <b>${u} : ${3*u}</b>, вкус тот же: 1 : 3.`};d();
const g=btn('Увеличить часть',()=>{u=u%5+1;beep(300+60*u);d()},'alt');$('w').append(g,btn('Понятно, к гостям',next))},

eq(){key=null;const sel=new Set();$('w').innerHTML=`<div class="opts">${T.o.map((o,i)=>`<button data-o="${i}" aria-pressed="false">${o[0]} : ${o[1]}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const i=+e.dataset.o;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle('sel');e.setAttribute('aria-pressed',sel.has(i));beep(440,.05);$('fb').innerHTML='';const o=T.o[i];scene({f:o[0]/(o[0]+o[1]),happy:false})});
const c=btn('Проверить',()=>{const bad=[...sel].map(i=>T.o[i]).find(o=>!o[2]),miss=T.o.some((o,i)=>o[2]&&!sel.has(i));
if(!sel.size)return fb(false,'Выбери зелья','Нажми на те, что подходят.');
if(bad){const g=gcd(bad[0],bad[1]);return lose(`${bad[0]} : ${bad[1]} не подходит`,(bad[0]-T.a==bad[1]-T.b?`К числам прибавили по ${bad[0]-T.a}, и вкус изменился. `:'')+(g>1?`Сократим на ${g}: получится ${bad[0]/g} : ${bad[1]/g}, а нужно ${T.a} : ${T.b}.`:`Это отношение уже не сократить, а нужно ${T.a} : ${T.b}.`))}
if(miss)return lose('Есть ещё одно','Выбранное верно, но подходит и другое зелье.');
c.remove();$('w').querySelectorAll('button').forEach(b=>b.disabled=true);
win(T.o.filter(o=>o[2]).map(o=>`${o[0]} : ${o[1]} делим на ${o[0]/T.a}, получаем ${T.a} : ${T.b}.`).join('<br>'))});$('w').append(c)},

red(){key=null;let p=T.p,q=T.q,log=[];const d=()=>{$('w').innerHTML=`<div class="log">${log.join(' → ')||'&nbsp;'}</div><div class="big">${p} : ${q}</div><div class="divs">${[2,3,5,7].map(n=>`<button data-n="${n}">÷ ${n}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-n]').forEach(e=>e.onclick=()=>{const n=+e.dataset.n;if(p%n||q%n){fb(false,`На ${n} не выйдет`,`${p%n?p:q} не делится на ${n} нацело. Делить нужно оба числа.`);return}log.push(`${p} : ${q}`);p/=n;q/=n;beep(500,.1);$('fb').innerHTML='';d()});
$('w').append(btn('Короче нельзя',()=>{const g=gcd(p,q);if(g>1)return lose('Можно ещё короче',`${p} и ${q} делятся на одно и то же число. Попробуй 2, 3, 5 или 7.`);
const l=log.concat(`${p} : ${q}`).join(' → ');$('w').innerHTML=`<div class="big">${p} : ${q}</div>`;win(l)}))};d()},

bar(){const r=T.r,sum=r.reduce((s,x)=>s+x[1],0),kp=T.kn=='total'?sum:T.kn=='diff'?r[0][1]-r[1][1]:r[T.kn][1],kv=kp*T.u,A=r[T.ask][1]*T.u;
const kt=T.kn=='total'?`Всего ${kv}`:T.kn=='diff'?`${r[0][0]} больше на ${kv}`:`${r[T.kn][0]}: ${kv}`;
const proof=`${ch(kp)} = ${kv}<br>1 часть = ${kv} ÷ ${kp} = ${T.u}<br>${ch(r[T.ask][1])} = ${r[T.ask][1]} × ${T.u} = ${A}`;
const steps=[[T.kn=='total'?'Сколько всего частей?':T.kn=='diff'?`На сколько частей первая полоска длиннее?`:`Сколько частей занимает ${r[T.kn][0].toLowerCase()}?`,kp,T.kn=='total'?'Сложи части из всех строк.':T.kn=='diff'?'Сравни полоски: сколько кусочков лишних?':'Посчитай кусочки в этой строке.'],
[`${ch(kp)} = ${kv}. Сколько в одной части?`,T.u,`Раздели ${kv} на ${kp}.`],
[`В одной части ${T.u}. Сколько в строке «${r[T.ask][0]}»?`,A,`${ch(r[T.ask][1])} по ${T.u}.`]];
let v='',step=-1,miss=0;
const draw=()=>{$('w').innerHTML=bars(r,step>1?T.u:0,false,T.ask)+(step>=0?`<div class="ask">Шаг ${step+1} из 3. ${steps[step][0]}</div>`:'')+`<div class="al"><span class="known">${kt}</span><div class="ans" id="an">${v||'?'}</div></div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="x" aria-label="Стереть" style="grid-column:span 2">Стереть</button></div>`;
$('w').querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>press(e.dataset.k));$('w').append(btn('Готово',()=>press('ok')))};
const fin=()=>{key=null;$('w').innerHTML=bars(r,T.u,true);win(proof)};
const press=k=>{if(k=='ok'){if(!v)return;const n=+v;v='';
if(step<0){if(n==A)return fin();const other=r.findIndex((x,i)=>i!=T.ask&&x[1]*T.u==n);
const why=n==T.u?'Это только одна часть. Осталось взять нужное число частей.':other>=0?`Это ${r[other][0].toLowerCase()}, а спрашивают другое.`:'';step=0;miss=0;draw();return lose('Разберём по шагам',why+' Начни с частей: каждый кусочек полоски одинаковый.')}
if(n==steps[step][1]){step++;miss=0;if(step>2)return fin();draw();$('fb').innerHTML='';beep(660,.12);return}
miss++;draw();return fb(false,miss>1?`Здесь ${steps[step][1]}`:'Пока не то',miss>1?'Введи это число и иди дальше.':steps[step][2])}
if(k=='x')v=v.slice(0,-1);else if(v.length<3){v+=k;beep(380,.04)}$('an').textContent=v||'?'};
key=press;draw()},

end(){key=null;const l=L[A.c];if(!S.d){S.d=1;save()}const e=l.sk.map(k=>[k,SK[k],...(S.s[k]||[0,0])]),ok=e.reduce((s,x)=>s+x[2],0),all=e.reduce((s,x)=>s+x[3],0),weak=e.filter(x=>x[3]&&x[2]<x[3]).sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0];
Zvuk.win();party(26);$('w').innerHTML=`<h2>${l.end[0]}</h2><p>${l.end[1]} С первой попытки решено ${ok} из ${all}.</p><div class="res">${e.map(x=>`<span>${x[1]}</span><b>${x[2]} из ${x[3]}</b><div><i style="width:${x[3]?x[2]/x[3]*100:0}%"></i></div>`).join('')}</div><p>${weak?`Стоит потренировать: <b>${weak[1].toLowerCase()}</b>.`:'Все умения на месте. Можно пройти ещё раз, числа будут новые.'}</p>`;
if(weak)$('w').append(btn('Потренировать',()=>{const p=POOL[weak[0]];train=[0,1,2].map(i=>p[i%p.length]);S.s[weak[0]]=[0,0];ti=0;save();show()}));
$('w').append(btn('На карту',()=>open(-1),weak?'alt':''),btn('Пройти заново',()=>{S=A.L[A.c]={i:0,s:{},d:1};save();show()},'alt'))},

cut(){key=null;const {b,n,d}=T,want=b*n/d;let v=0,done=false;const row=(nm,k,c)=>`<div class="row"><span>${nm}</span><div class="track"><div class="seg" style="width:${k*9.4}%">${`<i style="background:${c}"></i>`.repeat(k)}</div><span class="val">${k||''}</span></div></div>`;
const draw=()=>{$('w').innerHTML=`<div class="bars">${row('Верхняя',v,COL[0])}${row('Нижняя',b,COL[1])}</div><div class="jar"><b>Верхняя доска</b><div class="pm"><button data-d="-1" aria-label="Укоротить" style="background:${COL[0]}" ${done||!v?'disabled':''}>−</button><span>${v}</span><button data-d="1" aria-label="Удлинить" style="background:${COL[0]}" ${done||v>=9?'disabled':''}>+</button></div></div>`;
$('w').querySelectorAll('[data-d]').forEach(e=>e.onclick=()=>{v+=+e.dataset.d;beep(330+30*v,.06);$('fb').innerHTML='';draw()});if(!done)$('w').append(btn('Прибить доску',()=>{Zvuk.knock();
if(v==want){done=true;draw();return win(b==d?`Нижняя: ${ch(d)}, верхняя: ${ch(n)}. Это ${fr(n,d)}, или отношение ${n} : ${d}.`:`${b} ÷ ${d} = ${b/d} кусочка в одной трети. Две трети: ${b/d} × ${n} = ${want}. Дроби ${fr(want,b)} и ${fr(n,d)} равны.`)}
if(!v)return lose('Доски ещё нет','Нажимай «+», чтобы добавить кусочки.');
if(b!=d&&v==n)return lose('Коротковата',`${n} кусочка из ${b} — это ${fr(1,b/n)}. Сначала раздели нижнюю доску на ${d} равные части.`);
lose(v>want?'Слишком длинная':'Слишком короткая',b!=d?`Раздели нижнюю на ${d} равные части и возьми ${n} такие.`:n>d?`${fr(n,d)} больше целой доски: ${ch(n)} против ${d}.`:`Знаменатель ${d} показывает, на сколько частей поделена нижняя. Числитель ${n}: сколько таких частей взять.`)}))};draw()},

flip(){key=null;const M=[['Короткая','длинной',3,8],['Длинная','короткой',8,3],['Короткая','обеих досок вместе',3,11]];let m=0;
$('w').innerHTML=`<h2>Секрет слова «от»</h2><p>Дробь зависит от того, <b>с чем</b> сравниваем. То, что стоит после «от», идёт вниз, в знаменатель.</p>${bars([['Короткая',3],['Длинная',8]],0)}<p id="ru" style="font-size:20px"></p>`;
const d=()=>{const [a,b,x,y]=M[m];$('ru').innerHTML=`${a} составляет ${fr(x,y)} <b>от ${b}</b>.`};d();
$('w').append(btn('Сравнить с другим',()=>{m=(m+1)%3;beep(380+90*m);d()},'alt'),btn('Понятно, за работу',next))},

pick(){key=null;const [x,y]=T.ans,p=[null,null];const tk=[...new Set([T.A,T.B,T.A+T.B,Math.abs(T.A-T.B)])];for(let n=2;tk.length<5;n++)if(!tk.includes(n))tk.push(n);tk.sort((a,b)=>a-b);let done=false,at=0;
const draw=()=>{const sl=i=>`<button data-s="${i}" ${done?'disabled':''} aria-label="${i?'Второе':'Первое'} число" style="${!done&&at==i?'background:#e4f5fa':''}">${p[i]??'?'}</button>`;
$('w').innerHTML=(T.rows?bars(T.rows,0):'')+`<div class="slots ${T.sep=='/'?'f':''}">${sl(0)}${T.sep=='/'?'<hr>':'<b>:</b>'}${sl(1)}</div>`+(done?'':`<div class="keys" style="grid-template-columns:repeat(5,minmax(0,1fr))">${tk.map(n=>`<button data-k="${n}">${n}</button>`).join('')}</div>`);
$('w').querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{at=+e.dataset.s;draw()});
$('w').querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>{p[at]=+e.dataset.k;at=1-at;beep(420,.05);$('fb').innerHTML='';draw()});
if(!done)$('w').append(btn('Проверить',()=>{const [a,b]=p;if(!a||!b)return fb(false,'Нужны два числа','Нажми на число, и оно встанет на место.');
if(a*y==b*x){done=true;draw();return win(T.why)}
const sum=T.A+T.B;
if(a==y&&b==x)return lose('Перевёрнуто!',T.sep=='/'?y==sum?'Числа верные, но поменялись местами. Все доски вместе — это целое, оно идёт вниз.':'Числа верные, но поменялись местами. После слова «от» то, что идёт вниз.':'Числа верные. Проверь, какие доски названы первыми.');
if(T.sep==':'&&b==sum)return lose('Это дубовые ко всем',`${sum} — это все доски вместе. Сколько из них сосновых?`);
if(T.sep=='/'&&y!=sum&&b==sum)return lose('Это часть от всего моста','А здесь сравниваем только две доски между собой.');
if(T.sep=='/'&&y==sum&&b==T.B)return lose('Это сравнение с сосновыми','А нужно со всеми досками. Сколько всего частей?');
lose('Пока не то',T.sep=='/'?'Найди, с чем сравнивают. Это число пойдёт вниз.':'Посчитай, сколько частей каждого вида.')}))};draw()},

truth(){key=null;const sel=new Set();$('w').innerHTML=bars([['Короткая',1],['Длинная',T.k]],T.x1)+`<div class="opts one">${T.o.map((o,i)=>`<button data-o="${i}" aria-pressed="false">${o[0]}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const i=+e.dataset.o;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle('sel');e.setAttribute('aria-pressed',sel.has(i));beep(440,.05);$('fb').innerHTML=''});
const c=btn('Проверить',()=>{if(!sel.size)return fb(false,'Выбери фразы','Нажми на те, что верны.');const bad=[...sel].map(i=>T.o[i]).find(o=>!o[1]);if(bad)return lose('Одна фраза неверна',`«${bad[0]}». ${bad[2]}`);
if(T.o.some((o,i)=>o[1]&&!sel.has(i)))return lose('Есть ещё одна','Выбранное верно, но подходит и другая фраза.');
c.remove();$('w').querySelectorAll('button').forEach(b=>b.disabled=true);win(`${T.x1*T.k} ÷ ${T.x1} = ${T.k}. «В ${pl(T.k,'раз','раза','раз')} длиннее» и ${fr(1,T.k)} говорят об одном и том же с двух сторон.`)});$('w').append(c)}};

function bars(r,u,full,ask){const m=Math.max(...r.map(x=>x[1]));return`<div class="bars">${r.map(([n,p],i)=>`<div class="row"><span>${n}</span><div class="track"><div class="seg" style="width:${p/m*76}%">${`<i style="background:${COL[i]}">${u||''}</i>`.repeat(p)}</div><span class="val">${full?p*u:ask===i?'?':''}</span></div></div>`).join('')}</div>`}

addEventListener('keydown',e=>{if(!key||e.ctrlKey||e.metaKey)return;if(/^\d$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('x');else if(e.key=='Enter'&&document.activeElement.tagName!='BUTTON')key('ok')},{signal:stop.signal});
Zvuk.button($('snd'));
$('map').onclick=()=>{beep(520);A.c<0?opt.exit():open(-1)};
const good=p=>p&&p.s&&p.i>=0;
const start=d=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY));if(!o){const p=JSON.parse(localStorage.getItem('lavka-otnosheniya-1'));if(good(p)){if(p.i>=LESSON1.length-1)p.d=1;o={c:-1,L:[p]}}}}catch{}
o??=d;if(o&&o.L)L.forEach((l,i)=>{const p=o.L[i];if(good(p)&&p.i<l.st.length)A.L[i]=p});const c=opt.go=='last'?o&&o.c:opt.go;open(L[c]?c:-1)};
start(opt.data);
window.__t=()=>T;
return()=>A
};
let get=()=>null,stop;
Miry.math={mount(root,opt){root.innerHTML=HTML;stop=new AbortController();get=run(opt,stop)},unmount(){stop?.abort()},data:()=>get()};
}
