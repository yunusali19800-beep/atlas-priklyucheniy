/* Мир технологии «Мастерская изобретателя». Загружается из index.html при входе на остров.
   Ключ прогресса atlas-tech и порядок уроков и умений в INFO не менять: они записаны в кодах переноса. */
{
const KEY='atlas-tech';
const INFO={les:['Дом для скворца','Умный дом','Старая лесопилка','Дятел-испытатель'],steps:[16,16,16,16],sk:[['izm','ins','ugl','kod','por'],['bot','fix','tab','voz','inv'],['brev','rasp','plit','etap','otho'],['tver','svo','vlag','sush','plot']]};
const HTML=`<style>
#app{height:100%;display:flex;flex-direction:column}
#top{display:flex;align-items:center;gap:12px;padding:8px 16px;color:#fff;background:#0d4d55}
#top h1{flex:1;font-size:18px;line-height:1.1;margin:0;font-weight:800}
#dots{flex:1;display:flex;gap:4px}#dots i{flex:1;height:8px;border-radius:4px;background:#2b7d86}#dots i.on{background:var(--gold)}
.tb{background:#2b7d86;color:#fff;border-radius:12px;height:44px;padding:0 12px;font-size:14px;font-weight:500}
#main{flex:1;min-height:0;display:flex;flex-direction:column}
#scene{position:relative;height:clamp(150px,31vh,300px);flex:none;overflow:hidden}#scene.sm{height:clamp(92px,17vh,200px)}
#scene svg{overflow:visible;display:block;width:100%;height:100%}
.fx{position:absolute;inset:0;pointer-events:none}.fx i{position:absolute;top:-14px;width:10px;height:14px;border-radius:3px;animation:conf 1.5s forwards ease-in}
@keyframes conf{to{transform:translate(var(--dx),320px) rotate(var(--r));opacity:.2}}
.live{animation:live 3.4s infinite ease-in-out;transform-origin:50% 232px;transform-box:view-box}.l2{animation-duration:2.7s;animation-delay:-1s}@keyframes live{50%{transform:scaleY(1.025)}}
.turn{animation:turn .28s}@keyframes turn{from{transform:translateX(26px);opacity:0}}
@keyframes hop{50%{transform:translateY(-7px)}}.hop{animation:hop .5s 4}
.roam{animation:roam 9s infinite linear}@keyframes roam{0%,100%{transform:translateX(0)}48%{transform:translateX(74px)}52%{transform:translateX(74px)}}
.spin{animation:spin 4s infinite linear;transform-origin:50% 50%;transform-box:fill-box}@keyframes spin{to{transform:rotate(360deg)}}
.shake{animation:shake .12s 7}@keyframes shake{25%{transform:translate(2px,-2px) rotate(2deg)}75%{transform:translate(-2px,1px) rotate(-2deg)}}
@media (prefers-reduced-motion:reduce){.fx{display:none}}
#panel{flex:1;min-height:0;overflow:hidden auto;background:var(--paper);border-radius:22px 22px 0 0;padding:16px 16px 24px}
#in{max-width:560px;margin:auto}
@media(min-width:820px){#main{flex-direction:row}#scene,#scene.sm{height:100%;width:50%}#panel{border-radius:0;padding:36px 32px}}
#in h2{font-size:clamp(22px,6vw,30px);line-height:1.12;margin:0 0 6px;font-weight:800}
#in p{margin:0 0 10px}
.go{display:block;width:100%;min-height:54px;border-radius:16px;background:var(--red);color:#fff;font-weight:700;font-size:19px;box-shadow:0 4px 0 #9d1a3b;margin-top:12px;padding:6px 12px;line-height:1.15}
.go:active{transform:translateY(3px);box-shadow:0 1px 0 #9d1a3b}
.go:disabled{opacity:.45;cursor:default}
.go.alt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.fb{border-radius:14px;padding:12px 14px;margin-top:12px;background:#ffe9b8}
.fb.ok{background:#cfeef6}.fb>b:first-child{display:block;font-size:18px}
.known{font-weight:700;padding:7px 12px;background:#efe4cf;border-radius:10px;display:inline-block;font-size:16px}
.stop{display:grid;grid-template-columns:52px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;background:none;padding:10px 0;position:relative}
.stop+.stop::before{content:"";position:absolute;left:23px;top:-15px;height:30px;border-left:6px dotted var(--gold)}
.stop>i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:22px;background:var(--red);color:#fff;z-index:1}
.stop.done>i{background:var(--blue)}.stop:disabled{cursor:default}.stop:disabled>i{background:#d9cdb6;color:#6b6250}
.stop b{display:block;font-size:19px}.stop span{font-size:15px;color:#4d5f64}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:12px 0}
.res div{grid-column:1/-1;height:12px;border-radius:6px;background:#eadfca;overflow:hidden;margin-bottom:8px}.res div i{display:block;height:100%;background:var(--blue)}
/* поле с рисунком и ползунок */
.pic{display:block;width:100%;background:#e8f3f4;border-radius:16px}.tik{animation:tik .5s both cubic-bezier(.2,1.500,.4,1);transform-box:fill-box;transform-origin:50% 50%}@keyframes tik{0%{transform:scale(.8);opacity:0}}
.pic text{font-family:Rubik,sans-serif;fill:#15323a}
.sl{display:grid;grid-template-columns:50px minmax(0,1fr) 50px;gap:10px;align-items:center;margin-top:10px}
.sl button,.pad button{height:50px;border-radius:14px;background:#1d7f9f;color:#fff;font-size:26px;font-weight:700;line-height:1;padding:0}
.sl input{-webkit-appearance:none;appearance:none;width:100%;height:46px;background:none;margin:0;touch-action:none}
.sl input::-webkit-slider-runnable-track{height:12px;border-radius:6px;background:#d9cdb6}
.sl input::-moz-range-track{height:12px;border-radius:6px;background:#d9cdb6}
.sl input::-webkit-slider-thumb{-webkit-appearance:none;width:38px;height:38px;margin-top:-13px;border-radius:50%;background:var(--red);border:4px solid #fff;box-shadow:0 2px 5px #0005}
.sl input::-moz-range-thumb{width:32px;height:32px;border-radius:50%;background:var(--red);border:4px solid #fff}
/* плитки с приборами */
.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.tiles button{border-radius:16px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:6px 4px 8px;font-size:15px;font-weight:700;line-height:1.15}
.tiles.t3{grid-template-columns:repeat(3,minmax(0,1fr))}.tiles.t3 button{font-size:13px;padding-inline:2px}.tiles.t4{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:350px){.tiles button{font-size:13.5px;letter-spacing:-.01em}.tiles.t3 button{font-size:12px;padding-inline:0;letter-spacing:-.02em}}
.tiles svg{display:block;height:52px;margin:0 auto 3px;width:100%}
.sel{box-shadow:inset 0 0 0 4px var(--blue)!important;background:#e4f5fa!important}
.list{display:grid;gap:8px}
.list button{display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:center;min-height:50px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:6px 12px;text-align:left;font-size:16px;line-height:1.2}
.list i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#efe4cf;font-style:normal;font-weight:800}.list .on i{background:var(--blue);color:#fff}
/* принтер */
.prn{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;justify-content:center}
.prn .rw{display:flex;gap:3px;margin:3px 0;align-items:center}
.prn .rw button,.prn .rw i{width:36px;height:42px;border-radius:7px;font-style:normal;flex:none}
.prn .rw i{width:19px;border-radius:4px;background:#e6dbc5}.prn .rw i.f,.prn .rw .f{background:#f08a4b;box-shadow:inset 0 -5px 0 #c9602a}
.cell{background:#fff;box-shadow:inset 0 0 0 2px var(--line)}
.dig{background:#0d4d55;color:#9ff0c8;font:800 21px/1 ui-monospace,Menlo,monospace}
.cod{font:800 22px/42px ui-monospace,Menlo,monospace;letter-spacing:.16em;background:#0d4d55;color:#9ff0c8;border-radius:8px;padding:0 2px 0 8px;flex:none}
.cap{font-size:14px;color:#4d5f64}
/* робот */
.bot{display:grid;grid-template-columns:minmax(0,1fr) 116px;gap:10px;align-items:center}
.pad{display:grid;grid-template-columns:repeat(3,36px);gap:4px;justify-content:center}.pad button{height:44px;border-radius:10px;font-size:20px}.pad button:disabled{opacity:.35}
.chips{display:flex;flex-wrap:wrap;gap:4px;min-height:36px;margin-top:8px;align-items:center}
.chips i{min-width:28px;height:32px;border-radius:8px;background:#efe4cf;display:grid;place-items:center;font-style:normal;font-weight:800}.chips i.now{background:var(--gold)}.chips i.bad{background:var(--red);color:#fff}
.rob{transition:transform .22s linear}
.two{display:grid;grid-template-columns:1fr 2fr;gap:10px}
.gate,.part{cursor:pointer}.gate:focus-visible,.part:focus-visible{outline:3px solid var(--gold)}
/* таблица */
.tab{width:100%;display:grid;gap:7px}
.tab button,.tab .hd{display:grid;grid-template-columns:minmax(0,1.35fr) repeat(3,minmax(0,1fr));gap:4px;align-items:center;text-align:center;width:100%}
.tab button{min-height:52px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);font-size:18px;font-weight:700;padding:4px 8px}.tab .hd{font-size:14px;color:#4d5f64;padding:0 8px;line-height:1.15}
.tab button :first-child{text-align:left;font-size:16px}.tab.ac button,.tab.ac .hd{grid-template-columns:1fr 1.4fr}
.think{display:grid;gap:8px;margin-bottom:10px}.think div{display:grid;grid-template-columns:100px minmax(0,1fr);gap:10px;align-items:center;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:9px 12px;line-height:1.25}
.think b{color:#a81d42}.think .lit{background:#fff3cf;box-shadow:inset 0 0 0 3px var(--gold)}
.rep b{position:absolute;left:52%;top:6px;background:#fff;color:#15323a;border-radius:14px;padding:5px 12px;font-size:15px;box-shadow:0 3px 8px #0004;animation:tik .4s both cubic-bezier(.2,1.500,.4,1)}
.kach{animation:kach .55s linear;transform-box:fill-box;transform-origin:50% 50%}@keyframes kach{to{transform:rotate(300deg)}}
.kat{animation:kat .5s cubic-bezier(.2,.8,.3,1)}@keyframes kat{from{transform:translateX(-160px)}}
.raz svg{animation:raz .5s .25s both cubic-bezier(.2,1.300,.4,1)}@keyframes raz{from{transform:translate(var(--dx),var(--dy))}}
.pila>g{animation:pila .5s forwards linear}@keyframes pila{90%{opacity:1}to{transform:translate(var(--px),var(--py)) rotate(720deg);opacity:0}}
.molot{animation:molot .3s both ease-in}@keyframes molot{0%{transform:translateY(-34px);opacity:1}55%{transform:none;opacity:1}100%{transform:translateY(-26px);opacity:0}}
.gn{animation:gn .35s}@keyframes gn{0%{transform:translateY(-7px)}50%{transform:translateY(4px)}}
.par{animation:up 1.2s infinite linear}@keyframes up{to{transform:translateY(-14px);opacity:0}}
@media(prefers-reduced-motion:reduce){.pila,.molot{display:none}}
.sloi{display:grid;gap:5px;margin-top:10px}.sloi button{padding:7px 0;background:none;display:block}.sloi svg{display:block;width:100%;border-radius:7px;box-shadow:0 0 0 2px #8a5628}
.lup svg{height:78px}.para{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.para button{border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);min-height:76px;padding:6px 8px;font-size:15px;font-weight:700;line-height:1.15}.para svg{display:block;height:38px;width:100%;margin-bottom:3px}
.para [data-b]{font-weight:500}.para .est{animation:tik .4s cubic-bezier(.2,1.500,.4,1)}
</style>
<div id="app"><div id="top"><button id="map" class="tb">Атлас</button><h1 id="ttl">Мастерская изобретателя</h1><div id="dots" aria-hidden="true"></div><button id="snd" class="z-btn"></button></div>
<div id="main"><div id="scene" aria-hidden="true"></div><div id="panel"><div id="in" aria-live="polite"></div></div></div></div>`;

const run=(opt,stop)=>{
const $=i=>document.getElementById(i), R=a=>a[Math.random()*a.length|0], N=(a,b)=>a+(Math.random()*(b-a+1)|0);
const last={},D=(k,a)=>{let v;do v=R(a);while(a.length>1&&v===last[k]);return last[k]=v};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=N(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const z=n=>n.toFixed(1).replace('.',','), mm=n=>z(n)+'&nbsp;mm', r1=n=>Math.round(n*10)/10;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SK={izm:'Измерять точно',ins:'Подбирать инструмент',ugl:'Выставлять угол',kod:'Печатать по коду',por:'Планировать порядок работы',bot:'Составлять маршрут роботу',fix:'Находить неисправность',tab:'Выбирать прибор по числам',voz:'Следить за воздухом в доме',inv:'Держать температуру',brev:'Сортировать брёвна',rasp:'Распиливать бревно',plit:'Узнавать плиты и фанеру',etap:'Знать путь дерева',otho:'Беречь дерево при распиле',tver:'Испытывать дерево на прочность',svo:'Подбирать дерево для вещи',vlag:'Считать влажность дерева',sush:'Учитывать усушку',plot:'Сравнивать плотность'};
/* отложенные действия: уход с экрана или острова их отменяет */
let turnNo=0;const timers=new Set();
const later=(fn,ms)=>{const n=turnNo,t=setTimeout(()=>{timers.delete(t);if(n==turnNo&&!stop.signal.aborted)fn()},calm?Math.min(ms,20):ms);timers.add(t)};

/* ---------- звук мотора: свой, остальное из общего Zvuk ---------- */
let ac;
const buzz=(f=110,t=.45,v=.05)=>{if(!Zvuk.on)return;try{ac??=new AudioContext();if(ac.state!='running')ac.resume().catch(()=>{});const s=ac.currentTime,o=ac.createOscillator(),q=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f*.6,s);o.frequency.linearRampToValueAtTime(f,s+t*.25);o.frequency.linearRampToValueAtTime(f*.7,s+t);q.type='lowpass';q.frequency.value=900;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.04);g.gain.setValueAtTime(v,s+t*.8);g.gain.exponentialRampToValueAtTime(.0001,s+t);o.connect(q).connect(g).connect(ac.destination);o.start(s);o.stop(s+t)}catch{}};
stop.signal.addEventListener('abort',()=>{timers.forEach(clearTimeout);ac?.close().catch(()=>{})});
const beep=f=>Zvuk.tap(f);

/* ---------- сцены ---------- */
const face=(x,y,h,w=11)=>`<circle cx="${x-w}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+w}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-w+1}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+w-1}" cy="${y+1}" r="3" fill="#15323a"/>`;
const smile=(x,y,h)=>`<path d="M${x-8} ${y+(h?0:5)}q8 ${h?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`;
const CAT=`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M54 232q0-44 20-46q22 2 20 46z" fill="#1d7f9f"/><path d="M58 186v-12M90 186v-12" stroke="#1d7f9f" stroke-width="6"/><rect x="64" y="204" width="20" height="13" rx="3" fill="#146380"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,138)}${smile(74,150,1)}<path d="M70 145h8l-4 5z" fill="#f2a3b3"/><path d="M50 148l-18-3M50 153l-17 4M98 148l18-3M98 153l17 4" stroke="#d9d3e6" stroke-width="1.6" stroke-linecap="round"/><path d="M43 126q31-13 62 0" fill="none" stroke="#7a4326" stroke-width="6"/><g fill="#7ad4ee" stroke="#ffc438" stroke-width="4"><circle cx="62" cy="119" r="9"/><circle cx="86" cy="119" r="9"/></g>`;
const bird=(x,y,h,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-6 40l-30 26 8 6 34-20z" fill="#1c2340"/><ellipse cx="0" cy="26" rx="27" ry="33" fill="#2c3560"/><path d="M8 4q26 14 12 50q-16-8-18-30z" fill="#1c2340"/><circle cx="0" cy="-10" r="22" fill="#3a3f78"/><g fill="#e9e3c8"><circle cx="-12" cy="20" r="2"/><circle cx="-4" cy="30" r="2"/><circle cx="-14" cy="36" r="2"/><circle cx="-2" cy="44" r="2"/><circle cx="-8" cy="10" r="2"/></g>${face(-3,-13,h,8)}<path d="M-9-5l-22 6 22 ${h?7:3}z" fill="#ffc438"/><path d="M-6 57v11M8 57v11" stroke="#d9793a" stroke-width="4" stroke-linecap="round"/></g>`;
const WHO={
bird:h=>bird(338,162,h),
tyap:h=>`<path d="M296 236q-8-40 8-62q-2-34 30-38q40-2 42 34q16 26 6 66z" fill="${h?'#7bb38a':'#8a6bb0'}"/><path d="M352 138q26 6 24 32q16 26 6 66h-24q14-52-6-98z" fill="${h?'#5c9570':'#6b4e90'}"/><path d="M306 142q4-32 34-30q26 0 28 28l14 6-78 4z" fill="#ffc438"/><path d="M332 112q10-6 16 1l0 28h-16z" fill="#e0a21c"/>${face(334,162,h,12)}<path d="${h?'M322 184q12 12 26 0':'M320 188l8-6 8 6 8-6 8 6'}" fill="none" stroke="#15323a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${h?'':'<path d="M350 172l16-8M354 164l8 8" stroke="#ffe9c4" stroke-width="5" stroke-linecap="round"/>'}<g transform="rotate(${h?-8:28} 296 206)"><path d="M292 168h8v56h-8z" fill="#c98350"/><path d="M280 158h32v14h-32z" fill="#54646b"/></g>`,
coon:h=>`<g transform="translate(-10 0)"><path d="M372 226q34-8 26-46q-8-14-18-4q6 26-14 34z" fill="#8a8f98"/><path d="M394 190l-14 2M396 206l-16-2" stroke="#4a4e58" stroke-width="7"/><path d="M300 236q-8-58 38-64q46 6 38 64z" fill="#8a8f98"/><path d="M318 236q-2-40 20-44q22 4 20 44z" fill="#d9dde2"/><path d="M308 128l-6-26 22 12zM368 128l6-26-22 12z" fill="#4a4e58"/><ellipse cx="338" cy="144" rx="35" ry="29" fill="#a7acb5"/><path d="M304 140q14-14 34 0q20-14 34 0q-4 18-20 16q-8-2-14-8q-6 6-14 8q-16 2-20-16z" fill="#3a3e48"/>${face(338,143,h,14)}<ellipse cx="338" cy="156" rx="6" ry="4.500" fill="#15323a"/>${smile(338,163,h)}</g>`,
buka:h=>{const f=h?'#c9d7dc':'#8b8378',s=Array.from({length:26},(_,i)=>{const a=i/26*6.283,r=i%2?62:50;return`${(338+Math.cos(a)*r).toFixed(0)} ${(174+Math.sin(a)*r).toFixed(0)}`}).join('L');return`<g transform="${h?'translate(152 105) scale(.55)':'translate(-22 0)'}"><path d="M${s}z" fill="${f}" stroke="${f}" stroke-width="8" stroke-linejoin="round"/><g fill="none" stroke="${h?'#a9bcc3':'#6f685e'}" stroke-width="3" stroke-linecap="round"><path d="M300 190q8 20 26 18M356 214q22-6 24-26M306 146q6-14 22-16"/></g><circle cx="322" cy="164" r="13" fill="#fff"/><circle cx="356" cy="160" r="16" fill="#fff"/><circle cx="325" cy="166" r="6" fill="#15323a"/><circle cx="352" cy="163" r="7" fill="#15323a"/><path d="M322 ${h?190:200}q18 ${h?14:-14} 36 0" fill="none" stroke="#15323a" stroke-width="4" stroke-linecap="round"/></g>`},
bear:h=>`<path d="M296 236q-8-58 42-66q50 8 42 66z" fill="#9a6238"/><path d="M314 236q-2-42 24-46q26 4 24 46z" fill="#d9a873"/><path d="M296 214q-16-14-10-32q14 4 22 18zM380 214q16-14 10-32q-14 4-22 18z" fill="#7f4e2b"/><circle cx="308" cy="116" r="13" fill="#7f4e2b"/><circle cx="368" cy="116" r="13" fill="#7f4e2b"/><circle cx="308" cy="116" r="6.500" fill="#d9a873"/><circle cx="368" cy="116" r="6.500" fill="#d9a873"/><ellipse cx="338" cy="140" rx="37" ry="32" fill="#9a6238"/><ellipse cx="338" cy="154" rx="18" ry="14" fill="#e6bd8c"/>${face(338,136,h,14)}<ellipse cx="338" cy="148" rx="7" ry="5" fill="#15323a"/>${smile(338,156,h)}<path d="M306 176q32 14 64 0v10q-32 14-64 0z" fill="#2f9fc4"/>`,
zhuk:h=>`<path d="M300 196l-22-8M298 212l-24 4M302 226l-20 14M376 196l22-8M378 212l24 4M374 226l20 14" stroke="#3a241a" stroke-width="7" stroke-linecap="round"/><ellipse cx="338" cy="204" rx="42" ry="36" fill="${h?'#6f9a4f':'#6b3f28'}"/><path d="M338 172v66" stroke="${h?'#4f7536':'#432518'}" stroke-width="4"/><g fill="${h?'#4f7536':'#432518'}"><circle cx="316" cy="198" r="5"/><circle cx="322" cy="218" r="5"/><circle cx="360" cy="198" r="5"/><circle cx="354" cy="218" r="5"/></g><path d="M322 118q-10-24-28-22M354 118q10-24 28-22" fill="none" stroke="#3a241a" stroke-width="5" stroke-linecap="round"/><ellipse cx="338" cy="142" rx="33" ry="29" fill="${h?'#83b35f':'#84502f'}"/>${face(338,136,h,13)}${h?smile(338,150,h):'<path d="M322 152q-8 16 8 20q-4-10 0-16zM354 152q8 16-8 20q4-10 0-16z" fill="#ffe9c4"/><path d="M324 126l18 6M352 126l-10 6" stroke="#2a160d" stroke-width="4" stroke-linecap="round"/>'}`,
dyat:h=>`<path d="M356 222l24 26-14 4-22-24z" fill="#15202b"/><ellipse cx="338" cy="194" rx="31" ry="42" fill="#23303c"/><path d="M322 164q-12 36 8 68q18-6 16-60z" fill="#fffaf1"/><path d="M322 214q6 20 20 20q12-6 8-24z" fill="#d92b57"/><path d="M350 168q26 14 18 58q-20-8-24-44z" fill="#15202b"/><path d="M356 188l12 4M354 200l14 4M356 212l10 4" stroke="#fffaf1" stroke-width="3.500" stroke-linecap="round"/><circle cx="336" cy="134" r="28" fill="#fffaf1"/><path d="M310 128q2-32 30-32q26 4 26 34q-8 18-16 24q4-22-10-30q-14-6-30 4z" fill="#d92b57"/><path d="M314 137l-44 9 44 7z" fill="#5b6c74"/><path d="M314 145h-44l44 8z" fill="#3a484e"/>${face(334,136,h,9)}${smile(338,150,h)}<path d="M326 236v12M346 236v10" stroke="#5b6c74" stroke-width="5" stroke-linecap="round"/>`,
truh:h=>`<path d="M290 238q10-24 8-54l-2-44h84l-2 44q-2 30 12 54q-18-10-26 2q-12-14-26 0q-14-14-24 0q-10-10-24-2z" fill="${h?'#a57045':'#6f5a49'}"/><path d="M360 140h20l-2 44q-2 30 12 54q-14-8-24 0q-10-46-6-98z" fill="${h?'#80522f':'#54443a'}"/><ellipse cx="338" cy="140" rx="42" ry="13" fill="${h?'#eebd7c':'#a08a72'}"/><ellipse cx="338" cy="140" rx="27" ry="8" fill="none" stroke="${h?'#c98350':'#7d6858'}" stroke-width="3"/><ellipse cx="338" cy="140" rx="12" ry="3.500" fill="none" stroke="${h?'#c98350':'#7d6858'}" stroke-width="3"/>${h?'<path d="M338 140v-34" stroke="#2f9150" stroke-width="5" stroke-linecap="round"/><path d="M338 118q-22 0-24-20q22 0 24 20zM338 110q20-2 22-22q-20 2-22 22z" fill="#5fbf5a"/>':'<path d="M372 176h22q0-14-13-14t-13 14z" fill="#d97b4a"/><path d="M378 176h7v12h-7z" fill="#ffe9c4"/><path d="M300 214h-20q0-12 11-12t11 12z" fill="#d97b4a"/><path d="M288 214h6v10h-6z" fill="#ffe9c4"/><path d="M322 156l-6 14 8 8-6 12" fill="none" stroke="#3f322a" stroke-width="3"/>'}${face(338,178,h,13)}<path d="${h?'M326 196q12 12 26 0':'M326 204q6-10 12-3q6-8 14 3'}" fill="none" stroke="#15323a" stroke-width="3.500" stroke-linecap="round"/>`};
let th=0,view={who:'bird',happy:false,p:0};
const put=h=>{const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',h)};
/* скворечник: собирается по мере урока, p от 0 до 6 */
const house=(p,h)=>{if(!p)return`<g transform="rotate(-11 200 228)"><path d="M172 142h54l-4 86h-46z" fill="#a08064"/><path d="M190 142l-6 86M208 142l4 86" stroke="#6d5340" stroke-width="3"/><path d="M160 148l42-30 30 16-6 12z" fill="#7d6450"/><circle cx="198" cy="172" r="6" fill="#2b1d14"/><path d="M178 160l14-4M206 198l14 6" stroke="#54646b" stroke-width="3"/></g>`;
const c=p>5?['#2f9fc4','#1d7f9f','#d92b57','#a81d42']:['#f0bd76','#d39a55','#c98350','#a5623a'];
return(p==1?'<path d="M150 214h100v14h-100z" fill="#f0bd76"/><path d="M178 214v14M214 214v14" stroke="#54646b" stroke-width="2" stroke-dasharray="3 3"/>':`<path d="M168 144h64v84h-64z" fill="${c[0]}"/><path d="M216 144h16v84h-16z" fill="${c[1]}"/>`)
+(p>2?`<circle cx="194" cy="174" r="15" fill="#3a2416"/>`:'')+(p>5&&h?`<g>${bird(195,180,1,.5)}</g>`:'')+(p>3?`<path d="M154 150l46-42 46 42-8 7-38-34-38 34z" fill="${c[2]}"/><path d="M200 108l46 42-8 7-38-34z" fill="${c[3]}"/><path d="M172 144l28-22 28 22z" fill="${c[0]}"/>`:'')+(p>4?'<path d="M176 200h34" stroke="#7a4326" stroke-width="6" stroke-linecap="round"/>':'')};
/* места уроков про дерево: верх украшает общая живая сцена */
if(window.Scena?.D){const D=Scena.D;Scena.M.lesopilka??={v:D.cloud(-280,-30,1,95)+D.cloud(80,-130,1.300,130)+D.cloud(300,-70,.8,80)+D.birds(-6,'#3c6e74',44),sv:'255,240,190',at:'20% 25%',p:'pux'};
Scena.M.duplo??={v:D.bulbs(-58)+D.lamp(296,-66,'#5fbf5a')+D.rope(92,-420,372,D.herb('#8fbf5a')),sv:'255,205,120',at:'48% 32%',p:'pyl'}}
const fir=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 0h6v14h-6z" fill="#7a4a2c"/><path d="M0-62l22 34h-10l16 28h-56l16-28h-10z" fill="#3f8a5a"/><path d="M0-62l22 34h-10l16 28h-20z" fill="#2f6e48"/></g>`;
const FOREST=v=>`<path d="M-600-600h1600v900h-1600z" fill="#8fd0e0"/><path d="M-600 40h1600v120h-1600z" fill="#c4e8e4"/><path d="M-600 150q140-70 300-24q130-60 260-6q120-50 260 4q140-56 300 0q160-44 480 20v80h-1600z" fill="#8cc7a4"/>
${[-330,-262,-190,-120,-60,-8,26,112,300,346,398,452,520,600,690].map((x,i)=>fir(x,196-i%3*7,.9+i%4*.16)).join('')}<path d="M-600 200q300-22 620-8q190-12 380 0q300-16 600 4v110h-1600z" fill="#7cb35f"/>
<path d="M128 92h12v138h-12zM270 92h12v138h-12z" fill="#8a5a34"/><path d="M112 96l94-46 92 46-6 12h-174z" fill="#d92b57"/><path d="M206 50l92 46-6 12h-32z" fill="#a81d42"/><path d="M140 108h130v70h-130z" fill="#5a3a24" opacity=".55"/>
<g class="spin" style="animation-duration:${v.p||v.happy?1.6:14}s"><circle cx="205" cy="166" r="27" fill="#c9d7dc" stroke="#8fa3aa" stroke-width="7" stroke-dasharray="7 4.500"/><circle cx="205" cy="166" r="16" fill="#e8f0f2"/><path d="M205 152v28M191 166h28" stroke="#8fa3aa" stroke-width="3"/></g><path d="M138 176h134v12h-134z" fill="#c98350"/><path d="M146 188h9v40h-9zM256 188h9v40h-9z" fill="#8a5a34"/>
${v.p<6?`<g class="${v.p||v.happy?'roam':''}"><path d="M130 160h48v17h-48z" fill="#8a5636"/><ellipse cx="178" cy="168.500" rx="5" ry="8.500" fill="#eebd7c"/></g>`:''}`;
const FRONT=v=>`<path d="M-600 230q300-8 700 0q300 8 900 0v80h-1600z" fill="#69a04f"/><g>${Array.from({length:Math.max(0,3-Math.ceil(v.p/2))},(_,i)=>`<circle cx="${136+i*21}" cy="236" r="11" fill="#8a5636"/><circle cx="${136+i*21}" cy="236" r="7.500" fill="#eebd7c"/><circle cx="${136+i*21}" cy="236" r="3.500" fill="none" stroke="#c98350" stroke-width="1.500"/>`).join('')}</g><g>${Array.from({length:v.p},(_,i)=>`<path d="M${214+i%2*4} ${240-i*7}h64v6h-64z" fill="${i%2?'#e0a86a':'#f0bd76'}"/>`).join('')}</g>`;
/* в дупле полка наполняется готовыми вещами */
const HOLLOW=v=>`<path d="M-600-600h1600v900h-1600z" fill="#7a4d2c"/><path d="M-600 206h1600v100h-1600z" fill="#4f301b"/><g fill="none" stroke="#6a4124" stroke-width="7" opacity=".8"><path d="M-40-300q-30 240 6 510M20-300q40 250-4 510M118-300q-24 240 0 510M268-300q30 240-6 510M392-300q-34 240 8 510M470-300q30 250-10 510"/></g><circle cx="192" cy="64" r="45" fill="#4f301b"/><circle cx="192" cy="64" r="37" fill="#9adcec"/><path d="M158 78q16-18 34-4q18-14 34 2q-8 24-34 25q-26-1-34-23z" fill="#8fc96a"/><circle cx="208" cy="48" r="8" fill="#ffc438"/><path d="M190 27h4v74h-4z" fill="#4f301b"/>
<path d="M126 176h152v9h-152z" fill="#c98350"/><path d="M136 185l8 14M268 185l-8 14" stroke="#4f301b" stroke-width="5"/><g>${['<path d="M138 176v-26q0-10 6-10t6 10v26z" fill="#e0a86a"/><ellipse cx="144" cy="140" rx="7" ry="10" fill="#f0bd76"/>','<path d="M158 176v-20h26v20z" fill="#d92b57"/><path d="M158 156h26v6h-26z" fill="#a81d42"/><path d="M168 160h6v6h-6z" fill="#ffc438"/>','<path d="M203 176q-13-6-7-17q-6-9 7-14q13 5 7 14q6 11-7 17z" fill="#c9602a"/><path d="M201 124h4v40h-4z" fill="#5d3017"/>','<path d="M222 176v-34h20v34z" fill="#f0bd76"/><path d="M229 142v-8h6v8z" fill="#c98350"/>','<path d="M250 176l4-22h18l4 22z" fill="#c98350"/><path d="M252 166h23M254 158h19" stroke="#7a4326" stroke-width="2.500"/>'].slice(0,Math.max(0,v.p-(v.p>5?1:0))).join('')}</g>`;
const BENCH=v=>`<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v7h-1600z" fill="#c07a4a"/><g><path d="M160 212h80v16h-80z" fill="#f0bd76"/><path d="M160 224h80v4h-80z" fill="#c98350"/><path d="M196 ${v.happy?206:196}h5v10h-5zM192 ${v.happy?203:193}h13v4h-13z" fill="#54646b"/></g>`;
const wall=(a,b,c)=>`<path d="M-600-600h1600v900h-1600z" fill="${a}"/><path d="M-600 206h1600v100h-1600z" fill="${b}"/>${c}`;
function scene(o={}){Object.assign(view,o);const v=view;
const who=`<g class="${v.happy?'hop':'live l2'}">${WHO[v.who](v.happy)}</g>`;
if(th>1)return put(`<svg data-m="${th==2?'lesopilka':'duplo'}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">${th==2?FOREST(v):HOLLOW(v)}<g class="live">${CAT}</g>${who}${th==2?FRONT(v):BENCH(v)}</svg>`);
put(`<svg data-m="${th?'dom':'masterskaya'}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">`+(th?wall('#f2c9a0','#c98f62',`<path d="M-600-600h1600v806h-1600z" fill="#7fc0b4"/><path d="M-600 200h1600v8h-1600z" fill="#fffaf1"/>
<rect x="140" y="28" width="96" height="92" rx="8" fill="#fffaf1"/><rect x="148" y="36" width="80" height="76" fill="#bfe9f2"/><path d="M148 96q22-18 42-4q18-14 38 0v20h-80z" fill="#8fc96a"/><circle cx="212" cy="54" r="10" fill="#ffc438"/><path d="M186 36h4v76h-4z" fill="#fffaf1"/>
<rect x="252" y="30" width="104" height="30" rx="9" fill="#fffaf1"/><path d="M262 50h84" stroke="#b9ccd0" stroke-width="4" stroke-linecap="round"/><circle cx="344" cy="40" r="3" fill="#5fbf5a"/>
<path d="M132 206v-44q0-12 12-12h92q12 0 12 12v44z" fill="#d92b57"/><path d="M124 210v-30q0-8 9-8t9 8v14h96v-14q0-8 9-8t9 8v30z" fill="#a81d42"/>
<g fill="#8b8378">${[[150,238],[262,246],[214,250],[128,250],[286,236],[232,234]].slice(0,Math.max(0,6-v.p)).map(([x,y])=>`<path d="M${x-9} ${y}q2-9 9-6q9-5 10 4q5 6-5 6h-10q-6 0-4-4z"/>`).join('')}</g>
<g class="${v.p||v.happy?'roam':''}"><ellipse cx="172" cy="250" rx="28" ry="7" fill="#8a5a3a" opacity=".5"/><path d="M144 238v7q4 9 28 9t28-9v-7z" fill="#23333a"/><ellipse cx="172" cy="238" rx="28" ry="9" fill="#3b525c"/><ellipse cx="172" cy="236" rx="9" ry="3" fill="${v.p||v.happy?'#5fbf5a':'#d92b57'}"/></g>
<g class="live">${CAT}</g>${who}`):wall('#2c6b74','#1d4f57',`
<rect x="18" y="18" width="92" height="82" rx="8" fill="#7a4326"/><rect x="26" y="26" width="76" height="66" fill="#bfe9f2"/><path d="M26 80q20-16 38-4q16-14 38 2v14h-76z" fill="#8fc96a"/><path d="M62 26h4v66h-4z" fill="#7a4326"/>
<path d="M138 26h224v54h-224z" fill="#c98f62"/><g fill="none" stroke-linecap="round"><path d="M160 38v32" stroke="#54646b" stroke-width="6"/><path d="M150 40h20" stroke="#54646b" stroke-width="9"/><path d="M196 36v34" stroke="#d92b57" stroke-width="7"/><path d="M196 58v12" stroke="#dfe7ea" stroke-width="4"/><path d="M222 66l34-24" stroke="#dfe7ea" stroke-width="9"/><path d="M256 42l10-7" stroke="#ffc438" stroke-width="11"/></g><rect x="288" y="40" width="58" height="22" rx="4" fill="#ffc438"/><rect x="306" y="46" width="22" height="9" rx="4" fill="#9ff0c8"/>
<g class="live">${CAT}</g>${who}<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v7h-1600z" fill="#c07a4a"/><g class="${v.happy&&v.p<6?'hop':''}">${house(v.p,v.happy||v.p>5)}</g>`))+'</svg>')}
const party=n=>{const d=document.createElement('div');d.className='fx';d.innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join('');$('scene').append(d);setTimeout(()=>d.remove(),2200)};

/* ---------- инструменты: рисунок 80×52, что делает, для какой работы ---------- */
const TOOL={
dal:{n:'Лазерный дальномер',d:'измеряет лучом большие расстояния',i:'<rect x="14" y="6" width="24" height="42" rx="6" fill="#f08a4b"/><rect x="18" y="11" width="16" height="13" rx="2" fill="#bfe9f2"/><path d="M19 32h4M25 32h4M31 32h3M19 39h4M25 39h4M31 39h3" stroke="#7a3a16" stroke-width="4"/><path d="M40 12h34" stroke="#d92b57" stroke-width="3" stroke-dasharray="5 4"/><path d="M75 4v18" stroke="#54646b" stroke-width="3"/>'},
sht:{n:'Штангенциркуль',d:'точно измеряет небольшие детали и отверстия',i:'<path d="M8 14h66v10h-66z" fill="#8fa3aa"/><path d="M12 14v32l6-4V24zM18 14v-8l-6 8z" fill="#54646b"/><path d="M34 10h28v18h-28z" fill="#23333a"/><path d="M34 26v20l-6-4v-16zM34 10v-6l-6 10z" fill="#54646b"/><rect x="40" y="14" width="18" height="9" rx="2" fill="#9ff0c8"/>'},
uro:{n:'Лазерный уровень',d:'рисует лучом ровную горизонтальную линию',i:'<path d="M4 20h72" stroke="#d92b57" stroke-width="3"/><rect x="20" y="12" width="40" height="18" rx="4" fill="#ffc438"/><rect x="31" y="16" width="18" height="9" rx="4" fill="#9ff0c8"/><path d="M40 30l-14 18M40 30l14 18M40 30v18" stroke="#54646b" stroke-width="3" stroke-linecap="round"/>'},
ugl:{n:'Угломер',d:'измеряет угол между двумя сторонами',i:'<path d="M14 42l46-34" stroke="#ffc438" stroke-width="8" stroke-linecap="round"/><path d="M14 42h58" stroke="#2f9fc4" stroke-width="8" stroke-linecap="round"/><circle cx="15" cy="42" r="8" fill="#23333a"/><path d="M44 38q0-9-5-14" fill="none" stroke="#d92b57" stroke-width="3"/>'},
vla:{n:'Влагомер',d:'показывает, сухое дерево или сырое',i:'<path d="M32 2v10M46 2v10" stroke="#54646b" stroke-width="4"/><rect x="24" y="10" width="30" height="38" rx="6" fill="#23333a"/><rect x="29" y="15" width="20" height="11" rx="2" fill="#9ff0c8"/><path d="M39 30q8 9 0 13q-8-4 0-13z" fill="#7ad4ee"/>'},
pil:{n:'Дисковая пила',d:'быстро режет доски по прямой',i:'<circle cx="32" cy="32" r="16" fill="#c9d7dc" stroke="#8fa3aa" stroke-width="4" stroke-dasharray="4 3"/><circle cx="32" cy="32" r="4" fill="#54646b"/><path d="M12 30q2-22 24-22h18q16 0 18 14l-8 4q-4-8-12-6l-4 10z" fill="#2f9fc4"/>'},
lob:{n:'Лобзик',d:'режет тонкой пилкой по кривой линии',i:'<path d="M12 12q0-6 8-6h36q12 0 12 14v8h-10v-6h-24v8h-22z" fill="#2f9150"/><path d="M10 30h34v5h-34z" fill="#54646b"/><path d="M20 35v14l5-3V35z" fill="#8fa3aa"/>'},
rub:{n:'Рубанок',d:'снимает с доски тонкую стружку',i:'<path d="M8 28q2-12 16-12h12q4-10 18-10q14 0 16 10l4 14z" fill="#d92b57"/><path d="M6 30h68v8h-68z" fill="#8fa3aa"/><path d="M36 16q8 6 20 0" fill="none" stroke="#7d1734" stroke-width="4"/><path d="M36 38q-4 12-14 8q-8-4-2-8" fill="none" stroke="#e8b06a" stroke-width="4"/>'},
dre:{n:'Дрель',d:'сверлит круглые отверстия',i:'<path d="M28 8h32q10 0 10 10q0 8-10 8h-4l4 20h-14l-4-20h-14z" fill="#1d7f9f"/><path d="M18 11h10v12h-10z" fill="#54646b"/><path d="M2 17h16" stroke="#8fa3aa" stroke-width="5"/><rect x="42" y="42" width="22" height="7" rx="2" fill="#23333a"/>'},
shl:{n:'Шлифмашина',d:'стирает шершавость и занозы',i:'<path d="M20 10q24-8 46 4q8 6 4 14q-18-8-32-2v8h-20q-6-16 2-24z" fill="#ffc438"/><path d="M14 34h34v6h-34z" fill="#23333a"/><path d="M12 40h38v6h-38z" fill="#c9602a"/><path d="M16 49h2M26 50h2M36 49h2M46 50h2" stroke="#c98350" stroke-width="3" stroke-linecap="round"/>'},
noz:{n:'Электроножницы',d:'режут тонкое: картон, ткань, кожу',i:'<path d="M34 14h32q10 0 10 8t-10 10h-32z" fill="#2f9fc4"/><path d="M36 16l-30-4 28 14zM36 30l-28 6 28-14z" fill="#8fa3aa"/><circle cx="36" cy="23" r="5" fill="#54646b"/><path d="M52 32h12v14h-12z" fill="#23333a"/>'},
tru:{n:'Трубогиб',d:'плавно сгибает трубу, не ломая её',i:'<path d="M8 44V28Q8 10 28 10h12" fill="none" stroke="#8fa3aa" stroke-width="7"/><circle cx="29" cy="29" r="12" fill="#d92b57"/><circle cx="29" cy="29" r="4" fill="#7d1734"/><path d="M36 36l34 10M38 22l34-12" stroke="#d92b57" stroke-width="7" stroke-linecap="round"/>'},
pri:{n:'3D-принтер',d:'печатает деталь слой за слоем по компьютерной модели',i:'<rect x="14" y="4" width="52" height="44" rx="5" fill="#23333a"/><rect x="20" y="10" width="40" height="32" fill="#bfe9f2"/><path d="M20 14h40" stroke="#54646b" stroke-width="3"/><path d="M36 12h8v6l-4 5-4-5z" fill="#54646b"/><path d="M32 38h16v4h-16zM34 33h12v4h-12zM36 28h8v4h-8z" fill="#f08a4b"/>'}};
const icon=k=>`<svg viewBox="0 0 80 52" aria-hidden="true">${(TOOL[k]||DEV[k]).i}</svg>`;
const GR=[['dal','sht','uro','ugl','vla'],['pil','lob','rub','dre','shl','noz','tru','pri']];
/* [инструмент, заголовок, задание, что нужно, что убрать из вариантов] */
const JOBS=[
['dal','От стены до стены','Скворцы хотят натянуть гирлянду через весь двор. Узнай расстояние от забора до забора.','большое расстояние',[]],
['dal','Высокий потолок','Нужна высота комнаты от пола до потолка, а лестницы нет.','большое расстояние, до которого не дотянуться',[]],
['sht','Крошечный винтик','Узнай толщину винтика с точностью до десятой доли миллиметра.','точный размер маленькой детали',[]],
['sht','Какая трубочка?','Узнай, какой ширины отверстие в маленькой трубочке.','точный размер небольшого отверстия',[]],
['uro','Три кормушки в ряд','Три кормушки должны висеть на стене на одной ровной линии.','ровная горизонтальная линия',['ugl']],
['uro','Длинная полка','Перед тем как сверлить, покажи на стене ровную линию для полки.','ровная горизонтальная линия',['ugl']],
['ugl','Наклон горки','Проверь, какой наклон у горки: по чертежу между ней и землёй 30°.','угол',['uro']],
['ugl','Острый уголок','Рамка собрана из двух реек. Проверь, точно ли между ними 90°.','угол',['uro']],
['vla','Доска после дождя','Доска лежала под дождём. Узнай, высохла ли она внутри.','узнать, сколько в дереве воды',[]],
['vla','Свежее бревно','Сырое дерево потом покоробится. Проверь дощечку перед работой.','узнать, сколько в дереве воды',[]],
['pil','Ровно пополам','Распили длинную толстую доску прямо поперёк.','прямой распил толстой доски',['lob','noz']],
['lob','Фанерное облако','Вырежи из фанеры облако с волнистым краем.','распил по кривой линии',['noz']],
['lob','Рыбка из фанеры','Вырежи из фанеры рыбку с круглым хвостом.','распил по кривой линии',['noz']],
['rub','Слишком толстая','Доска чуть толще, чем нужно. Сними тонкий слой по всей длине.','снять слой дерева',['shl']],
['dre','Место для шурупа','Сделай в дощечке круглое отверстие под шуруп.','круглое отверстие',['lob']],
['dre','Дырочки для верёвки','У качелей нужны два круглых отверстия для верёвки.','круглые отверстия',['lob']],
['shl','Осторожно, заноза!','Край дощечки шершавый и колется. Сделай его гладким.','убрать шершавость',['rub']],
['noz','Коробка для гнезда','Вырежи выкройку коробки из большого листа картона.','разрезать тонкий картон',['lob','pil']],
['tru','Ручка для тележки','Согни прямую трубу в дугу так, чтобы она не сломалась.','согнуть трубу',[]],
['pri','Потерянная крышка','У фонарика потерялась крышка необычной формы, но есть её компьютерная модель. Сделай новую.','деталь сложной формы по модели',[]]];
const jobG=(hard)=>{const [k,h,x,need,no]=D('job',JOBS),g=GR.find(a=>a.includes(k)),o=GR.find(a=>a!=g),ok=a=>mix(a.filter(t=>t!=k&&!no.includes(t)));
const wr=hard?ok(g).slice(0,3):[...ok(g).slice(0,2),...ok(o).slice(0,1)];return{sk:'ins',t:'job',k,need,o:mix([k,...wr]),h,x}};

/* ---------- порядок работы: каждый шаг опирается на предыдущий ---------- */
const PLAN=[
{h:'Полочка для книг',x:'Расставь шаги по порядку: нажимай на них от первого к последнему.',s:[['Измерить место на стене',''],['Начертить линию на доске','Сначала узнай размер, иначе непонятно, где чертить.'],['Отпилить доску по линии','Без линии пила уйдёт вбок.'],['Отшлифовать края','Пила сделает новый шершавый край, поэтому шлифуют после неё.'],['Покрасить полку','Шлифовка сотрёт краску, поэтому красят позже.'],['Повесить полку по уровню','Красить лучше до того, как полка окажется на стене.']]},
{h:'Крючок из принтера',x:'Нужен крючок на дверцу шкафа. Нажимай на шаги от первого к последнему.',s:[['Измерить толщину дверцы',''],['Начертить модель на компьютере','Для модели нужен точный размер.'],['Отправить модель в принтер','Принтеру пока нечего печатать: нет модели.'],['Дождаться последнего слоя','Печать ещё не началась: принтер не получил модель.'],['Снять крючок с площадки','Деталь ещё печатается, её нельзя трогать.'],['Примерить крючок на дверцу','Крючок пока лежит в принтере.']]},
{h:'Подставка для карандашей',x:'Сделаем её из бруска. Нажимай на шаги от первого к последнему.',s:[['Проверить влагомером, сухой ли брусок',''],['Отметить места для отверстий','Сначала проверь дерево: сырое покоробится, и разметка собьётся.'],['Просверлить отверстия','Без отметок отверстия выйдут вкривь.'],['Отшлифовать брусок','После дрели останутся занозы, поэтому шлифуют позже.'],['Покрыть лаком','Лак кладут на гладкое, иначе шлифовка его сотрёт.'],['Дать лаку высохнуть','Сохнуть пока нечему: лака ещё нет.']]}];
const planG=n=>{const p=D('plan',PLAN),s=p.s.slice(0,n);let o;do o=mix(s.map((_,i)=>i));while(o.every((v,i)=>v==i));return{sk:'por',t:'chain',h:p.h,x:p.x,s,o}};

/* ---------- фигуры для принтера, сверху вниз ---------- */
const FIG=[['чашка',['10010','10011','10011','11110']],['пирамидка',['00100','01110','01110','11111']],['ворота',['10101','11111','11011','11011']],['домик',['00100','01110','11011','11011']],['уточка',['01100','11100','01111','01110']],['кактус',['00100','10101','11111','00100']],['ключик',['01110','01010','01110','00100']],['лодочка',['00100','00110','11111','01110']]];

/* ---------- бытовые приборы ---------- */
const DEV={
con:{n:'Кондиционер',i:'<rect x="6" y="8" width="68" height="24" rx="7" fill="#fff" stroke="#8fa3aa" stroke-width="2"/><path d="M14 26h52" stroke="#8fa3aa" stroke-width="3"/><path d="M22 36q4 5 0 11M40 36q4 5 0 11M58 36q4 5 0 11" stroke="#2f9fc4" stroke-width="3" fill="none" stroke-linecap="round"/>'},
teplo:{n:'Обогреватель',i:'<path d="M14 16v26M24 16v26M34 16v26M44 16v26M54 16v26M64 16v26" stroke="#f08a4b" stroke-width="8" stroke-linecap="round"/><path d="M12 44h54" stroke="#54646b" stroke-width="4"/><path d="M26 1q4 4 0 8M40 1q4 4 0 8M54 1q4 4 0 8" stroke="#d92b57" stroke-width="3" fill="none"/>'},
uvl:{n:'Увлажнитель',i:'<path d="M26 26h28l6 22h-40z" fill="#7ad4ee"/><path d="M28 22h24v6h-24z" fill="#1d7f9f"/><path d="M40 20q-10-8 0-18M50 18q8-6 2-14M30 18q-8-6-2-14" stroke="#8fc3d6" stroke-width="4" fill="none" stroke-linecap="round"/>'},
osu:{n:'Осушитель',i:'<rect x="24" y="4" width="32" height="44" rx="5" fill="#fff" stroke="#8fa3aa" stroke-width="2"/><path d="M30 12h20M30 18h20" stroke="#8fa3aa" stroke-width="3"/><path d="M27 32h26v13h-26z" fill="#2f9fc4"/><path d="M4 14l14 8M4 28h14M76 14l-14 8M76 28h-14" stroke="#7ad4ee" stroke-width="3" stroke-dasharray="4 3"/>'}};
const after={con:(t,h)=>[Math.min(t,Math.max(16,t-9)),Math.max(30,Math.min(h+10,55))],teplo:(t,h)=>[t+9,Math.round(h*.6)],uvl:(t,h)=>[t,Math.min(95,h+22)],osu:(t,h)=>[t,Math.max(12,h-28)]};
const okT=t=>t>=20&&t<=25, okH=h=>h>=40&&h<=60;

/* ---------- части робота-пылесоса, вид снизу ---------- */
const PART={
side:{n:'Боковая щётка',d:'выметает пыль из углов',s:['Посреди комнаты чисто, а в углах и вдоль стен пыль остаётся.'],w:'На боковую щётку намотались нитки. Сняли их, и углы снова чистые.'},
main:{n:'Главный валик',d:'поднимает мусор с пола',s:['Робот проезжает прямо по крошкам, а крошки и шерсть остаются лежать.'],w:'Валик был весь в волосах и не крутился. Почистили, и он снова поднимает мусор.'},
filt:{n:'Фильтр',d:'задерживает мелкую пыль и пропускает воздух',s:['Щётки крутятся, но робот почти не тянет воздух. Бак пустой, а внутри всё серое от мелкой пыли.'],w:'Фильтр забился, и воздух через него не шёл. Вытряхнули пыль, и робот снова тянет.'},
whee:{n:'Колёса',d:'возят робота',s:['Робот кружится на одном месте, хотя батарея полная и дорога свободна.'],w:'Одно колесо застряло, в него попала нитка. Вытащили, и робот едет прямо.'},
eyes:{n:'Датчики высоты',d:'замечают край лестницы',s:['Пол ровный, а робот останавливается и пищит: «Впереди ступенька!»'],w:'Датчики запылились и ошибались. Протёрли их сухой мягкой тряпочкой, и робот поверил полу.'},
cont:{n:'Контакты зарядки',d:'принимают ток от зарядной базы',s:['Робот всю ночь стоял на зарядной базе, а утром разряжен.'],w:'Контакты запылились, и ток не проходил. Протёрли сухой тряпочкой, и зарядка пошла.'}};

/* ---------- робот на поле ---------- */
const DIR={U:[0,-1,'↑','вверх'],L:[-1,0,'←','влево'],R:[1,0,'→','вправо'],D:[0,1,'↓','вниз']};
const solve=m=>{const key=(x,y,k)=>x+9*y+99*k,q=[[m.s[0],m.s[1],0,'']],seen=new Set([key(...m.s,0)]),full=(1<<m.d.length)-1;
while(q.length){const [x,y,k,p]=q.shift();if(k==full&&(!m.ret||x==m.s[0]&&y==m.s[1]))return p;for(const c in DIR){const a=x+DIR[c][0],b=y+DIR[c][1];if(a<0||b<0||a>=m.W||b>=m.H||m.b.some(o=>o[0]==a&&o[1]==b))continue;const i=m.d.findIndex(o=>o[0]==a&&o[1]==b),kk=i<0?k:k|1<<i;if(seen.has(key(a,b,kk)))continue;seen.add(key(a,b,kk));q.push([a,b,kk,p+c])}}return null};
const botG=(nb,nd,lo,hi,ret,o)=>{for(;;){const c=mix(Array.from({length:20},(_,i)=>[i%5,i/5|0])),m={W:5,H:4,s:c[0],b:c.slice(1,1+nb),d:c.slice(1+nb,1+nb+nd),ret},p=solve(m);if(p&&p.length>=lo&&p.length<=hi)return{t:'bot',...m,sol:p,max:p.length+(ret?2:4),...o}}};

const fx=(T,o)=>()=>({...(typeof T=='function'?T():T),...o});
const NAMES=['Кит','Шмель','Ёжик','Сова','Лис','Жук'];
const G={
fit(){const h=r1(N(90,160)/10),o=mix([[r1(h-.2),1],[r1(h+N(2,5)/10),0],[r1(h-N(15,25)/10),0]]);return{sk:'izm',t:'fit',hole:h,o,h:'Жёрдочка для скворца',x:`Отверстие ${mm(h)}. Жёрдочка должна входить, но не болтаться: быть тоньше на 0,1–0,3&nbsp;mm. Измерь каждую.`}},
fit4(){const h=r1(N(90,160)/10),o=mix([[r1(h-R([.1,.3])),1],[r1(h+.1),0],[r1(h+1),0],[r1(h-.8),0]]);return{sk:'izm',t:'fit',hole:h,o,h:'Почти одинаковые',x:`Отверстие ${mm(h)}. Нужна жёрдочка тоньше на 0,1–0,3&nbsp;mm. На глаз их не различить.`}},
lvl(){return{sk:'ugl',t:'ang',m:'lvl',a:R([-1,1])*N(4,12),tgt:0,h:'Полка наклонилась',x:'С неё всё скатывается. Поверни полку так, чтобы она легла вдоль красного луча: угол 0°.'}},
roof(){const g=R([30,35,40,45]);return{sk:'ugl',t:'ang',m:'roof',a:R([5,10,65]),tgt:g,h:'Крыша от дождя',x:`По чертежу скат крыши поднят на <b>${g}°</b>, чтобы вода стекала. Выставь его по угломеру.`}},
ang(){return R([G.lvl,G.roof])()},
code(){const [n,r]=D('fig',FIG);return{sk:'kod',t:'code',n,r,h:'Ты теперь принтер',x:'Печатай слои снизу вверх. В коде 1 значит «клади пластик», 0 значит «оставь пусто».'}},
err(){const [n,r]=D('fig',FIG),y=N(0,3),x=N(0,4),w=r.map((s,i)=>i==y?s.slice(0,x)+(1-s[x])+s.slice(x+1):s);return{sk:'kod',t:'err',n,r,w,bad:[y,x],h:'Одна цифра испорчена',x:`Чертёж верный, это ${n}. А в коде одна цифра не та. Найди её и нажми, чтобы исправить.`}},
job:()=>jobG(false),jobH:()=>jobG(true),
plan:()=>planG(4),planH:()=>planG(R([5,6])),
fix(){const k=D('part',Object.keys(PART));return{sk:'fix',t:'fix',k,h:'Робот приболел',x:R(PART[k].s)+' Робот выключен и лежит вверх колёсами. Нажми на часть, которую нужно почистить.'}},
tab(){const m=R([0,1,2]),n=mix(NAMES).slice(0,3),sh=mix([N(66,69),N(72,75),N(78,82)]),w=mix([N(20,28)/10,N(34,42)/10,N(48,60)/10]),v=mix([N(8,12)/10,N(16,20)/10,N(24,30)/10]),rows=n.map((a,i)=>[a,sh[i],w[i],v[i]]);
const q=[['Малыш спит','Нужен самый тихий пылесос. Шум измеряют в децибелах, dB.',1,-1,'самый тихий','Чем меньше децибел, тем тише.'],['Третий этаж без лифта','Пылесос понесут по лестнице. Нужен самый лёгкий.',2,-1,'самый лёгкий','Массу смотрят в килограммах, kg.'],['Очень большой дом','Нужен пылесос, который реже всех просит освободить бак.',3,1,'с самым большим баком','Объём бака смотрят в литрах, l.']][m];
const best=rows.reduce((a,b)=>(b[q[2]]-a[q[2]])*q[3]>0?b:a);return{sk:'tab',t:'tab',rows,ok:rows.indexOf(best),one:q,h:q[0],x:q[1]}},
tab2(){const A=R([70,72,74]),B=R([1.5,1.8,2]),W=R([3.5,4,4.5]),md=R([0,1]),n=mix(NAMES).slice(0,4);
/* верен один: остальные нарушают ровно одно условие, один из них лучший по числу, которое не спрашивали */
const good=[A-R([0,2]),r1(W-.4),r1(B+.2)],rows=md?[good,[A+4,r1(W-1.2),r1(B+.9)],[A-6,r1(W-.6),r1(B-.5)],[A+1,r1(W-.2),r1(B+.4)]]:[good,[A-6,r1(W+.7),r1(B+.6)],[A+3,r1(W-1.3),r1(B+.3)],[A-1,r1(W+.2),r1(B-.3)]];
const o=mix([0,1,2,3]);return{sk:'tab',t:'tab',rows:o.map((k,i)=>[n[i],...rows[k]]),ok:o.indexOf(0),two:md?[[1,A,-1],[3,B,1]]:[[1,A,-1],[2,W,-1]],h:'Два условия сразу',x:md?`Нужен пылесос <b>не громче ${A}&nbsp;dB</b> и с баком <b>не меньше ${z(B)}&nbsp;l</b>.`:`Нужен пылесос <b>не громче ${A}&nbsp;dB</b> и <b>не тяжелее ${z(W)}&nbsp;kg</b>.`}},
btu(){const S=[[9000,25],[12000,35],[18000,50],[24000,70]],D=[[4,5],[4,6],[5,6],[4,8],[5,8],[6,7],[6,8],[6,10],[8,8]],[a,b]=R(D),s=a*b;return{sk:'tab',t:'btu',S,s,ok:S.findIndex(o=>o[1]>=s),h:'Кондиционер по комнате',x:`Комната <b>${a}&nbsp;m на ${b}&nbsp;m</b>. Число на кондиционере показывает, сколько холода он даёт. Выбери самый маленький, которого хватит.`}},
voz(){const k=D('voz',['uvl','osu','con','teplo']),[t,h]={uvl:[N(21,24),N(20,28)],osu:[N(21,24),N(74,84)],con:[N(29,33),N(38,42)],teplo:[N(12,15),N(70,80)]}[k];return{sk:'voz',t:'voz',k,a:[t,h],h:{uvl:'Цветы сохнут',osu:'Окна запотели',con:'Жара в комнате',teplo:'Холодно и сыро'}[k],x:'Один прибор вернёт обе стрелки в зелёное. Выбери его и включи.'}},
inv(){const c=N(1,3);return{sk:'inv',t:'inv',c:[c],go:R([27,28,29]),h:'Удержи 24 градуса',x:`Солнце греет комнату на <b>${pl(c,'градус','градуса','градусов')}</b> за 10 минут. Каждая ступень мотора охлаждает на 1 градус. Доведи до 24° и удержи три раза подряд.`}},
inv2(){const c=R([2,3]),e=c+R([-1,1]);return{sk:'inv',t:'inv',c:[c,e],go:R([28,29]),h:'Погода меняется',x:`Сейчас солнце греет на <b>${pl(c,'градус','градуса','градусов')}</b> за 10 минут, но это ненадолго. Доведи до 24° и удержи три раза подряд.`}},
bot:()=>botG(4,2,5,8,false,{sk:'bot',h:'Две кучки пыли',x:'Составь весь путь заранее, потом нажми «Пуск». Сквозь мебель робот не проедет.'}),
bot3:()=>botG(5,2,8,12,true,{sk:'bot',h:'Туда и обратно',x:'Собери всю пыль и вернись на базу. Батареи хватит ненадолго.'}),
wall(){const L=N(0,3),Q=N(0,3),bad=R([0,1]);return{t:'wall',L,Q,bad,h:'Невидимая стена',x:`Робот едет во все открытые двери. Но в комнате ${bad?'справа':'слева'} на полу собран замок из кубиков! Поставь виртуальную стену так, чтобы робот туда не попал.`}}};
const boss=(g,n,o)=>()=>({...g(),boss:n,...o});
/* ---------- уроки про дерево ---------- */
const KANT=[['four','Нужен брус','Медвежонку нужен четырёхкантный брус: у него плоские все четыре стороны.','У бруса плоские все четыре стороны.'],['two','Две плоские стороны','Для стены нужен двухкантный брус: две плоские стороны напротив друг друга, а две остаются круглыми.','Две плоские стороны стоят напротив друг друга, остальные круглые.'],['half','Нужна пластина','Для ступеньки нужна пластина. Так называют половину бревна.','Пластина это ровно половина бревна: один распил через середину.'],['quar','Нужна четвертина','Для угла крыши нужна четвертина. Так называют четверть бревна.','Чтобы вышли четыре равные части, пилят через середину дважды.'],['slab','Нужен горбыль','Для забора нужен горбыль: крайний кусок бревна, с одной стороны плоский, а с другой круглый.','Горбыль это один крайний кусок. Хватит одного распила сбоку.']];
const kantG=a=>{const [g,h,x,w]=D('kant',a);return{sk:'rasp',t:'kant',g,h,x:x+' Нажимай на пунктир, где пилить.',w}};
const MAT={
fan:{n:'Фанера',q:'тонкие слои склеены накрест',d:'тонкие листы, склеенные накрест',u:'Для дна лодочки нужен прочный лист',i:Array.from({length:5},(_,i)=>`<path d="M4 ${8+i*8}h72v8h-72z" fill="${i%2?'#b9793f':'#f0bd76'}"/>`+(i%2?Array.from({length:12},(_,j)=>`<circle cx="${8+j*6}" cy="${12+i*8}" r="1.500" fill="#7a4a26"/>`).join(''):`<path d="M6 ${12+i*8}h68" stroke="#d39a55" stroke-width="1.500"/>`)).join('')},
dsp:{n:'ДСП',q:'склеенная древесная стружка',d:'плита из склеенной стружки, древесно-стружечная',u:'Для полки шкафа нужна плита',i:'<path d="M4 10h72v36h-72z" fill="#d9ab6e"/>'+Array.from({length:44},(_,i)=>`<path transform="translate(${8+i*29%64} ${14+i*17%28}) rotate(${i*47%180})" d="M-4-1.500h8v3h-8z" fill="${['#f3d29b','#a86f3a','#c98f52'][i%3]}"/>`).join('')},
dvp:{n:'ДВП',q:'мелкие волокна, крепко спрессованные вместе',d:'тонкий лист из прессованных волокон, древесно-волокнистый',u:'Для задней стенки шкафа нужен лист',i:'<path d="M4 38l18-26h54l-14 26z" fill="#a8713f"/><path d="M4 38h58v6h-58z" fill="#7a4a26"/><path d="M62 38l14-26v6l-14 26z" fill="#5f381c"/>'+Array.from({length:26},(_,i)=>`<circle cx="${20+i*13%44}" cy="${16+i*7%19}" r=".9" fill="${i%2?'#8a5528':'#c08a52'}"/>`).join('')},
sto:{n:'Столярная плита',q:'внутри деревянные рейки, а сверху и снизу тонкие листы',d:'рейки внутри, тонкие листы снаружи',u:'Для двери нужна лёгкая прочная плита',i:'<path d="M4 8h72v6h-72zM4 42h72v6h-72z" fill="#f3cf93"/>'+[0,1,2,3].map(i=>`<path d="M${4+i*18} 14h18v28h-18z" fill="${i%2?'#d39a55':'#e6b06a'}" stroke="#8a5628" stroke-width="1.500"/><path d="M${7+i*18} ${i%2?20:36}q7-9 13 0M${7+i*18} ${i%2?29:28}q7-9 13 0" fill="none" stroke="#a86f3a" stroke-width="1.500"/>`).join('')},
shp:{n:'Шпон',q:'один тонкий деревянный лист, его можно свернуть в трубку',d:'один тонкий лист дерева',u:'Чтобы украсить дверцу, нужен материал',i:'<path d="M8 40q4-30 30-28q24 2 34 20l-6 12q-14-20-30-20q-12 0-14 18z" fill="#f0bd76"/><path d="M22 42a8 8 0 1 1 1-12" fill="none" stroke="#c98350" stroke-width="3"/><path d="M26 18q20-6 40 20M20 26q18-12 42 14" fill="none" stroke="#c98350" stroke-width="1.500"/>'},
mas:{n:'Цельная доска',q:'цельный кусок дерева, видны годичные кольца',d:'цельный кусок дерева с годичными кольцами',u:'Для лавки нужен материал',i:'<path d="M4 12h72v32h-72z" fill="#eebd7c"/><g fill="none" stroke="#b9793f" stroke-width="2"><path d="M30 44a12 12 0 0 1 24 0M22 44a20 20 0 0 1 40 0M14 44a28 28 0 0 1 56 0M5 41a37 34 0 0 1 14-28M76 34a37 34 0 0 0-10-21"/></g>'}};
/* раскрой: набор даёт единственный наименьший остаток */
const layG=hard=>{for(;;){const L=R(hard?[240,280,300]:[200,240,250]),n=hard?5:4,p=[];while(p.length<n){const v=N(hard?5:4,hard?16:15)*10;if(!p.includes(v))p.push(v)}
const all=[];for(let m=1;m<1<<n;m++){const s=p.reduce((a,v,i)=>a+(m>>i&1?v:0),0);if(s<=L)all.push([L-s,m])}all.sort((a,b)=>a[0]-b[0]);const c=[...all[0][1].toString(2)].filter(x=>x=='1').length;let g=0;[...p].sort((a,b)=>b-a).forEach(v=>{if(g+v<=L)g+=v});
if(all[0][0]<=10&&all[1][0]>=all[0][0]+10&&c==(hard?3:2)&&(!hard||L-g>all[0][0]))return{sk:'otho',t:'lay',L,p,best:all[0][0],m:all[0][1]}}};
const WPLAN=[
{h:'От дерева до доски',x:'Восстанови работу лесопилки: нажимай на шаги от первого к последнему.',s:[['Спилить взрослое дерево',''],['Отпилить ветки','Дерево ещё стоит в лесу, сначала его спиливают.'],['Измерить толщину ствола','Ветки мешают подойти к стволу с меркой.'],['Снять кору','Сначала измерь ствол и реши, пойдёт ли он в работу.'],['Распилить на доски','В коре бывает песок, от него пила тупится. Сначала сними кору.'],['Сложить доски сушиться','Сушить пока нечего: досок ещё нет.']]},
{h:'Как рождается фанера',x:'Нужен лист фанеры. Нажимай на шаги от первого к последнему.',s:[['Распарить бревно в горячей воде',''],['Срезать с бревна тонкие листы','Жёсткое бревно крошится под ножом, сначала его распаривают.'],['Высушить листы','Листов ещё нет, их срезают с бревна.'],['Намазать листы клеем','На мокром дереве клей держится плохо.'],['Сложить листы накрест','Сначала клей: между сложенными листами его уже не намазать.'],['Сжать всё прессом','Сжимать пока нечего: листы не сложены.']]}];
const WOOD=[['тополь',3],['сосна',4],['берёза',6],['дуб',7],['груша',9],['акация',10]];
const PROP=[
['Ручка сковороды','Плохо проводит тепло','Металл нагреется, а деревянная ручка останется тёплой, не горячей.','<circle cx="28" cy="28" r="19" fill="#23333a"/><circle cx="28" cy="28" r="13" fill="#3b525c"/><path d="M46 24h30v8h-30z" fill="#c98350"/>'],
['Скрипка','Хорошо проводит звук','Дерево передаёт дрожание струны, и скрипка поёт.','<path d="M22 44q-16-4-12-15q-4-3 0-9q6-8 15-2q8-6 15 2q4 5 0 9q3 12-10 15q-4 2-8 0z" fill="#c9602a" transform="rotate(40 26 30)"/><path d="M34 26l32-22" stroke="#5d3017" stroke-width="5" stroke-linecap="round"/><path d="M20 38l46-34" stroke="#ffe9c4" stroke-width="1.500"/>'],
['Удочка','Гнётся и распрямляется','Такая палка упругая: рыба сорвалась, и удочка снова ровная.','<path d="M8 48q26-40 60-38" fill="none" stroke="#c98350" stroke-width="5" stroke-linecap="round"/><path d="M68 10v24" stroke="#54646b" stroke-width="1.500"/><path d="M60 40q8-8 16 0q-8 8-16 0z" fill="#2f9fc4"/>'],
['Разделочная доска','Твёрдая, трудно поцарапать','На твёрдом дереве нож оставляет меньше следов.','<rect x="10" y="10" width="46" height="34" rx="6" fill="#eebd7c"/><circle cx="18" cy="18" r="3" fill="#8a5628"/><path d="M36 40l34-30 4 8-30 26z" fill="#c9d7dc"/><path d="M68 8l8 10" stroke="#23333a" stroke-width="7" stroke-linecap="round"/>'],
['Шкатулка','Красивый рисунок волокон','Рисунок из колец и волокон называют текстурой.','<path d="M10 22h58v24h-58z" fill="#c98350"/><path d="M10 22q4-14 16-14h28q12 0 14 14z" fill="#e0a86a"/><path d="M14 40q20-14 26 0M40 40q12-14 24-4M20 16q18-8 38 0" fill="none" stroke="#8a5628" stroke-width="2"/><path d="M35 20h9v8h-9z" fill="#ffc438"/>'],
['Мешочек стружки в шкаф','Приятно пахнет','Запах дают смолы и эфирные масла в дереве.','<path d="M24 18q-16 14-10 28h50q6-14-10-28z" fill="#9fe0c0"/><path d="M22 18h34" stroke="#2f9150" stroke-width="6" stroke-linecap="round"/><path d="M26 16q4-10 12-4q8-8 14 4" fill="none" stroke="#c98350" stroke-width="4"/>'],
['Плетёная корзина','Гнётся и остаётся согнутой','Прутья принимают новую форму и не ломаются.','<path d="M12 24h56l-8 24h-40z" fill="#c98350"/><path d="M14 30h52M16 38h48" stroke="#8a5628" stroke-width="3" stroke-dasharray="7 4"/><path d="M16 24q24-34 48 0" fill="none" stroke="#a5623a" stroke-width="4"/>']];
Object.assign(G,{
logs(){return{sk:'brev',t:'logs',o:mix([N(8,12),R([13,14]),R([24,25]),N(28,38),N(17,21)]),h:'Разложи брёвна',x:'Измерь бревно и отправь к своим: тонкие, средние или толстые.'}},
kant:()=>kantG(KANT.slice(1)),
mat(){const k=D('mat',Object.keys(MAT)),o=mix([k,...mix(Object.keys(MAT).filter(q=>q!=k)).slice(0,3)]);return{sk:'plit',t:'mat',k,o,h:'Посмотри через лупу',x:`${MAT[k].u}: ${MAT[k].q}. Найди нужный образец.`}},
glue(n=5){let d;do d=Array.from({length:n},()=>N(0,1));while(d.every((v,i)=>!i||v!=d[i-1]));return{sk:'plit',t:'glue',d,h:n==3?'Склей фанеру':'Пять слоёв',x:n==3?'В соседних слоях волокна должны смотреть в разные стороны. Нажимай на слой, чтобы повернуть его.':'Поверни слои так, чтобы лист не треснул, когда его нагнут.'}},
etap(){const p=D('wplan',WPLAN),s=p.s.slice(0,R([5,6]));return{sk:'etap',t:'chain',h:p.h,x:p.x,s,o:mix(s.map((_,i)=>i))}},
lay(){return{...layG(false),h:'Беречь дерево',x:'Выбери, какие детали выпилить из одной доски, чтобы остаток был как можно меньше.'}},
layH(){return{...layG(true),h:'Последняя доска',x:'Короед доел запасы, осталась одна доска. Подбери детали так, чтобы остаток был самым маленьким.'}},
nail(){const w=mix(WOOD.filter((_,i)=>i%2==N(0,1)||true)),o=[];for(const v of w)if(o.every(q=>Math.abs(q[1]-v[1])>1)&&o.length<3)o.push(v);const q=R([1,-1]);return o.length<3?G.nail():{sk:'tver',t:'nail',o:mix(o),q,h:q>0?'Найди самое твёрдое':'Найди самое мягкое',x:'Бей по гвоздям с одинаковой силой. '+(q>0?'В твёрдое дерево гвоздь входит понемногу.':'В мягкое дерево гвоздь входит быстрее.')}},
bend(){const q=R(['up','pl']);return{sk:'tver',t:'bend',o:mix(['up','pl','hr']),q,h:q=='up'?'Палка для удочки':'Прут для корзины',x:q=='up'?'Нужна упругая палка: согнулась и снова стала прямой.':'Нужен прут, который согнётся, не сломается и останется согнутым.'}},
pair:()=>({sk:'svo',t:'pair',p:mix(PROP).slice(0,3),r:mix([0,1,2]),h:'Что для чего',x:'Нажми на вещь, потом на свойство дерева, которое ей нужно.'}),
pairH:()=>({sk:'svo',t:'pair',p:mix(PROP).slice(0,4),r:mix([0,1,2,3]),h:'Трухля всё перепутал',x:'Верни каждой вещи её свойство: нажми на вещь, потом на свойство.'}),
wet(){for(;;){const m=R([200,300,400,500]),p=R([10,20,25,30,40,50]),w=m*p/100,b=Math.round(w/(m+w)*100),c=Math.round(m/(m+w)*100),o=[p,b,c,R([5,15,35,60])];if(new Set(o).size<4)continue;return{sk:'vlag',t:'wet',m,p,w,o:mix(o),h:'Сколько воды в дереве?',x:'Суши брусок, пока масса не перестанет меняться. Влажность считают от массы <b>сухого</b> бруска.'}}},
shr(){const [n,w,p]=D('shr',[[95,100,5],[190,200,5],[180,200,10],[90,100,10],[270,300,10],[285,300,5],[141,150,6],[188,200,6]]);return{sk:'sush',t:'shr',n,w,p,h:'Доска усохнет',x:`В раму нужна сухая дощечка шириной ровно ${n}&nbsp;mm. Поперёк волокон эта древесина усыхает на <b>${p}&nbsp;%</b>. Какой ширины отпилить сырую?`}},
dens(hard){for(;;){const d=mix([.4,.5,.6,.7,.8]).slice(0,3),V=[0,1,2].map(()=>R([100,200,300,400,500])),o=d.map((q,i)=>[V[i],Math.round(V[i]*q)]),k=d.indexOf(Math.max(...d));if(new Set(V).size<(hard?3:2)||o.every(q=>q[1]<=o[k][1]))continue;if(hard&&!d.some((q,i)=>i!=k&&d[k]-q<.11))continue;return{sk:'plot',t:'dens',o,d,k,h:hard?'Трухля хитрит':'Какой брусок плотнее?',x:hard?'Он уверяет, что самый тяжёлый брусок и есть самый плотный. Раздели граммы на кубические сантиметры и найди плотный.':'Плотность показывает, сколько граммов в одном кубическом сантиметре. Самый плотный брусок глубже всех сядет в воду.'}}}});
const noSk=(g,o)=>()=>{const t={...g(),...o};delete t.sk;return t};
const know=(h,p,c,b)=>()=>({t:'know',kh:h,kp:p,c,b});
const say=(who,h,x,btn)=>()=>({t:'say',who,h,x,btn});
const LS=[[
say('bird','Скворец остался без дома','Домик строил Тяп-Ляп, всё на глазок. Домик кривой, а вход такой узкий, что скворец не пролез. Построим новый?','В мастерскую'),
()=>({t:'cal',m:'out',v:N(145,240)/10,h:'Какой толщины дощечка?',x:'Это штангенциркуль. Двигай красную ручку, пока губки не прижмутся к дощечке с двух сторон.'}),
()=>({t:'cal',m:'in',v:N(180,300)/10,h:'А какой ширины отверстие?',x:'Снаружи меряют длинными губками, а внутри короткими. Раздвинь их до краёв отверстия.'}),
()=>({t:'use',h:'Три дела, три инструмента',x:'Нажми на инструмент, и он сразу начнёт работать.'}),
()=>({t:'rule'}),
G.job,G.fit,G.ang,G.code,G.plan,G.jobH,
say('tyap','Пришёл Тяп-Ляп!','«Зачем мерить? И так сойдёт!» Он хочет достроить домик на глазок. Останови его тремя точными делами.','Остановить'),
boss(G.fit4,3),boss(G.err,2),boss(G.planH,1),()=>({t:'end'})],[
say('coon','Енот вернулся с каникул','Дома пыль по колено, душно, а умные приборы забыли, что им делать. Поможешь их настроить?','Войти в дом'),
()=>botG(2,1,3,5,false,{t:'bot',h:'Разбуди робота',x:'Нажимай стрелки: из них сложится путь к пыли. Потом нажми «Пуск».'}),
G.wall,G.fix,
()=>({t:'sense'}),
G.tab,G.voz,G.inv,G.bot,G.btu,G.tab2,
say('buka','Пыльная Бука!','Она выросла под диваном из пыли, которую никто не замечал. Три верных дела, и от неё останется маленький пушок.','Включить приборы'),
boss(G.bot3,3),boss(G.fix,2,{h:'Бука испортила робота'}),boss(G.inv2,1),()=>({t:'end'})],[
say('bear','Медвежонок строит дом','Брёвен целая гора, а досок ни одной. На опушке стоит старая лесопилка, только никто не помнит, как на ней работать. Запустим?','На лесопилку'),
noSk(G.logs,{o:[10,30,18],h:'Три бревна',x:'Вилка измеряет толщину бревна в сантиметрах. Отправь каждое к своим.'}),
()=>{const t=kantG(KANT.slice(0,1));delete t.sk;return t},
noSk(()=>G.glue(3)),
know('Дерево не выбрасывают','Из толстого бревна пилят доски, а <b>остатки тоже идут в дело</b>.',[['Доски и брус','Их выпиливают из толстых брёвен.',()=>MAT.mas.i],['Фанера','Бревно режут на тонкие листы и клеят их накрест.',()=>MAT.fan.i],['Столярная плита','Рейки складывают рядом и закрывают тонкими листами.',()=>MAT.sto.i],['ДСП','Стружку смешивают с клеем и прессуют.',()=>MAT.dsp.i],['ДВП','Дерево размалывают на волокна и прессуют в тонкий лист.',()=>MAT.dvp.i]],'Понятно, к станку'),
G.logs,G.kant,G.mat,G.etap,G.lay,()=>G.glue(5),
say('zhuk','Из-под коры вылез Короед!','«Хрум-хрум! Пилите как попало, мне больше достанется!» Сделай три точных дела, и ему ничего не останется.','Не дать съесть'),
boss(G.kant,3),boss(G.mat,2),boss(G.layH,1),()=>({t:'end'})],[
say('dyat','Дятел проверяет дерево','В дупле у дятла мастерская. Он стучит по каждому бруску и слушает. Сегодня заказов много, нужен помощник с крепкими руками.','Помочь дятлу'),
noSk(G.nail),noSk(G.bend),
()=>({t:'shr',n:180,w:200,p:10,h:'Почему доска стала уже?',x:'Сырое дерево сохнет и сжимается поперёк волокон, эта доска на <b>10&nbsp;%</b>. Нужна сухая шириной 180&nbsp;mm. Подбери сырую и высуши.'}),
know('У каждого дерева свой характер','Сначала <b>испытай</b> дерево, потом решай, что из него делать.',[['Твёрдость','Смотрят, трудно ли вбить гвоздь.',()=>'<path d="M8 28h64v20h-64z" fill="#eebd7c"/><path d="M38 10h5v24h-5zM33 7h15v5h-15z" fill="#54646b"/>'],['Упругость','Гнут и смотрят, распрямится ли.',()=>PROP[2][3]],['Влажность','Сравнивают массу до сушки и после.',()=>TOOL.vla.i],['Плотность','Делят массу на объём.',()=>'<path d="M14 14h30v30h-30z" fill="#eebd7c"/><path d="M14 14l10-8h30l-10 8z" fill="#f7d6a3"/><path d="M44 14l10-8v30l-10 8z" fill="#c98350"/>'],['Запах и рисунок','Их видно и слышно без всяких испытаний: достаточно посмотреть и понюхать.',()=>PROP[4][3]]],'Понятно, к заказам'),
G.nail,G.pair,G.wet,G.shr,()=>G.dens(),G.bend,
say('truh','Трухля хвалит гнильё','«Берите меня! Я и твёрдый, и сухой, и плотный!» Старый пень привирает. Покажи ему три честных испытания.','Испытать'),
boss(G.wet,3),boss(G.pairH,2),boss(()=>G.dens(true),1),()=>({t:'end'})]];
const WH=['bird','coon','bear','dyat'],BS=['tyap','buka','zhuk','truh'];
const POOL={izm:[G.fit,G.fit4],ins:[G.job,G.jobH],ugl:[G.lvl,G.roof],kod:[G.code,G.err],por:[G.plan,G.planH],bot:[G.bot,G.bot3],fix:[G.fix],tab:[G.tab,G.btu,G.tab2],voz:[G.voz],inv:[G.inv,G.inv2],brev:[G.logs],rasp:[G.kant],plit:[G.mat,()=>G.glue(5)],etap:[G.etap],otho:[G.lay,G.layH],tver:[G.nail,G.bend],svo:[G.pair,G.pairH],vlag:[G.wet],sush:[G.shr],plot:[()=>G.dens(),()=>G.dens(true)]};
const L=[
{d:'Инструменты, замеры и печать по коду',hp:n=>'Тяп-Ляп упрямится: '+pl(n,'точное дело','точных дела','точных дел'),end:['Домик готов!','Скворец уже внутри, а Тяп-Ляп попросил показать, как работает штангенциркуль.']},
{d:'Робот-пылесос, воздух и кондиционер',hp:n=>'Бука ещё держится: '+pl(n,'дело','дела','дел'),end:['В доме чисто и свежо!','Бука стала пушком и поселилась у енота на полке.']},
{d:'Как бревно становится доской и фанерой',hp:n=>'Короед ещё грызёт: '+pl(n,'точное дело','точных дела','точных дел'),end:['Лесопилка работает!','Медвежонок увёз доски, а на опушке посадил новые ёлочки. Короед ушёл жить в старый сухой сук.']},
{d:'Твёрдость, влажность и другие тайны дерева',hp:n=>'Трухля спорит: '+pl(n,'испытание','испытания','испытаний'),end:['Все заказы готовы!','Трухля перестал хвастаться, и на нём вырос зелёный росток.']}];

/* ---------- состояние ---------- */
let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LS[0],S=A.L[0],T,train=null,ti=0,first=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON, idx=()=>train?ti:S.i;
const open=c=>{train=null;turnNo++;A.c=c;save();if(c<0)return home();th=c;S=A.L[c];LESSON=LS[c];$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;show()};
function home(){th=0;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';const l0=A.L[0];scene({who:'bird',happy:true,p:l0.d?6:stage(0,l0.i)});$('panel').scrollTop=0;
$('in').innerHTML='<h2>Техника и дерево</h2>'+L.map((l,i)=>{const p=A.L[i],n=LS[i].length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${INFO.les[i]}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+`<button class="stop" disabled><i>${L.length+1}</i><div><b>Точная разметка</b><span>Чем измеряют и размечают детали. Скоро</span></div></button>`;
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520);open(+e.dataset.l)})}
/* как далеко продвинулась стройка или уборка */
const stage=(l,i)=>l?Math.round(i/15*6):[0,1,1,1,2,3,3,3,4,4,5,5,5,5,5,6][i];
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){turnNo++;T=list()[idx()]();first=true;const i=idx();$('dots').innerHTML=list().map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('');
$('scene').className=/^(say|end)$/.test(T.t)?'':'sm';scene({who:T.who||(T.boss||T.t=='end'?BS:WH)[th],happy:T.t=='end',p:train?6:stage(th,i)});$('panel').scrollTop=0;
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>`:'')+(T.boss?`<p class="known">${L[th].hp(T.boss)}</p>`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
function fb(ok,head,txt,after){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?Zvuk.yes():Zvuk.no();if(ok)$('fb').append(btn('Дальше',after||next));$('fb').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})}
const clr=()=>{$('fb').innerHTML=''};
const SHOUT=[['И так сойдёт!','Ух ты, ровно!'],['Пых-пых!','Апчхи!'],['Хрум-хрум!','Ой, невкусно!'],['Верь мне!','Ладно, честно…']];
const shout=k=>{if(!T.boss)return;$('scene').querySelector('.rep')?.remove();const d=document.createElement('div');d.className='fx rep';d.innerHTML=`<b>${SHOUT[th][k]}</b>`;$('scene').append(d);setTimeout(()=>d.remove(),2200)};
const win=txt=>{mark(true);shout(1);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt)};
const lose=(h,txt)=>{mark(false);shout(0);fb(false,h,txt)};
const each=(q,fn)=>$('w').querySelectorAll(q).forEach(fn);
/* выбор одной плитки или строки */
const pickOne=(q,on)=>{let s=null;each(q,e=>e.onclick=()=>{each(q,b=>{b.classList.remove('sel');b.setAttribute('aria-pressed','false')});e.classList.add('sel');e.setAttribute('aria-pressed','true');s=+e.dataset.o;beep(440);clr();on?.(s)});return()=>s};
const lock=()=>each('button,input',b=>b.disabled=true);
/* нажатие и с клавиатуры для частей рисунка */
const tapSvg=(e,fn)=>{e.onclick=fn;e.onkeydown=k=>{if(k.key=='Enter'||k.key==' '){k.preventDefault();fn()}}};

/* штангенциркуль: g раствор в мм, body рисунок детали */
const PX=6,X0=54;
const caliper=(m,g,body,touch,big)=>{const x=X0+g*PX,col='url(#t-tm)',e=x+16+84>338?x-90:x+16;
const scr=`<rect x="${e}" y="${m=='in'?93:33}" width="84" height="40" rx="7" fill="#23333a"/><rect x="${e+6}" y="${m=='in'?99:39}" width="72" height="28" rx="4" fill="#9ff0c8"/><text x="${e+42}" y="${m=='in'?120:60}" text-anchor="middle" font-size="20" font-weight="800">${z(g)}</text>`;
const y=m=='in'?100:40,bar=`<defs><linearGradient id="t-st" x2="0" y2="1"><stop offset="0" stop-color="#eef4f6"/><stop offset="0.45" stop-color="#c3d0d4"/><stop offset="1" stop-color="#93a5ab"/></linearGradient><linearGradient id="t-tm" x2="1" y2="0"><stop offset="0" stop-color="#7d9098"/><stop offset="0.5" stop-color="#54646b"/><stop offset="1" stop-color="#3a484e"/></linearGradient><linearGradient id="t-kr" x2="1" y2="0"><stop offset="0" stop-color="#f04a76"/><stop offset="0.5" stop-color="#d92b57"/><stop offset="1" stop-color="#a81d42"/></linearGradient><linearGradient id="t-de" x2="0" y2="1"><stop offset="0" stop-color="#ffdca0"/><stop offset="0.12" stop-color="#f3bf78"/><stop offset="1" stop-color="#d99a55"/></linearGradient></defs><path d="M20 ${y}h316v24h-316z" fill="url(#t-st)"/><path d="${Array.from({length:30},(_,i)=>`M${X0+i*9} ${y+24}v-${i%5?6:12}`).join('')}" stroke="#54646b" stroke-width="1.5"/>`;
return m=='in'?`${body}${bar}<path d="M${X0} 124h-22v-24l10-66q6-8 12-2z" fill="${col}"/><path d="M${x} 132h20v-32l-8-66q-6-8-12-2z" fill="url(#t-kr)"/>${scr}${touch?`<path d="M${X0-14} 44l-8 0M${x+14} 44h8" stroke="#ffc438" stroke-width="5" stroke-linecap="round"/>`:''}`
:`${body}<path d="M20 66h316v5h-316z" fill="#0d4d55" opacity=".14"/>${bar}<path d="M${X0} 40v110l-12-18q-10-8-10-24v-68z" fill="${col}"/><path d="M${x} 32v118l12-18q8-8 8-24v-76z" fill="url(#t-kr)"/>${scr}${touch?`<g class="tik" stroke="#ffc438" stroke-width="4" stroke-linecap="round"><path d="M${X0-20} 88l-12-7M${X0-20} 104h-14M${X0-20} 120l-12 7M${x+20} 88l12-7M${x+20} 104h14M${x+20} 120l12 7"/></g>`:''}`};

/* торец бревна и цвет доски для рисунков в заданиях */
const end_=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#7a4a2c"/><circle cx="${x}" cy="${y}" r="${r*.88}" fill="#f0c084"/><g fill="none" stroke="#c98350" stroke-width="${Math.max(1.2,r*.03)}"><circle cx="${x}" cy="${y}" r="${r*.7}"/><circle cx="${x-r*.02}" cy="${y}" r="${r*.52}"/><circle cx="${x-r*.04}" cy="${y}" r="${r*.34}"/><circle cx="${x-r*.05}" cy="${y}" r="${r*.16}"/></g>`;
const WD='<defs><linearGradient id="t-w3" x2="0" y2="1"><stop offset="0" stop-color="#ffdca0"/><stop offset="0.15" stop-color="#f3bf78"/><stop offset="1" stop-color="#d99a55"/></linearGradient></defs>';
const UI={
say(){$('w').append(btn(T.btn,next))},

cal(){const inn=T.m=='in',v=T.v,lo=inn?5:0,hi=inn?v:v+11;let g=inn?6:hi,done=false;
const body=()=>inn?`<path d="M-4 22h${X0+4}v56h-${X0+4}zM${X0+v*PX} 22h${344-X0-v*PX}v56h-${344-X0-v*PX}z" fill="#f0bd76"/><path d="M-4 66h${X0+4}v12h-${X0+4}zM${X0+v*PX} 66h${344-X0-v*PX}v12h-${344-X0-v*PX}z" fill="#c98350"/>`:`<path d="M${X0} 78h${v*PX}v82h-${v*PX}z" fill="url(#t-de)"/><path d="M${X0+v*PX*.3} 78q8 40 0 82M${X0+v*PX*.66} 78q-8 40 0 82" fill="none" stroke="#c98350" stroke-width="3"/>`;
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 166" role="img" aria-label="Штангенциркуль"></svg><div class="sl"><button data-q="-1" aria-label="Сдвинуть">−</button><input type="range" min="${lo}" max="${inn?r1(v+6):hi}" step="0.1" value="${g}" aria-label="Подвижная губка"><button data-q="1" aria-label="Раздвинуть">+</button></div>`;
const r=$('w').querySelector('input'),touch=()=>g==v;
const set=n=>{if(done)return;const was=touch();g=r1(inn?Math.max(lo,Math.min(n,v)):Math.min(hi,Math.max(n,v)));r.value=g;if(touch()&&!was)Zvuk.knock();clr();draw()};
const draw=()=>{$('w').querySelector('svg').innerHTML=caliper(T.m,g,body(),touch())};draw();
r.oninput=()=>set(+r.value);each('[data-q]',b=>b.onclick=()=>{beep(300+g*8);set(g+ +b.dataset.q)});
const b=btn('Прочитать размер',()=>{if(!touch())return lose(inn?'До края не достали':'Осталась щель',inn?`Губки раздвинуты на ${mm(g)}, но отверстие шире. Двигай, пока они не упрутся в края.`:'Прибор измеряет дощечку вместе с воздухом. Сдвинь губки до упора.');
done=true;lock();b.remove();win(inn?`Ширина отверстия ${mm(v)}. Скворец пролезет, если оно не уже 45&nbsp;mm, поэтому вход расширим.`:`Толщина дощечки ${mm(v)}. Цифры после запятой это десятые доли миллиметра: на глаз их не увидеть.`)});$('w').append(b)},

use(){const J=[['pil','Лишний конец','Отпили доску прямо по линии.'],['shl','Край колется','Убери занозы с края.'],['dre','Нужен вход','Сделай круглое отверстие.']],sh=mix(J.map(j=>j[0]));let n=0;
const board=()=>{const w=n?190:270;return`<path d="M30 40h${w}v62h-${w}z" fill="#f0bd76"/><path d="M30 92h${w}v10h-${w}z" fill="#c98350"/><path d="M44 58q60-8 ${w-34} 2M44 76q70 8 ${w-34} 0" fill="none" stroke="#d39a55" stroke-width="3"/>`+(n?'':'<path d="M220 30v82" stroke="#d92b57" stroke-width="3" stroke-dasharray="7 5"/>')+(n==1?`<path d="M220 40l9 5-9 5 10 6-10 6 8 5-8 6 10 5-10 6 9 6-9 5z" fill="#c98350"/>`:'')+(n==2?'<circle cx="125" cy="70" r="20" fill="none" stroke="#54646b" stroke-width="3" stroke-dasharray="5 5"/>':'')+(n>2?'<circle cx="125" cy="70" r="20" fill="#3a2416"/>':'')};
const draw=()=>{const j=J[Math.min(n,2)];$('w').innerHTML=`<p class="known">${n>2?'Дощечка готова':`${n+1} из 3. ${j[2]}`}</p><svg class="pic" viewBox="0 0 340 126">${board()}<g id="tl"></g></svg><div class="tiles t3" style="margin-top:10px">${sh.map(k=>`<button data-k="${k}">${icon(k)}${TOOL[k].n}</button>`).join('')}</div>`;
each('[data-k]',e=>e.onclick=()=>{const k=e.dataset.k;if(n>2)return;if(k!=j[0])return fb(false,'Не для этого',`${TOOL[k].n} ${TOOL[k].d}. ${j[2]}`);clr();lock();buzz([150,210,170][n],.7);$('tl').innerHTML=`<g transform="translate(${[190,206,110][n]} ${[30,30,34][n]}) scale(1.1)"><g class="shake">${TOOL[k].i}</g></g>`;later(()=>{n++;Zvuk.knock();draw();if(n>2){lock();win('Пила отрезала, шлифмашина сгладила, дрель сделала отверстие. У каждой работы свой инструмент.')}},800)})};draw()},

rule(){const M=[['Узнать размер','Дальномер, штангенциркуль','dal','sht'],['Проверить угол и линию','Угломер, уровень','ugl','uro'],['Отрезать','Пила режет прямо, лобзик по кривой','pil','lob'],['Сделать ровным и гладким','Рубанок снимает слой, шлифмашина занозы','rub','shl'],['Создать новую деталь','Принтер печатает по модели','pri']];let m=0;
$('w').innerHTML='<h2>Секрет мастера</h2><p>Сначала измерь, потом выбирай инструмент <b>под работу</b>.</p><div id="ru"></div><p style="margin-top:10px">Настоящий электроинструмент включают только вместе со взрослым.</p>';
const d=()=>{const [a,b,...k]=M[m];$('ru').innerHTML=`<p class="known">${a}</p><div class="tiles" style="max-width:320px">${k.map(q=>`<div>${icon(q)}</div>`).join('')}</div><p>${b}.</p>`};d();
$('w').append(btn('Другая работа',()=>{m=(m+1)%5;beep(360+60*m);d()},'alt'),btn('Понятно, к заказам',next))},

job(){$('w').innerHTML=`<div class="tiles">${T.o.map((k,i)=>`<button data-o="${i}" aria-pressed="false">${icon(k)}${TOOL[k].n}</button>`).join('')}</div>`;const s=pickOne('[data-o]');
const b=btn('Взять и сделать',()=>{const i=s();if(i==null)return fb(false,'Руки пустые','Нажми на инструмент, который подойдёт.');const k=T.o[i],t=TOOL[k];buzz(k=='pri'?320:150,.5);
if(k!=T.k)return lose('Этим не получится',`${t.n} ${t.d}. А здесь нужно другое: ${T.need}.`);
lock();b.remove();$('w').querySelector('.sel svg').classList.add('shake');win(`${t.n} ${t.d}. Как раз то, что нужно.`)});$('w').append(b)},

fit(){const ab='АБВГ';let s=null;const q=T.o.length;$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 166" role="img" aria-label="Измерение жёрдочки"></svg><div class="tiles t${q}" style="margin-top:10px">${T.o.map((o,i)=>`<button data-o="${i}" aria-pressed="false" aria-label="Жёрдочка ${ab[i]}"><svg viewBox="0 0 60 52"><path d="M${30-o[0]*.9} 4h${o[0]*1.8}v44h-${o[0]*1.8}z" fill="#c98350"/></svg>${ab[i]}</button>`).join('')}</div>`;
const p=$('w').querySelector('svg.pic'),draw=()=>{const v=s==null?23:T.o[s][0];p.innerHTML=caliper('out',v,s==null?'':`<path d="M${X0} 76h${v*PX}v84h-${v*PX}z" fill="#c98350"/><path d="M${X0+v*PX*.4} 76v84" stroke="#a5623a" stroke-width="3"/>`)};draw();
const g=pickOne('[data-o]',i=>{s=i;draw();Zvuk.knock()});
const b=btn('Вставить в отверстие',()=>{const i=g();if(i==null)return fb(false,'Сначала измерь','Нажми на жёрдочку, и она окажется в штангенциркуле.');const [v,ok]=T.o[i],d=r1(Math.abs(T.hole-v));
if(!ok)return v>T.hole?lose('Не лезет',`${mm(v)} больше, чем отверстие ${mm(T.hole)}. Нужна тоньше отверстия.`):lose('Болтается',`Она тоньше отверстия на ${mm(d)}, а можно не больше чем на 0,3&nbsp;mm.`);
Zvuk.knock();lock();b.remove();win(`${z(T.hole)} − ${z(v)} = ${mm(d)}. Входит легко и не болтается.`)});$('w').append(b)},

ang(){let a=T.a;const lv=T.m=='lvl',lo=lv?-20:0,hi=lv?20:75;
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 150" role="img" aria-label="Угол"></svg><div class="sl"><button data-q="-1" aria-label="Меньше на градус">−</button><input type="range" min="${lo}" max="${hi}" step="1" value="${a}" aria-label="Угол"><button data-q="1" aria-label="Больше на градус">+</button></div>`;
const r=$('w').querySelector('input'),p=$('w').querySelector('svg');
const draw=()=>{const scr=`<rect x="248" y="8" width="84" height="38" rx="7" fill="#23333a"/><rect x="254" y="14" width="72" height="26" rx="4" fill="#9ff0c8"/><text x="290" y="34" text-anchor="middle" font-size="20" font-weight="800">${a}°</text>`;
p.innerHTML=lv?`<path d="M6 92h328" stroke="#d92b57" stroke-width="3"/><g transform="rotate(${a} 170 92)"><path d="M70 92h200v13h-200z" fill="#c98350"/><path d="M84 66h16v26h-16z" fill="#2f9fc4"/><path d="M102 58h13v34h-13z" fill="#ffc438"/><circle cx="222" cy="78" r="14" fill="#5fbf5a"/></g>${scr}`
:(()=>{const q=a*Math.PI/180,x=60+140*Math.cos(q),y=122-140*Math.sin(q);return`<path d="M60 122h200v28h-200z" fill="#f0bd76"/><path d="M60 122h270" stroke="#2f9fc4" stroke-width="5"/><path d="M60 122L${x} ${y}" stroke="#d92b57" stroke-width="13" stroke-linecap="round"/><path d="M110 122A50 50 0 0 0 ${60+50*Math.cos(q)} ${122-50*Math.sin(q)}" fill="none" stroke="#15323a" stroke-width="3"/><circle cx="60" cy="122" r="9" fill="#23333a"/>${scr}`})()};draw();
const set=n=>{n=Math.max(lo,Math.min(hi,n));if(n!=a)beep(300+Math.abs(n)*5);a=n;r.value=a;clr();draw()};
r.oninput=()=>set(+r.value);each('[data-q]',b=>b.onclick=()=>set(a+ +b.dataset.q));
const b=btn('Закрепить',()=>{Zvuk.knock();const d=a-T.tgt;if(d)return lv?lose('Ещё наклон',`Осталось ${pl(Math.abs(a),'градус','градуса','градусов')}: ${a>0?'правый':'левый'} край ниже. Нужно ровно 0°.`):lose(d>0?'Слишком круто':'Слишком полого',`Сейчас ${a}°, а по чертежу ${T.tgt}°. ${d>0?'Опусти':'Подними'} скат на ${pl(Math.abs(d),'градус','градуса','градусов')}.`);
lock();b.remove();win(lv?'Полка лежит ровно по лучу, и ничего не скатывается.':`Ровно ${a}°. Вторая половина крыши поднимется на столько же, и дождь стечёт с обеих сторон.`)});$('w').append(b)},

code(){const g=T.r.map(()=>[0,0,0,0,0]);$('w').innerHTML=`<div class="prn" style="grid-template-columns:auto"><div>${T.r.map((s,y)=>`<div class="rw"><span class="cod">${s}</span>${[...s].map((_,x)=>`<button class="cell" data-y="${y}" data-x="${x}" aria-label="Слой ${4-y}, место ${x+1}" aria-pressed="false"></button>`).join('')}</div>`).join('')}<div class="cap" style="text-align:right">нижний слой печатают первым</div></div></div>`;
each('[data-x]',e=>e.onclick=()=>{const {x,y}=e.dataset;g[y][x]^=1;e.classList.toggle('f',!!g[y][x]);e.setAttribute('aria-pressed',!!g[y][x]);beep(280+60*(3-y)+20*x);clr()});
const b=btn('Готово',()=>{if(!g.flat().some(Boolean))return fb(false,'Площадка пустая','Найди в нижней строке кода единицы и нажми на эти клетки.');for(let y=3;y>=0;y--){const s=g[y].join('');if(s!=T.r[y]){const inv=[...s].every((c,i)=>c!=T.r[y][i]);return lose(inv?'Всё наоборот':`Слой ${4-y} не совпал`,inv?'Пластик кладут там, где 1, а где 0, оставляют пусто.':`Код слоя, считая снизу: <b>${T.r[y]}</b>. Напечатано <b>${s}</b>. Сравни цифры слева направо.`)}}
lock();b.remove();buzz(320,.6,.03);win(`Напечаталась фигурка «${T.n}». Так принтер и работает: получает код и кладёт слой за слоем.`)});$('w').append(b)},

err(){const g=T.w.map(s=>[...s].map(Number));$('w').innerHTML=`<div class="prn"><div><div class="cap">Чертёж</div>${T.r.map(s=>`<div class="rw" style="height:42px">${[...s].map(c=>`<i class="${+c?'f':''}" style="height:42px"></i>`).join('')}</div>`).join('')}</div><div><div class="cap">Код</div>${g.map((s,y)=>`<div class="rw">${s.map((c,x)=>`<button class="dig" style="flex:1;min-width:0" data-y="${y}" data-x="${x}" aria-label="Строка ${y+1}, цифра ${x+1}: ${c}">${c}</button>`).join('')}</div>`).join('')}</div></div>`;
each('[data-x]',e=>e.onclick=()=>{const {x,y}=e.dataset;g[y][x]^=1;e.textContent=g[y][x];e.style.background=g[y][x]==T.w[y][x]?'':'#a81d42';beep(360+40*y);clr()});
const b=btn('Запустить печать',()=>{const bad=T.r.map((s,y)=>[...s].filter((c,x)=>+c!=g[y][x]).length),n=bad.reduce((a,c)=>a+c);
if(n){const y=bad.findIndex(Boolean),x=[...T.r[y]].findIndex((c,i)=>+c!=g[y][i]);if(g.every((s,i)=>s.join('')==T.w[i]))return lose('Код пока прежний','Сравнивай по строкам: закрашено значит 1, пусто значит 0.');return lose('Ещё не совпало',`Проверь строку ${y+1} сверху: на чертеже ${+T.r[y][x]?'есть пластик там, где в коде 0':'пусто там, где в коде 1'}.`)}
lock();b.remove();buzz(320,.6,.03);win(`Исправлена строка ${T.bad[0]+1}, цифра ${T.bad[1]+1}. Одна неверная цифра, и деталь вышла бы с браком.`)});$('w').append(b)},

chain(){let p=[];$('w').innerHTML=`<div class="list">${T.o.map(k=>`<button data-o="${k}"><i></i><span>${T.s[k][0]}</span></button>`).join('')}</div>`;
const draw=()=>each('[data-o]',e=>{const i=p.indexOf(+e.dataset.o);e.classList.toggle('on',i>=0);e.firstChild.textContent=i<0?'':i+1});
each('[data-o]',e=>e.onclick=()=>{const k=+e.dataset.o,i=p.indexOf(k);if(i<0)p.push(k);else p=p.slice(0,i);beep(330+40*p.length);clr();draw()});
const b=btn('Начать работу',()=>{const i=p.findIndex((k,i)=>k!=i);if(i>=0){const k=p[i];p=p.slice(0,i);draw();return lose('Рано',`«${T.s[k][0]}» пока не выйдет. ${T.s[k][1]} ${i?`Первые шаги верные: ${i}. `:''}Продолжи с места ${i+1}.`)}
if(p.length<T.s.length)return fb(false,'План не закончен',`Осталось расставить: ${T.s.length-p.length}. Нажимай на шаги по очереди.`);
lock();b.remove();Zvuk.knock();win('Каждый шаг готовит место следующему, поэтому ничего не пришлось переделывать.')});$('w').append(b)},

/* ---------- дом ---------- */
bot(){const C=46,W=T.W*C,H=T.H*C;let p=[],busy=false,done=false;const has=(a,x,y)=>a.findIndex(o=>o[0]==x&&o[1]==y);
const FUR=['<rect x="5" y="9" width="36" height="28" rx="7" fill="#d92b57"/><rect x="11" y="18" width="24" height="16" rx="4" fill="#ef5179"/>','<circle cx="23" cy="23" r="17" fill="#c98350"/><circle cx="23" cy="23" r="10" fill="#e0a065"/>','<path d="M14 26h18l-4 14h-10z" fill="#a5623a"/><path d="M23 28q-18-4-14-18q12 0 14 12q2-14 14-14q2 16-14 20z" fill="#2f9150"/>'];
$('w').innerHTML=`<div class="bot"><svg class="pic" viewBox="-2 -2 ${W+4} ${H+4}" role="img" aria-label="Комната сверху">${Array.from({length:T.W*T.H},(_,i)=>`<rect x="${i%T.W*C+1}" y="${(i/T.W|0)*C+1}" width="${C-2}" height="${C-2}" rx="6" fill="${(i%T.W+(i/T.W|0))%2?'#d7e9ea':'#fff'}"/>`).join('')}<g transform="translate(${T.s[0]*C} ${T.s[1]*C})"><rect x="6" y="2" width="34" height="9" rx="3" fill="#23333a"/><path d="M24 3l-5 5h7l-4 4" stroke="#ffc438" stroke-width="2" fill="none"/></g>${T.b.map((b,i)=>`<g transform="translate(${b[0]*C} ${b[1]*C})">${FUR[i%3]}</g>`).join('')}${T.d.map((b,i)=>`<g class="du" data-i="${i}" transform="translate(${b[0]*C} ${b[1]*C})"><path d="M9 30q-4-12 8-12q4-9 13-3q11 1 8 12q0 9-10 8h-12q-6 0-7-5z" fill="#8b8378"/><circle cx="19" cy="25" r="2" fill="#fff"/><circle cx="28" cy="25" r="2" fill="#fff"/></g>`).join('')}<g class="rob"><circle cx="23" cy="23" r="16" fill="#23333a"/><circle cx="23" cy="23" r="11" fill="#3b525c"/><circle cx="23" cy="23" r="4" fill="#5fbf5a"/></g></svg>
<div class="pad"><span></span><button data-d="U" aria-label="Вверх">↑</button><span></span><button data-d="L" aria-label="Влево">←</button><button data-d="D" aria-label="Вниз">↓</button><button data-d="R" aria-label="Вправо">→</button></div></div><div class="chips"></div>`;
const rob=$('w').querySelector('.rob'),at=(x,y)=>rob.style.transform=`translate(${x*C}px,${y*C}px)`;at(...T.s);
const draw=(now=-1,bad)=>{$('w').querySelector('.chips').innerHTML=p.map((c,i)=>`<i class="${i==now?bad?'bad':'now':''}">${DIR[c][2]}</i>`).join('')+`<span class="cap">${p.length?'':'Здесь появится путь. '}Ходов осталось: ${T.max-p.length}</span>`;each('[data-d]',b=>b.disabled=busy||done||p.length>=T.max);row.querySelectorAll('button').forEach(b=>b.disabled=busy||!p.length)};
const reset=()=>{busy=false;at(...T.s);each('.du',e=>e.style.opacity='');draw()};
const row=document.createElement('div');row.className='two';
const go=()=>{if(busy||!p.length)return;busy=true;clr();draw();let [x,y]=T.s,left=new Set(T.d.keys()),i=0;
const end=(h,t)=>{later(()=>{reset();lose(h,t)},500)};
const step=()=>{if(i==p.length){if(left.size)return end('Пыль ещё лежит',`Осталось кучек: ${left.size}. Допиши путь или сотри лишнее.`);if(T.ret&&(x!=T.s[0]||y!=T.s[1]))return end('Чисто, но батарея садится','Робот не доехал до базы. Добавь дорогу назад.');done=true;row.remove();draw();return win(`Программа из ${pl(p.length,'команды','команд','команд')} сработала. ${p.length==T.sol.length?'Короче пути нет!':`Есть путь и короче: ${pl(T.sol.length,'команда','команды','команд')}.`}`)}
const c=p[i],a=x+DIR[c][0],b=y+DIR[c][1];if(a<0||b<0||a>=T.W||b>=T.H||has(T.b,a,b)>=0){Zvuk.knock();draw(i,true);return end('Бум!',`Команда ${i+1}, ${DIR[c][2]}: робот упёрся в ${has(T.b,a,b)>=0?'мебель':'стену'}. Робот делает ровно то, что написано. Сотри до этого места.`)}
x=a;y=b;at(x,y);draw(i);buzz(130,.2,.03);const k=has(T.d,x,y);if(k>=0&&left.delete(k)){beep(700);$('w').querySelector(`.du[data-i="${k}"]`).style.opacity=0}i++;later(step,290)};step()};
row.append(btn('Стереть',()=>{p.pop();beep(280);clr();draw()},'alt'),btn('Пуск',go));$('w').append(row);
each('[data-d]',b=>b.onclick=()=>{if(busy||done||p.length>=T.max)return;p.push(b.dataset.d);beep(360+30*p.length);clr();draw()});draw()},

wall(){const C=46,H=4;/* перегородки после столбцов 1 и 4, двери в строках L и Q */
const P=[[2,T.L,1],[5,T.Q,1],[3,(T.L+2)%4,0],[4,(T.Q+1)%4,0]];let s=null,done=false,busy=false;
const draw=(cl=new Set())=>{$('w').innerHTML=`<svg class="pic" viewBox="-3 -3 328 190" role="group" aria-label="План комнат">${Array.from({length:28},(_,i)=>{const x=i%7,y=i/7|0;return`<rect x="${x*C+1}" y="${y*C+1}" width="${C-2}" height="${C-2}" rx="5" fill="${cl.has(i)?'#9fe0c0':(x+y)%2?'#d7e9ea':'#fff'}"/>`}).join('')}
${[[2,T.L],[5,T.Q]].map(([x,d])=>Array.from({length:H},(_,y)=>y==d?'':`<path d="M${x*C} ${y*C-2}v${C+4}" stroke="#7a4326" stroke-width="8"/>`).join('')).join('')}
<g transform="translate(${T.bad?5*C+22:22} 70)"><path d="M0 24h48v20h-48z" fill="#2f9fc4"/><path d="M2 4h13v20h-13zM33 4h13v20h-13z" fill="#d92b57"/><path d="M18 12h12v12h-12z" fill="#ffc438"/><path d="M8.500-8l8 12h-16zM39.500-8l8 12h-16z" fill="#5fbf5a"/><path d="M18 34q6-8 12 0v10h-12z" fill="#146380"/></g>
<g fill="#8b8378"><path transform="translate(${T.bad?18:5*C+18} 84)" d="M3 18q-4-12 8-12q4-9 13-3q11 1 8 12q0 9-10 8h-12q-6 0-7-5z"/></g>
<g transform="translate(${3*C} ${69})"><circle cx="23" cy="23" r="16" fill="#23333a"/><circle cx="23" cy="23" r="4" fill="#5fbf5a"/></g>
${P.map(([x,y],i)=>`<g class="gate" data-g="${i}" role="button" tabindex="0" aria-label="Место для стены ${i+1}"><rect x="${x*C-22}" y="${y*C}" width="44" height="${C}" fill="#fff" opacity="0"/><path d="M${x*C} ${y*C+4}v${C-8}" stroke="${s==i?'#d92b57':'#ffc438'}" stroke-width="${s==i?10:7}" stroke-linecap="round" ${s==i?'':'stroke-dasharray="1 11"'}/></g>`).join('')}</svg>`;
if(!done){each('.gate',e=>tapSvg(e,()=>{if(busy)return;s=+e.dataset.g;Zvuk.knock();clr();draw()}));const b=btn('Пустить робота',go);b.disabled=busy;$('w').append(b)}};
const go=()=>{if(s==null)return fb(false,'Стены пока нет','Нажми на жёлтую пунктирную линию, и стена встанет туда.');busy=true;clr();
const [gx,gy]=P[s],open=(x,y,a)=>{const m=Math.max(x,a);if(a==x)return true;if(m==gx&&y==gy)return false;return!(m==2&&y!=T.L||m==5&&y!=T.Q)};
const start=3+7*1,order=[],seen=new Set([start]),q=[start];while(q.length){const i=q.shift(),x=i%7,y=i/7|0;order.push(i);for(const [a,b] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]){const j=a+7*b;if(a<0||b<0||a>6||b>3||seen.has(j)||!open(x,y,a))continue;seen.add(j);q.push(j)}}
const cl=new Set();let i=0;const tick=()=>{order.slice(i,i+3).forEach(j=>cl.add(j));i+=3;draw(cl);buzz(130,.14,.025);if(i<order.length)return later(tick,130);
const inR=k=>order.some(j=>k?j%7>4:j%7<2);busy=false;
if(inR(T.bad)){s=null;later(()=>{draw();lose('Замок рассыпался!',inR(1-T.bad)?`Робот нашёл открытую дверь ${T.bad?'справа':'слева'}. Стена нужна прямо в этой двери.`:`Закрыта не та дверь: робот не убрал пыль, зато заехал к кубикам ${T.bad?'справа':'слева'}.`)},400)}
else{done=true;draw(cl);win('Робот увидел луч стены и повернул. Замок цел, а пыль в другой комнате убрана.')}};tick()};draw()},

fix(){let s=null;const pos={eyes:[160,34],side:[88,66],filt:[160,150],main:[160,92],whee:[222,112],cont:[160,190]};
const shape={side:'<g class="spin"><path d="M0-20v40M-17-10l34 20M-17 10l34-20" stroke="#ffc438" stroke-width="6" stroke-linecap="round"/></g><circle r="7" fill="#e0a21c"/>',main:'<rect x="-44" y="-13" width="88" height="26" rx="13" fill="#2f9150"/><path d="M-34-8l14 16M-16-8l14 16M2-8l14 16M20-8l14 16" stroke="#9fe0c0" stroke-width="5"/>',filt:'<rect x="-34" y="-15" width="68" height="30" rx="5" fill="#fff"/><path d="M-24-15v30M-14-15v30M-4-15v30M6-15v30M16-15v30M26-15v30" stroke="#8fa3aa" stroke-width="3"/>',whee:'<rect x="-11" y="-26" width="22" height="52" rx="8" fill="#101a1e"/><path d="M-11-14h22M-11-2h22M-11 10h22" stroke="#6d838b" stroke-width="4"/>',eyes:'<rect x="-30" y="-9" width="60" height="18" rx="9" fill="#101a1e"/><circle cx="-16" r="5" fill="#7ad4ee"/><circle cx="16" r="5" fill="#7ad4ee"/>',cont:'<rect x="-26" y="-7" width="18" height="14" rx="3" fill="#e0a21c"/><rect x="8" y="-7" width="18" height="14" rx="3" fill="#e0a21c"/>'};
$('w').innerHTML=`<svg class="pic" viewBox="0 0 320 220" role="group" aria-label="Робот-пылесос, вид снизу"><circle cx="160" cy="110" r="104" fill="#23333a"/><circle cx="160" cy="110" r="95" fill="#3b525c"/><g transform="translate(98 112)">${shape.whee}</g>${Object.keys(pos).map(k=>`<g class="part" data-p="${k}" role="button" tabindex="0" aria-label="${PART[k].n}" transform="translate(${pos[k]})"><rect class="hl" x="${{side:-26,main:-49,filt:-39,whee:-22,eyes:-40,cont:-34}[k]}" y="${{side:-26,main:-19,filt:-21,whee:-30,eyes:-16,cont:-15}[k]}" width="${{side:52,main:98,filt:78,whee:44,eyes:80,cont:68}[k]}" height="${{side:52,main:38,filt:42,whee:60,eyes:32,cont:30}[k]}" rx="10" fill="#fff" fill-opacity="0"/>${shape[k]}</g>`).join('')}</svg><p id="nm" class="known" style="margin-top:8px">Нажимай на части, чтобы узнать их</p>`;
each('.part',e=>tapSvg(e,()=>{if(b.disabled)return;s=e.dataset.p;each('.hl',r=>{r.setAttribute('stroke','none')});const r=e.querySelector('.hl');r.setAttribute('stroke','#ffc438');r.setAttribute('stroke-width','4');$('nm').textContent=`${PART[s].n}: ${PART[s].d}`;beep(440);clr()}));
const b=btn('Почистить',()=>{if(!s)return fb(false,'Что чистим?','Нажми на часть робота.');if(s!=T.k){const q=PART[s];return lose('Дело не в этом',`${q.n}: ${q.d}. Перечитай жалобу: что именно робот перестал делать?`)}b.disabled=true;b.remove();buzz(150,.5);win(PART[s].w)});$('w').append(b)},

sense(){const M=[['Робот-пылесос',['видит край лестницы','ехать дальше нельзя, назад','крутит колёса назад']],['Кондиционер',['в комнате 27°, а просили 24°','жарко, охлаждать сильнее','разгоняет мотор']],['Увлажнитель',['влажность 30 процентов','сухо, нужен пар','пускает пар']],['Робот-мойщик окон',['стекло кончилось','развернуться','едет в другую сторону']]];let m=0;
$('w').innerHTML='<h2>Как думает умный прибор</h2><p>Датчик <b>узнаёт</b>, программа <b>решает</b>, мотор <b>делает</b>.</p><p class="known" id="nm"></p><div class="think"></div>';
const d=()=>{turnNo++;$('nm').textContent=M[m][0];const q=$('w').querySelector('.think');q.innerHTML=['Датчик','Программа','Мотор'].map((n,i)=>`<div><b>${n}</b><span>${M[m][1][i]}</span></div>`).join('');[0,1,2].forEach(i=>later(()=>{q.children[i]?.classList.add('lit');beep([392,494,587][i])},250+450*i))};d();
$('w').append(btn('Другой прибор',()=>{m=(m+1)%4;d()},'alt'),btn('Понятно, за дело',next))},

tab(){const un=['','dB','kg','l'],f=(r,i)=>i==1?r[1]:z(r[i]);$('w').innerHTML=`<div class="tab"><div class="hd"><span></span><span>Шум, dB</span><span>Масса, kg</span><span>Бак, l</span></div>${T.rows.map((r,i)=>`<button data-o="${i}" aria-pressed="false"><span>«${r[0]}»</span><span>${f(r,1)}</span><span>${f(r,2)}</span><span>${f(r,3)}</span></button>`).join('')}</div>`;const s=pickOne('[data-o]');
const b=btn('Включить этот',()=>{const i=s();if(i==null)return fb(false,'Выбери пылесос','Нажми на строку таблицы.');const r=T.rows[i],g=T.rows[T.ok];
if(i!=T.ok){if(T.one){const [,,c,,nm,tip]=T.one;return lose(`«${r[0]}» не подходит`,`У него ${f(r,c)}&nbsp;${un[c]}, а нужен ${nm}. ${tip} Сравни весь столбец.`)}
const c=T.two.find(([c,v,k])=>(r[c]-v)*k<0);return lose(`«${r[0]}» не подходит`,`У него ${f(r,c[0])}&nbsp;${un[c[0]]}, а нужно не ${c[2]<0?'больше':'меньше'} ${c[0]==1?c[1]:z(c[1])}. Второе условие он выполняет, но нужны оба.`)}
lock();b.remove();buzz(140,.7);win(T.one?`У «${g[0]}» ${f(g,T.one[2])}&nbsp;${un[T.one[2]]}. ${T.one[5]}`:`«${g[0]}»: ${T.two.map(([c])=>`${f(g,c)}&nbsp;${un[c]}`).join(' и ')}. Оба условия выполнены.`)});$('w').append(b)},

btu(){$('w').innerHTML=`<div class="tab ac"><div class="hd"><span>Кондиционер</span><span>Хватит на площадь</span></div>${T.S.map((r,i)=>`<button data-o="${i}" aria-pressed="false"><span style="font-size:20px">${r[0]}</span><span>до ${r[1]}&nbsp;m²</span></button>`).join('')}</div>`;const s=pickOne('[data-o]');
const b=btn('Повесить этот',()=>{const i=s();if(i==null)return fb(false,'Выбери кондиционер','Сначала найди площадь комнаты: длину умножь на ширину.');if(i<T.ok)return lose('Не справится',`Площадь комнаты больше ${T.S[i][1]}&nbsp;m². Умножь длину на ширину и сравни.`);if(i>T.ok)return lose('Слишком мощный',`Холода хватит, но хватит и у модели поменьше. Лишняя мощность стоит дороже, а простой мотор будет часто включаться и выключаться.`);
lock();b.remove();win(`Площадь ${T.s}&nbsp;m², а ${T.S[i][0]} хватает до ${T.S[i][1]}&nbsp;m². Не мало и без лишнего.`)});$('w').append(b)},

voz(){const ks=['con','teplo','uvl','osu'];let v=T.a,busy=false;
const gauge=(x,val,lo,hi,a,b,n,u)=>{const an=q=>Math.PI*(1-(Math.max(lo,Math.min(hi,q))-lo)/(hi-lo)),pt=(q,r)=>`${x+r*Math.cos(an(q))} ${86-r*Math.sin(an(q))}`;return`<path d="M${pt(lo,56)}A56 56 0 0 1 ${pt(hi,56)}" fill="none" stroke="#e6dbc5" stroke-width="15"/><path d="M${pt(a,56)}A56 56 0 0 1 ${pt(b,56)}" fill="none" stroke="#5fbf5a" stroke-width="15"/><path d="M${x} 86L${pt(val,48)}" stroke="#d92b57" stroke-width="6" stroke-linecap="round"/><circle cx="${x}" cy="86" r="8" fill="#23333a"/><text x="${x}" y="116" text-anchor="middle" font-size="21" font-weight="800">${val}${u}</text><text x="${x}" y="134" text-anchor="middle" font-size="14">${n}</text>`};
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 142" role="img" aria-label="Термометр и гигрометр"></svg><p class="cap" style="margin:6px 0 8px">Удобно, когда 20–25° и влажность примерно 40–60 %.</p><div class="tiles">${ks.map((k,i)=>`<button data-o="${i}" aria-pressed="false">${icon(k)}${DEV[k].n}</button>`).join('')}</div>`;
const p=$('w').querySelector('svg.pic'),draw=()=>{p.innerHTML=gauge(88,v[0],5,40,20,25,'температура','°')+gauge(252,v[1],0,100,40,60,'влажность',' %')};draw();const s=pickOne('[data-o]');
const b=btn('Включить',()=>{if(busy)return;const i=s();if(i==null)return fb(false,'Прибор не выбран','Посмотри, какая стрелка ушла из зелёного, и нажми на прибор.');const k=ks[i],to=after[k](...T.a),from=T.a;busy=true;b.disabled=true;clr();buzz(120,.8,.04);let n=0;
const tick=()=>{n++;v=from.map((q,j)=>Math.round(q+(to[j]-q)*n/8));draw();if(n<8)return later(tick,90);busy=false;
if(k==T.k){lock();b.remove();return win({uvl:'Пар добавил в воздух воды, и влажность вернулась в зелёное.',osu:'Осушитель собрал лишнюю воду из воздуха в бак.',con:'Воздух остыл. Прибор забрал тепло из комнаты и отдал его на улицу.',teplo:'Воздух согрелся, и обе стрелки в зелёном: в тёплом воздухе та же вода даёт меньшую влажность.'}[k])}
b.disabled=false;const t=to[0],h=to[1],w=[t<20?`холодно, ${t}°`:t>25?`жарко, ${t}°`:'',h<40?`сухо, ${h} %`:h>60?`сыро, ${h} %`:''].filter(Boolean).join(' и ');v=T.a;later(draw,900);lose('Стало не лучше',`${DEV[k].n} поработал, и теперь ${w}. Вернём как было. Какая стрелка ушла дальше от зелёного?`)};tick()});$('w').append(b)},

inv(){let t=T.go,p=0,h=[t],ph=0,hold=0,done=false,busy=false,note='';
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 128" role="img" aria-label="График температуры"></svg><div class="sl"><button data-q="-1" aria-label="Слабее">−</button><div style="text-align:center;line-height:1.15"><b id="pw" style="font-size:22px"></b><div class="cap" id="nt"></div></div><button data-q="1" aria-label="Сильнее">+</button></div>`;
const Y=q=>108-(Math.max(19,Math.min(32,q))-19)*7.600;
const draw=()=>{const a=h.slice(-9);$('w').querySelector('svg').innerHTML=`<path d="M0 ${Y(24.5)}h340v7.600h-340z" fill="#9fe0c0"/><text x="8" y="${Y(24)+5}" font-size="14" font-weight="700">24°</text><polyline points="${a.map((q,i)=>`${50+i*24} ${Y(q)}`).join(' ')}" fill="none" stroke="#d92b57" stroke-width="4" stroke-linejoin="round"/>${a.map((q,i)=>`<circle cx="${50+i*24}" cy="${Y(q)}" r="5" fill="${q==24?'#2f9150':'#d92b57'}"/>`).join('')}<text x="332" y="32" text-anchor="end" font-size="27" font-weight="800">${t}°</text><text x="332" y="122" text-anchor="end" font-size="14">солнце +${T.c[ph]}°, мотор −${p}°</text><text x="50" y="122" font-size="14">удержано ${hold} из 3</text>`;$('pw').textContent=p?`Мотор: ${p}`:'Мотор стоит';$('nt').textContent=note};
each('[data-q]',b=>b.onclick=()=>{if(done)return;p=Math.max(0,Math.min(6,p+ +b.dataset.q));beep(260+50*p);clr();draw()});
const bad=(H,x)=>{t=T.go;p=0;h=[t];hold=0;ph=0;note='';draw();lose(H,x)};
const b=btn('Прошло 10 минут',()=>{clr();if(p)buzz(70+22*p,.35,.035);const was=t;t+=T.c[ph]-p;h.push(t);hold=t==24?hold+1:0;note='';
if(t<20)return bad('Все замёрзли',`Мотор забирал ${p}°, а солнце давало ${T.c[ph]}°. Когда станет 24°, убавь мотор. Начнём сначала.`);
if(t>31)return bad('Слишком жарко',`Мотор слабее солнца, и комната нагревается. Чтобы остудить, мотор должен забирать больше, чем даёт солнце.`);
if(hold==1&&T.c.length>ph+1){ph++;note=T.c[1]>T.c[0]?'Солнце греет сильнее!':'Набежало облако!'}
if(hold==3){done=true;draw();lock();b.remove();return win(`Солнце даёт ${T.c[ph]}°, мотор забирает ${p}°, и температура стоит. Простой мотор умеет только включаться и выключаться, а инверторный меняет силу, поэтому тратит меньше электричества.`)}
if(h.length>16)return bad('Долго качает',`Температура стоит, когда мотор забирает ровно столько, сколько даёт солнце.`);
beep(t==24?660:300);if(was==24&&t!=24&&!note)note='Ушло с 24°: сравни солнце и мотор';draw()});$('w').append(b);draw()},

/* ---------- лесопилка ---------- */
know(){let m=0;$('w').innerHTML=`<h2>${T.kh}</h2><p>${T.kp}</p><div id="ru"></div>`;
const d=()=>{const [a,b,i]=T.c[m];$('ru').innerHTML=`<svg class="pic tik" style="max-width:300px;margin:0 auto 10px" viewBox="-20 -6 120 64" aria-hidden="true">${i()}</svg><p class="known">${a}</p><p>${b}</p>`};d();
$('w').append(btn('Показать дальше',()=>{m=(m+1)%T.c.length;beep(360+60*m);d()},'alt'),btn(T.b,next))},

logs(){let i=0,busy=false;const NM=['Тонкие','Средние','Толстые'],RG=['8–13 cm','14–24 cm','от 25 cm'],grp=d=>d<14?0:d<25?1:2,cnt=[0,0,0];
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 176" role="img" aria-label="Бревно в мерной вилке"></svg><div class="tiles t3" style="margin-top:10px">${NM.map((n,j)=>`<button data-o="${j}"><svg viewBox="0 0 60 52">${end_(30,26,[11,17,24][j])}</svg>${n}<br><span class="cap">${RG[j]}</span></button>`).join('')}</div><p class="cap" id="ct" style="margin:8px 0 0"></p>`;
const p=$('w').querySelector('svg.pic');
const draw=()=>{const d=T.o[i],r=d*1.9,y=150-r;p.innerHTML=`<path d="M0 150h340v26h-340z" fill="#7cb35f"/><g class="tik"><path d="M60 ${y-r-16}h12v${2*r+20}h-12z" fill="url(#t-w3)"/></g><path d="M66 ${y-r-14}h200v12h-200z" fill="#c3d0d4"/><g id="lg" class="kat"><g>${end_(72+r,y,r)}</g></g><path d="M${72+2*r} ${y-r-16}h12v${2*r+20}h-12z" fill="#d92b57"/><rect x="246" y="12" width="86" height="40" rx="7" fill="#23333a"/><rect x="252" y="18" width="74" height="28" rx="4" fill="#9ff0c8"/><text x="289" y="39" text-anchor="middle" font-size="19" font-weight="800">${d} cm</text>${WD}`;$('ct').textContent=`Бревно ${i+1} из ${T.o.length}`};draw();
each('[data-o]',b=>b.onclick=()=>{if(busy)return;const j=+b.dataset.o,d=T.o[i],g=grp(d);if(j!=g)return lose('Не к своим',`Толщина ${d}&nbsp;cm. ${NM[j]} это ${RG[j]}. Посмотри, между какими числами стоит ${d}.`);
clr();busy=true;buzz(80,.5,.05);const l=$('lg');l.style.transition='transform .55s ease-in';l.style.transform='translateX(330px)';l.firstChild.classList.add('kach');cnt[j]++;later(()=>{Zvuk.knock();i++;busy=false;if(i<T.o.length)return draw();lock();$('ct').textContent=`Тонких ${cnt[0]}, средних ${cnt[1]}, толстых ${cnt[2]}`;win('Толстые брёвна пойдут на доски и брус. Тонкие и средние тоже пригодятся: из них делают столбики, жерди и стружку для плит.')},600)})},

kant(){let c=new Set(),done=false;const K={l:'слева',r:'справа',t:'сверху',b:'снизу',v:'по середине сверху вниз',h:'по середине поперёк'},Q=84,q=52;
const draw=(nw)=>{const xs=[-Q],ys=[-Q];if(c.has('l'))xs.push(-q);if(c.has('v'))xs.push(0);if(c.has('r'))xs.push(q);xs.push(Q);if(c.has('t'))ys.push(-q);if(c.has('h'))ys.push(0);if(c.has('b'))ys.push(q);ys.push(Q);
const sh=a=>a.slice(1).map((v,i)=>{const m=(a[i]+v)/2;return a.length<3?0:Math.sign(Math.round(m))*(Math.abs(m)>q?16:c.has('v')||c.has('h')?6:0)});const sx=sh(xs),sy=sh(ys);let o='';
for(let i=0;i<sx.length;i++)for(let j=0;j<sy.length;j++){const x=xs[i],y=ys[j],w=xs[i+1]-x,h=ys[j+1]-y;o+=`<g class="${nw?'raz':''}" style="--dx:${-sx[i]}px;--dy:${-sy[j]}px" transform="translate(${170+x+sx[i]} ${105+y+sy[j]})"><svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}">${end_(0,0,Q-1)}</svg></g>`}
const ln={l:[-q,0],r:[q,0],t:[0,-q],b:[0,q],v:[0,0],h:[0,0]};
$('w').querySelector('svg.pic').innerHTML=`${WD}<path d="M0 190h340v20h-340z" fill="#c98350"/>${o}`+Object.keys(K).filter(k=>!c.has(k)&&!done).map(k=>{const vt='lrv'.includes(k),[x,y]=ln[k],a=vt?`M${170+x} 6v196`:`M56 ${105+y}h228`;return`<g class="part" data-c="${k}" role="button" tabindex="0" aria-label="Пилить ${K[k]}"><path d="${a}" stroke="#fff" stroke-opacity="0" stroke-width="26"/><path d="${a}" stroke="#d92b57" stroke-width="3.500" stroke-dasharray="8 6"/>${vt?`<circle cx="${170+x}" cy="12" r="9" fill="#d92b57"/>`:`<circle cx="60" cy="${105+y}" r="9" fill="#d92b57"/>`}</g>`}).join('')+(nw?`<g class="pila" style="--px:${'lrv'.includes(nw)?0:230}px;--py:${'lrv'.includes(nw)?200:0}px" transform="translate(${'lrv'.includes(nw)?170+ln[nw][0]:56} ${'lrv'.includes(nw)?4:105+ln[nw][1]})"><g><circle r="19" fill="#c9d7dc" stroke="#54646b" stroke-width="6" stroke-dasharray="6 4"/><circle r="5" fill="#54646b"/></g></g>`:'');
each('[data-c]',e=>tapSvg(e,()=>{if(done)return;c.add(e.dataset.c);buzz(190,.5);clr();draw(e.dataset.c);re.disabled=false}))};
$('w').innerHTML='<svg class="pic" viewBox="0 0 340 210" role="group" aria-label="Бревно с торца"></svg>';const row=document.createElement('div');row.className='two';
const re=btn('Новое',()=>{c=new Set();clr();re.disabled=true;Zvuk.knock();draw()},'alt');re.disabled=true;
const ok=()=>{const s=[...c].sort().join('');return{four:s=='blrt',two:s=='lr'||s=='bt',half:s=='v'||s=='h',quar:s=='hv',slab:s.length==1&&'lrtb'.includes(s)}[T.g]};
row.append(re,btn('Готово',()=>{if(!c.size)return fb(false,'Бревно ещё целое','Нажми на пунктир, и пила пройдёт по нему.');const mid=c.has('v')||c.has('h'),side=[...'lrtb'].filter(k=>c.has(k)).length;
if(!ok()){const h=mid&&'four two slab'.includes(T.g)?'Распилено через середину':side&&'half quar'.includes(T.g)?'Срезан край':T.g=='two'&&side==2?'Стороны рядом, а не напротив':'four two quar'.includes(T.g)&&(T.g=='quar'?c.size<2:side<(T.g=='two'?2:4))?'Ещё не всё':'Лишний распил';return lose(h,`${T.w} ${h=='Ещё не всё'?'Продолжай пилить.':'Нажми «Новое» и попробуй ещё.'}`)}
done=true;row.remove();draw();win({four:'Четыре плоские стороны, а по краям отпали горбыли. Они пойдут на забор и стружку.',two:'Две стороны плоские, такие брёвна ровно ложатся друг на друга.',half:'Бревно раскололось на две пластины.',quar:'Два распила через середину, и вышли четыре четвертины.',slab:'Отпал один горбыль: плоский с одной стороны и круглый с другой.'}[T.g])}));$('w').append(row);draw()},

glue(){const d=[...T.d],n=d.length;const lay=(v,i)=>`<svg viewBox="0 0 260 30" preserveAspectRatio="none" style="height:30px;margin:0"><path d="M0 0h260v30h-260z" fill="${v?'#d9a05c':'#f3c988'}"/><path d="${v?Array.from({length:26},(_,j)=>`M${5+j*10} 2v26`).join(''):'M4 6h252M4 13h252M4 20h252M4 26h252'}" stroke="${v?'#9a6330':'#d39a55'}" stroke-width="2"/></svg>`;
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 ${n>3?76:96}" role="img" aria-label="Лист на двух опорах"></svg><div class="sloi">${d.map((_,i)=>`<button data-o="${i}"></button>`).join('')}</div>`;const p=$('w').querySelector('svg.pic');
const sheet=(s,br)=>{const th=n>3?5:7,y=26;p.innerHTML=`<path d="M40 ${y+n*th}l-14 50h28zM300 ${y+n*th}l-14 50h28z" fill="#54646b"/>`+d.map((v,i)=>`<path d="${br?`M24 ${y+i*th}L168 ${y+i*th+s}M174 ${y+i*th+s}L316 ${y+i*th}`:`M24 ${y+i*th}Q170 ${y+i*th+2*s} 316 ${y+i*th}`}" fill="none" stroke="${v?'#b9793f':'#f0bd76'}" stroke-width="${th}"/>`).join('')+(s?`<path class="tik" d="M150 ${y-22+s}h40v${20}h-40z" fill="#23333a"/><text x="170" y="${y-7+s}" text-anchor="middle" font-size="13" font-weight="800" style="fill:#fff">груз</text>`:'')};
const draw=()=>{each('[data-o]',(e)=>{const i=+e.dataset.o;e.innerHTML=lay(d[i],i);e.setAttribute('aria-label',`Слой ${i+1}: волокна ${d[i]?'поперёк':'вдоль'}`)});sheet(0)};draw();
each('[data-o]',e=>e.onclick=()=>{d[+e.dataset.o]^=1;beep(330+40*e.dataset.o);clr();draw()});
const b=btn('Склеить и нагрузить',()=>{Zvuk.knock();const i=d.findIndex((v,i)=>i&&v==d[i-1]);if(i>0){sheet(26,true);buzz(60,.3);return lose('Треснула!',`Слои ${i} и ${i+1} лежат одинаково, волокна смотрят в одну сторону. Вдоль волокон дерево раскалывается легко. Поверни один из них.`)}
lock();b.remove();sheet(5);win('Соседние слои лежат накрест и держат друг друга, поэтому фанера прочнее одного тонкого листа.')});$('w').append(b)},

mat(){$('w').innerHTML=`<div class="tiles lup">${T.o.map((k,i)=>`<button data-o="${i}" aria-pressed="false" aria-label="Образец ${i+1}: ${MAT[k].d}"><svg viewBox="0 0 80 52">${MAT[k].i}</svg><span>Образец ${i+1}</span></button>`).join('')}</div>`;const s=pickOne('[data-o]');
const nm=i=>{const e=$('w').querySelector(`[data-o="${i}"] span`);e.textContent=MAT[T.o[i]].n;e.classList.add('tik')};
const b=btn('Взять этот',()=>{const i=s();if(i==null)return fb(false,'Выбери образец','Рассмотри, из чего он сделан, и нажми.');const m=MAT[T.o[i]];nm(i);if(T.o[i]!=T.k)return lose('Это другой материал',`${m.n}: ${m.d}. А нужно другое, сравни рисунок с описанием.`);lock();b.remove();T.o.forEach((_,j)=>nm(j));win(`${m.n}: ${m.d}. Теперь имена есть у всех образцов.`)});$('w').append(b)},

lay(){let c=[];const C=['#2f9fc4','#d92b57','#5fbf5a','#f08a4b','#8a6bb0'],K=316/T.L,sum=()=>c.reduce((s,i)=>s+T.p[i],0);
$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 112" role="img" aria-label="Доска"></svg><div class="tiles t3" style="margin-top:10px">${T.p.map((v,i)=>`<button data-o="${i}" aria-pressed="false" style="min-height:58px"><span style="display:block;height:10px;border-radius:4px;margin:0 auto 6px;width:${v/160*90}%;background:${C[i]}"></span>${v} cm</button>`).join('')}</div>`;
const draw=(cut)=>{let x=12;const s=sum(),o=s>T.L;$('w').querySelector('svg').innerHTML=`${WD}<path d="M12 40h316v40h-316z" fill="url(#t-w3)"/><path d="M12 52q90-8 160 2t156-4M12 68q100 8 200-2t116 2" fill="none" stroke="#c98350" stroke-width="2"/>${c.map((i,n)=>{const w=T.p[i]*K,r=`<g class="${n==c.length-1&&!cut?'tik':''}"><rect x="${x+1+(cut?n*3:0)}" y="${cut?46:40}" width="${Math.max(0,w-2)}" height="40" rx="4" fill="${C[i]}"/><text x="${x+w/2}" y="${cut?71:65}" text-anchor="middle" font-size="16" font-weight="800" style="fill:#fff">${T.p[i]}</text></g>`;x+=w;return r}).join('')}<text x="12" y="26" font-size="15" font-weight="700">Доска ${T.L} cm</text><text x="328" y="102" text-anchor="end" font-size="16" font-weight="800" style="fill:${o?'#d92b57':'#15323a'}">${o?`не хватает ${s-T.L}`:`остаток ${T.L-s}`} cm</text>`};draw();
each('[data-o]',e=>e.onclick=()=>{const i=+e.dataset.o,k=c.indexOf(i);k<0?c.push(i):c.splice(k,1);e.classList.toggle('sel',k<0);e.setAttribute('aria-pressed',k<0);Zvuk.tap(300+30*c.length);clr();draw()});
const b=btn('Распилить',()=>{const s=sum(),r=T.L-s;if(!c.length)return fb(false,'Деталей пока нет','Нажми на детали, и они лягут на доску.');if(r<0)return lose('Не помещается',`Вместе детали длиной ${s}&nbsp;cm, а доска только ${T.L}&nbsp;cm. Замени одну на короче.`);
if(r!=T.best)return lose('Можно сберечь больше',`В остатке ${r}&nbsp;cm. Есть набор, после которого останется меньше. Самая длинная деталь не всегда выгодна, попробуй другие.`);
lock();b.remove();buzz(190,.6);draw(true);win(`${c.map(i=>T.p[i]).join(' + ')} = ${s}&nbsp;cm. ${r?`Осталось всего ${r}&nbsp;cm, меньше здесь не выйдет.`:'Доска ушла в дело целиком.'}`)});$('w').append(b)},

/* ---------- дупло дятла ---------- */
nail(){const hit=[0,0,0],ab='АБВ',o=T.o;let bang=-1;$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 158" role="group" aria-label="Три бруска с гвоздями"></svg><p class="cap" style="margin:6px 0 8px">Нажимай на бруски, чтобы бить молотком. Потом выбери.</p><div class="tiles t3">${o.map((_,i)=>`<button data-o="${i}" aria-pressed="false" style="min-height:48px">${ab[i]}</button>`).join('')}</div>`;let done=false;
const draw=()=>{$('w').querySelector('svg').innerHTML=WD+o.map(([n,k],i)=>{const x=60+i*110,dp=Math.min(1,hit[i]/k)*44;return`<g class="part" data-n="${i}" role="button" tabindex="0" aria-label="Ударить по бруску ${ab[i]}"><rect x="${x-52}" y="0" width="104" height="158" fill="#fff" fill-opacity="0"/><path d="M${x-3} ${36+dp}h6v44h-6zM${x-9} ${32+dp}h18v6h-18z" fill="#54646b"/><path d="M${x-42} 82h84v50h-84z" fill="url(#t-w3)"/><path d="M${x-42} 122h84v10h-84z" fill="#c98350"/><path d="M${x-36} 100q30-8 72 2M${x-36} 113q36 6 72-2" fill="none" stroke="#c98350" stroke-width="2"/><text x="${x}" y="151" text-anchor="middle" font-size="15" font-weight="700">${done?n:`${ab[i]}: ${pl(hit[i],'удар','удара','ударов')}`}</text>${bang==i?`<g class="molot"><path d="M${x+6} ${8+dp}h36v7h-36z" fill="#c98350" transform="rotate(-18 ${x} ${20+dp})"/><path d="M${x-12} ${4+dp}h24v26h-24z" fill="#23333a"/></g>`:''}</g>`}).join('');
each('[data-n]',e=>tapSvg(e,()=>{const i=+e.dataset.n;if(done||hit[i]>=o[i][1])return;hit[i]++;bang=i;Zvuk.knock();clr();draw()}))};draw();const s=pickOne('[data-o]');
const b=btn('Выбрать',()=>{if(hit.some(h=>h<2))return fb(false,'Мало испытаний','Ударь по каждому гвоздю хотя бы два раза, тогда разница видна.');const i=s();if(i==null)return fb(false,'Какой брусок?','Нажми на букву под рисунком.');const k=o.map(q=>q[1]*T.q),best=k.indexOf(Math.max(...k));
if(i!=best)return lose(T.q>0?'Есть твёрже':'Есть мягче',`За один удар гвоздь здесь входит ${o[i][1]>o[best][1]?'мельче':'глубже'}, чем в другом бруске. Ударь по всем поровну и сравни. ${T.q>0?'Чем твёрже, тем мельче входит гвоздь.':'Чем мягче, тем глубже входит гвоздь.'}`);
done=true;bang=-1;lock();b.remove();draw();win(`Это ${o[i][0]}. Гвоздь вошёл целиком за ${pl(o[i][1],'удар','удара','ударов')}. ${T.q>0?'Твёрдое дерево берут для пола и рукояток.':'Мягкое дерево легко резать и строгать.'}`)});$('w').append(b)},

bend(){const ab='АБВ',N_={up:'распрямилась, она упругая',pl:'осталась согнутой',hr:'сломалась, она хрупкая'};let st=0;$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 168" role="img" aria-label="Три палки под грузом"></svg><div class="tiles t3" style="margin-top:10px">${T.o.map((_,i)=>`<button data-o="${i}" aria-pressed="false" style="min-height:48px">${ab[i]}</button>`).join('')}</div>`;const p=$('w').querySelector('svg');
const path=(k,y,s)=>{const f=s==1?34:s==2&&k=='pl'?26:0;return k=='hr'&&s==2?`<path d="M50 ${y}L168 ${y+24}M182 ${y+26}L290 ${y}" />`:`<path class="gn" d="M50 ${y}Q170 ${y+2*f} 290 ${y}"/>`};
const draw=()=>{p.innerHTML=T.o.map((k,i)=>{const y=24+i*50;return`<path d="M44 ${y+5}l-8 18h16zM296 ${y+5}l-8 18h16z" fill="#54646b"/><g fill="none" stroke="${['#c98350','#e0a86a','#a5703c'][i]}" stroke-width="9" stroke-linecap="round">${path(k,y,st)}</g>${st==1?`<g class="tik"><path d="M157 ${y+30}h26v18h-26z" fill="#d92b57"/><path d="M170 ${y+20}v12" stroke="#d92b57" stroke-width="4"/></g>`:''}<text x="14" y="${y+6}" font-size="17" font-weight="800">${ab[i]}</text>`}).join('')};draw();const s=pickOne('[data-o]');
const t=btn('Повесить груз',()=>{st=st==1?2:1;clr();draw();st==1?Zvuk.knock():buzz(90,.25);t.textContent=st==1?'Снять груз':'Испытать ещё раз'},'alt');
const b=btn('Взять эту',()=>{if(st!=2)return fb(false,'Испытание не закончено',st?'Сними груз и посмотри, что станет с палками.':'Повесь груз, а потом сними его.');const i=s();if(i==null)return fb(false,'Какую берём?','Нажми на букву палки.');const k=T.o[i];if(k!=T.q)return lose('Эта не подойдёт',`Палка ${ab[i]} после груза ${N_[k]}. А нужна такая, которая ${T.q=='up'?'снова станет прямой':'останется согнутой и целой'}.`);
lock();t.remove();b.remove();win(k=='up'?'Согнулась и выпрямилась: это упругость. Такая палка нужна для удочки.':'Согнулась, не сломалась и держит новую форму. Из таких прутьев плетут корзины.')});$('w').append(t,b)},

pair(){let a=null,n=0;const ok=new Set(),C=['#2f9fc4','#d92b57','#2f9150','#b8740a'];$('w').innerHTML=`<div class="para">${T.p.map((p,i)=>`<button data-a="${i}"><svg viewBox="0 0 80 52" aria-hidden="true">${p[3]}</svg>${p[0]}</button><button data-b="${T.r[i]}">${T.p[T.r[i]][1]}</button>`).join('')}</div>`;
each('[data-a]',e=>e.onclick=()=>{const i=+e.dataset.a;if(ok.has(i))return;a=i;each('[data-a]',q=>q.classList.toggle('sel',q==e));beep(420);clr()});
each('[data-b]',e=>e.onclick=()=>{const j=+e.dataset.b;if(ok.has(j))return;if(a==null)return fb(false,'Сначала вещь','Нажми на вещь слева, а потом на её свойство.');
if(a!=j)return lose('Не это главное',`${T.p[a][0]}: подумай, что с ней делают. «${T.p[j][1]}» важнее для другой вещи.`);
ok.add(j);each(`[data-a="${j}"],[data-b="${j}"]`,q=>{q.classList.remove('sel');q.classList.add('est');q.style.background=C[n];q.style.color='#fff'});n++;a=null;clr();Zvuk.tap(523+90*n);if(ok.size==T.p.length){lock();win(T.p.map(p=>`<b>${p[0]}.</b> ${p[2]}`).join('<br>'))}})},

wet(){const q=[T.m+T.w,T.m+Math.round(T.w*.45),T.m+Math.round(T.w*.12),T.m,T.m];let i=0;$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 150" role="img" aria-label="Брусок на весах"></svg><div id="ov"></div>`;
const draw=()=>{const m=q[i],w=m-T.m,k=250/(T.m+T.w);$('w').querySelector('svg').innerHTML=`${WD}<path d="M36 74h268v10h-268z" fill="#8fa3aa"/><path d="M130 84h80l12 58h-104z" fill="#23333a"/><rect x="134" y="98" width="72" height="30" rx="4" fill="#9ff0c8"/><text x="170" y="120" text-anchor="middle" font-size="18" font-weight="800">${m} g</text><g><path d="M45 26h${T.m*k}v48h-${T.m*k}z" fill="url(#t-w3)"/><path d="M50 42q60-8 ${T.m*k-12} 2M50 58q70 8 ${T.m*k-12} 0" fill="none" stroke="#c98350" stroke-width="2"/>${w?`<path class="tik" d="M${45+T.m*k} 26h${w*k}v48h-${w*k}z" fill="#2f9fc4"/>`:''}</g>${i&&i<4?`<g class="par" fill="none" stroke="#8fc3d6" stroke-width="4" stroke-linecap="round"><path d="M90 20q6-6 0-14M150 20q6-6 0-14M210 20q6-6 0-14"/></g>`:''}<text x="12" y="${140}" font-size="14">${i?`было ${q[0]} g`:'сырой'}</text><text x="328" y="140" text-anchor="end" font-size="14">${i==4?'сухой':w&&i?'сохнет':''}</text>`};draw();
const d=btn('Сушить ещё час',()=>{i++;buzz(100,.4,.03);clr();draw();if(i<4)return;d.remove();ask()});$('w').append(d);
const ask=()=>{$('ov').innerHTML=`<p style="margin:10px 0 8px">Масса больше не меняется, вода ушла. Какой была влажность?</p><div class="tiles t4">${T.o.map((v,j)=>`<button data-o="${j}" aria-pressed="false" style="min-height:52px;font-size:18px">${v} %</button>`).join('')}</div>`;const s=pickOne('[data-o]');
const b=btn('Записать',()=>{const j=s();if(j==null)return fb(false,'Нужен ответ',`Воды было ${T.m+T.w} − ${T.m} = ${T.w}&nbsp;g. Какая это часть от сухого бруска?`);const v=T.o[j],m=T.m,w=T.w;
if(v!=T.p)return lose('Пока не то',v==Math.round(w/(m+w)*100)?`Ты делишь на массу сырого бруска, ${m+w}&nbsp;g. А влажность считают от сухого, это ${m}&nbsp;g.`:v==Math.round(m/(m+w)*100)?`Это доля самого дерева, а нужна вода. Воды ушло ${w}&nbsp;g.`:`Воды ушло ${m+w} − ${m} = ${w}&nbsp;g. Раздели ${w} на ${m} и умножь на 100.`);
lock();b.remove();win(`Вода: ${m+w} − ${m} = ${w}&nbsp;g. ${w} ÷ ${m} × 100 = ${T.p}&nbsp;%. ${T.p>20?'Для мебели такое дерево сыровато, его сушат.':'Дерево уже почти сухое.'}`)});$('ov').append(b);b.scrollIntoView({block:'nearest'})}},

shr(){const lo=T.n-Math.round(T.w*.1),hi=T.w+Math.round(T.w*.12),K=250/hi;let v=T.n,dry=null,busy=false;$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 150" role="img" aria-label="Доска и рама"></svg><div class="sl"><button data-q="-1" aria-label="Уже">−</button><input type="range" min="${lo}" max="${hi}" step="1" value="${v}" aria-label="Ширина сырой доски"><button data-q="1" aria-label="Шире">+</button></div>`;const r=$('w').querySelector('input');
const draw=()=>{const w=(dry??v)*K,f=T.n*K,x=45;$('w').querySelector('svg').innerHTML=`${WD}<path d="M${x-12} 88h12v26h${f}v-26h12v38h-${f+24}z" fill="#7a4326"/><text x="${x+f/2}" y="143" text-anchor="middle" font-size="14">рама ${T.n} mm</text><g><path d="M${x} 34h${w}v52h-${w}z" fill="${dry==null?'#c99a5e':'url(#t-w3)'}"/>${Array.from({length:Math.floor(w/22)},(_,i)=>`<path d="M${x+(i+.5)*w/Math.floor(w/22)} 36q4 24 0 48" fill="none" stroke="#a5703c" stroke-width="2"/>`).join('')}${dry==null?Array.from({length:6},(_,i)=>`<path d="M${x+(i+.6)*w/6} 46q6 8 0 11q-6-3 0-11z" fill="#7ad4ee"/>`).join(''):''}</g><text x="${x+w/2}" y="25" text-anchor="middle" font-size="17" font-weight="800">${dry==null?`сырая ${v} mm`:`сухая ${Math.round(dry)} mm`}</text>`};draw();
const set=n=>{if(busy)return;n=Math.max(lo,Math.min(hi,n));if(n!=v)beep(260+n);v=n;r.value=v;dry=null;clr();draw()};r.oninput=()=>set(+r.value);each('[data-q]',b=>b.onclick=()=>set(v+ +b.dataset.q));
const b=btn('Отпилить и высушить',()=>{if(busy)return;busy=true;b.disabled=true;clr();buzz(100,.8,.03);let i=0;const to=v*(1-T.p/100),tick=()=>{i++;dry=v+(to-v)*i/10;draw();if(i<10)return later(tick,80);busy=false;b.disabled=false;const e=Math.round(to)-T.n;
if(Math.abs(e)>1)return lose(e<0?'Болтается в раме':'Не входит в раму',v==T.n?`Ты отпилил ровно ${T.n}&nbsp;mm, но дерево усохло на ${T.p}&nbsp;% и стало ${Math.round(to)}&nbsp;mm. Пили с запасом.`:`Усохла до ${Math.round(to)}&nbsp;mm, а нужно ${T.n}. Сырую возьми ${e<0?'шире':'уже'}.`);
lock();b.remove();Zvuk.knock();win(`Сырая ${v}&nbsp;mm, усохло ${T.p}&nbsp;%, это около ${Math.round(v*T.p/100)}&nbsp;mm. Осталось ${Math.round(to)}&nbsp;mm. Вдоль волокон дерево почти не меняется, поэтому длину можно не менять.`)};tick()});$('w').append(b)},

dens(){const ab='АБВ',o=T.o;let y=0,vis=null;const sz=o.map(q=>Math.cbrt(q[0])*7.6);$('w').innerHTML=`<svg class="pic" viewBox="0 0 340 158" role="img" aria-label="Бруски над водой"></svg><div class="tiles t3" style="margin-top:10px">${o.map((q,i)=>`<button data-o="${i}" aria-pressed="false" style="min-height:74px">${ab[i]}<br>${q[1]} g<br><span class="cap">${q[0]} cm³</span></button>`).join('')}</div>`;
const draw=()=>{const L=84;$('w').querySelector('svg').innerHTML=`${WD}<path d="M0 ${L}h340v80h-340z" fill="#9fdcec"/>${o.map((q,i)=>{const s=sz[i],x=60+i*110-s/2,up=6+(58-s)/2,fl=L-s*(1-T.d[i]),t=up+(fl-up)*y;return`<path d="M${x} ${t}h${s}v${s}h-${s}z" fill="url(#t-w3)"/><path d="M${x+4} ${t+s*.35}q${s*.4}-6 ${s-8} 0M${x+4} ${t+s*.68}q${s*.4} 6 ${s-8} 0" fill="none" stroke="#c98350" stroke-width="2"/><text x="${x+s/2}" y="${t+s*.62}" text-anchor="middle" font-size="16" font-weight="800">${ab[i]}</text>`}).join('')}<path d="M0 ${L}h340v80h-340z" fill="#2f9fc4" opacity=".42"/><path d="M0 ${L}q14-6 28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0t28 0" fill="none" stroke="#fff" stroke-width="3"/>`};draw();const s=pickOne('[data-o]',()=>{if(vis){vis=null;y=0;draw()}});
const f=i=>`${o[i][1]} ÷ ${o[i][0]} = ${T.d[i].toFixed(1).replace('.',',')}`;
const b=btn('Опустить в воду',()=>{const i=s();if(i==null)return fb(false,'Кто самый плотный?','Раздели массу на объём у каждого бруска и выбери.');b.disabled=true;clr();let n=0;y=0;const tick=()=>{n++;y=n/9;draw();if(n<9)return later(tick,50);vis=1;b.disabled=false;Zvuk.pour?.(3);
if(i!=T.k)return lose('Другой сел глубже',o[i][1]==Math.max(...o.map(q=>q[1]))?`Брусок ${ab[i]} самый тяжёлый, но он и большой. Раздели: ${f(i)}&nbsp;g в одном cm³. Проверь остальные.`:`У бруска ${ab[i]} выходит ${f(i)}&nbsp;g в одном cm³. У кого-то больше.`);
lock();b.remove();win(`${o.map((_,j)=>`${ab[j]}: ${f(j)}`).join('<br>')}<br>Плотность бруска ${ab[i]} больше всех, поэтому он сидит в воде глубже.`)};tick()});$('w').append(b)},

end(){const l=L[A.c];if(!S.d){S.d=1;save()}const e=INFO.sk[A.c].map(k=>[k,SK[k],...(S.s[k]||[0,0])]),ok=e.reduce((s,x)=>s+x[2],0),all=e.reduce((s,x)=>s+x[3],0),weak=e.filter(x=>x[3]&&x[2]<x[3]).sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0];
Zvuk.win();party(26);$('w').innerHTML=`<h2>${l.end[0]}</h2><p>${l.end[1]} С первой попытки сделано ${ok} из ${all}.</p><div class="res">${e.map(x=>`<span>${x[1]}</span><b>${x[2]} из ${x[3]}</b><div><i style="width:${x[3]?x[2]/x[3]*100:0}%"></i></div>`).join('')}</div><p>${weak?`Стоит потренировать: <b>${weak[1].toLowerCase()}</b>.`:'Все умения на месте. Можно пройти ещё раз, задания будут новые.'}</p>`;
if(weak)$('w').append(btn('Потренировать',()=>{const p=POOL[weak[0]];train=[0,1,2].map(i=>p[i%p.length]);S.s[weak[0]]=[0,0];ti=0;save();show()}));
$('w').append(btn('На карту',()=>open(-1),weak?'alt':''),btn('Пройти заново',()=>{S=A.L[A.c]={i:0,s:{},d:1};save();show()},'alt'))}};

Zvuk.button($('snd'));
$('map').onclick=()=>{beep(520);A.c<0?opt.exit():open(-1)};
const good=(p,i)=>p&&p.s&&p.i>=0&&p.i<LS[i].length&&Object.keys(p.s).every(k=>INFO.sk[i].includes(k));
let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
o??=opt.data;if(o&&o.L)L.forEach((l,i)=>{if(good(o.L[i],i))A.L[i]=o.L[i]});
{const c=opt.go=='last'?o&&o.c:opt.go;open(L[c]?c:-1)}
window.__t=()=>T;
return()=>A
};
let get=()=>null,stop;
Miry.tech={mount(root,opt){root.innerHTML=HTML;stop=new AbortController();get=run(opt,stop)},unmount(){stop?.abort()},data:()=>get(),info:INFO};
}
