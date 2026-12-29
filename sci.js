/* Мир естественных наук «Живая лаборатория». Загружается из index.html при входе на остров.
   Ключ прогресса atlas-sci, порядок уроков и умений в INFO не менять: он записан в кодах переноса. */
{
const INFO={les:['Тарелка силы','Путешествие завтрака'],steps:[16,16],sk:[['group','job','water','plate','chart','label'],['organ','path','gate','blood','model','zoo']]};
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
<div id="app"><div id="top"><button id="map" class="tb">Атлас</button><h1 id="ttl">Живая лаборатория</h1><div id="dots" aria-hidden="true"></div><button id="snd" class="z-btn"></button></div>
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
.ic{flex:none;display:block}
.opts button.fd{display:flex;align-items:center;gap:8px;padding:6px 10px;font-size:16px;font-weight:500;text-align:left;line-height:1.15}
.opts button.tl{font-size:17px;font-weight:700;min-height:54px;padding:4px 8px;line-height:1.15}.opts button.tl:disabled{opacity:.35}
.opts .fd .ic{width:42px;height:42px}.fb b{white-space:normal}.opts.one button{min-height:48px}
@media(max-width:380px){.opts button.fd{font-size:15px;gap:6px;padding:6px 8px}.opts .fd .ic{width:36px;height:36px}}
.bins button{color:#fff;box-shadow:none;padding:9px 10px;line-height:1.15}.bins button:disabled{opacity:.75}
.bins b{display:block;font-size:17px;white-space:normal}.bins span{display:block;font-size:14px;font-weight:500;margin-top:2px}
.got{display:flex;flex-wrap:wrap;gap:3px;justify-content:center}.got:not(:empty){margin-top:6px}.got svg{background:#fff;border-radius:7px;padding:2px}.got i{width:14px;height:14px;border-radius:50%;background:#fff}
.now{display:flex;align-items:center;gap:14px;justify-content:center;background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px var(--line);padding:10px 14px;margin-bottom:10px;min-height:86px}
.now b{display:block;font-size:20px;line-height:1.2;white-space:normal}.now small,.sig small{display:block;font-size:14px;color:#4d5f64}.now span{font-size:15px;color:#4d5f64;display:block}
.gls{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:4px;margin:4px 0 14px}.gls i{height:50px;border:2px solid #9fb8bf;border-top:0;border-radius:2px 2px 8px 8px;background:linear-gradient(#fff,#fff)}.gls i.was{background:linear-gradient(#fff 18%,#8fb7c4 18%)}.gls i.new{background:linear-gradient(#fff 18%,#2f9fc4 18%)}
.jar .pm button{background:#1d7f9f}.jar{max-width:300px;margin:auto}
.dish{display:flex;justify-content:center;gap:14px;background:#fff;border-radius:60px;box-shadow:inset 0 0 0 5px #d6e2e6;padding:14px 18px;margin-bottom:12px}.dish div{display:grid;justify-items:center;font-size:15px;min-width:72px;text-align:center}.dish .q{font-size:38px;font-weight:800;color:#1d7f9f;align-items:center}
.chips{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:10px}.chips button{height:44px;border-radius:12px;background:#ffe9b8;font-weight:700;font-size:18px}.chips .off{opacity:.35}
.plot{display:grid;grid-template-columns:22px repeat(3,minmax(0,1fr));gap:8px}.ax{height:126px;display:flex;flex-direction:column;justify-content:space-between;font-size:14px;line-height:1;text-align:right;margin:-7px 0}
.ax{height:140px}.col{text-align:center}.bx{height:126px;display:flex;align-items:flex-end;border-bottom:3px solid var(--ink);background:repeating-linear-gradient(#e3d8c4 0 1px,transparent 1px 42px)}.bx i{display:block;width:64%;margin:auto auto 0;border-radius:7px 7px 0 0;color:#fff;font-style:normal;font-weight:700;overflow:hidden;transition:height .2s}
.col b{font-size:15px}.ud{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:4px}.ud button{height:46px;border-radius:12px;background:#1d7f9f;color:#fff;font-size:24px;font-weight:700;padding:0}.ud button:disabled{opacity:.3}.ask{margin:14px 0 8px}
.tar{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:12px;align-items:center;margin-bottom:12px}.tar svg{width:100%;max-height:270px;display:block}.tar [data-x]{cursor:pointer}.cnt{font-size:15px;line-height:1.15;display:grid;gap:9px;font-weight:500}.cnt b{font-size:22px}
.rl{display:flex;gap:12px;align-items:center;border-left:7px solid;background:#fff;border-radius:12px;padding:8px 12px;margin-bottom:8px}.rl b,.rl span{display:block}.rl span{font-size:15px}
.pack{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;align-items:center;background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px var(--line);padding:8px 10px;margin-bottom:8px;min-height:88px}.pack div>b{display:block;font-size:16px;line-height:1.15;white-space:normal}.pack span{font-size:15px;line-height:1.3;display:block;margin-top:2px}.pack button{min-height:48px;border-radius:12px;background:#1d7f9f;color:#fff;font-weight:700;font-size:15px;padding:0 10px}.pack .tn{background:#ffe9b8;color:var(--ink)}.pack button:disabled{opacity:.5}
.cav{display:block;width:100%;max-height:300px;border-radius:18px}.cav.bite .up{animation:bite .28s}.cav.bite .pc{animation:sq .28s;transform-origin:50% 60%;transform-box:view-box}@keyframes bite{50%{transform:translateY(22px)}}@keyframes sq{50%{transform:scaleY(.72)}}
.mv{cursor:pointer;transition:transform .5s cubic-bezier(.4,0,.3,1)}[data-v]{cursor:pointer}.lb{font:700 15px Rubik,sans-serif;fill:#fff}
.key{font-size:15px;margin:8px 0 0}.key i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:3px}.key i+i{margin-left:8px}
.man{display:block;width:100%;max-height:360px}.org rect{fill:#fff;stroke:var(--line);stroke-width:2}.org text{font:500 14px Rubik,sans-serif;text-anchor:middle;fill:var(--ink)}.org .sh{fill:#d9707f;stroke:#8f3345;stroke-width:1.500}.org .tube{stroke:#d9707f;stroke-linecap:round;stroke-linejoin:round}.org[data-g]{cursor:pointer}.org.ok .sh{fill:#1d7f9f;stroke:#0d4d55}.org.ok .tube{stroke:#1d7f9f}.org.ok rect{fill:#cfeef6}.org.on .sh{fill:#ffc438;stroke:#8a5a00}.org.on .tube{stroke:#ffb000}.org.on rect{fill:#ffc438}
.org:focus,.mv:focus,[data-v]:focus,[data-x]:focus{outline:none}#ru .man{max-height:280px}
.org:focus-visible,.mv:focus-visible,[data-v]:focus-visible,[data-x]:focus-visible{outline:3px solid var(--gold)}
.sig{background:#e4f5fa;border-radius:14px;padding:10px 14px;font-weight:700;font-size:18px;line-height:1.25;margin-bottom:8px}.sig small{font-weight:500}
.way{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.way li{min-height:44px;border-radius:12px;display:grid;place-items:center;text-align:center;font-size:14px;line-height:1.1;font-weight:700;background:#efe4cf;color:#6b6250;padding:3px}.way li.on{background:#1d7f9f;color:#fff}
.wr{white-space:normal}.pulse{animation:pul 1.6s infinite;transform-box:fill-box;transform-origin:center}@keyframes pul{50%{transform:scale(1.5)}}

#in p b{white-space:normal}
</style>
<div id="panel"><div id="in" aria-live="polite"><h2>Живая лаборатория</h2><p>Открываем дверь…</p></div></div></div></div>`;
/* всё состояние живёт внутри run: каждый вход начинается чисто, прогресс читается из памяти телефона */
const run=(opt,stop)=>{
const $=i=>document.getElementById(i), R=a=>a[Math.random()*a.length|0], N=(a,b)=>a+(Math.random()*(b-a+1)|0);
const mixUp=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=N(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}, some=(a,n)=>mixUp(a).slice(0,n);
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const gl=n=>pl(n,'стакан','стакана','стаканов');
const beep=f=>Zvuk.tap(f), yes=Zvuk.yes, no=Zvuk.no;
const later=(f,ms)=>{const t=setTimeout(f,ms);stop.signal.addEventListener('abort',()=>clearTimeout(t),{once:true})};

/* ---------- продукты: 48×48, свет слева сверху ---------- */
const GR={
c:{n:'Зерновые',j:'Дают энергию',c:'#a8690a',what:'углеводов. Они дают энергию'},
b:{n:'Белковые',j:'Помогают расти',c:'#1d7f9f',what:'белков. Они помогают расти'},
v:{n:'Овощи и фрукты',j:'Укрепляют защиту',c:'#2f7d3b',what:'витаминов и минералов. Они укрепляют защиту организма'},
s:{n:'Понемногу',j:'Много сахара, жира или соли',c:'#d92b57',what:'сахара, жира или соли'}};
const F={
lep:['Лепёшка','c','<circle cx="24" cy="25" r="20" fill="#c97f35"/><circle cx="23" cy="24" r="18" fill="#eab765"/><circle cx="24" cy="25" r="9" fill="#d79a4a"/><g fill="#8a5423"><circle cx="21" cy="22" r="1.500"/><circle cx="27" cy="22" r="1.500"/><circle cx="24" cy="26" r="1.500"/><circle cx="20" cy="28" r="1.500"/><circle cx="28" cy="28" r="1.500"/></g>'],
hl:['Хлеб','c','<path d="M8 20q-4-12 10-12h14q14 0 9 12v18q0 4-4 4h-25q-4 0-4-4z" fill="#b5713a"/><path d="M11 20q-4-9 7-9h12q11 0 7 9v17q0 2-2 2h-22q-2 0-2-2z" fill="#f6d9a6"/>'],
ris:['Рис','c','<path d="M8 25q4-17 16-17t16 17z" fill="#fff"/><g fill="#d9dfe2"><ellipse cx="19" cy="17" rx="3" ry="1.500"/><ellipse cx="28" cy="15" rx="3" ry="1.500"/><ellipse cx="25" cy="21" rx="3" ry="1.500"/><ellipse cx="33" cy="21" rx="3" ry="1.500"/><ellipse cx="14" cy="22" rx="3" ry="1.500"/></g><path d="M4 25h40q-2 17-20 17t-20-17z" fill="#2f9fc4"/><path d="M30 25h14q-2 17-20 17q10-4 6-17z" fill="#1d7f9f"/>'],
mak:['Макароны','c','<g fill="none" stroke-linecap="round" stroke-width="8"><path d="M9 32q2-18 15-20" stroke="#d79a2c"/><path d="M24 40q-2-14 14-22" stroke="#ffc438"/><path d="M12 18q14 0 20 16" stroke="#f0b02a"/></g>'],
kas:['Овсяная каша','c','<ellipse cx="24" cy="22" rx="19" ry="7" fill="#f2dfb8"/><g fill="#cfae74"><circle cx="17" cy="21" r="2"/><circle cx="25" cy="24" r="2"/><circle cx="31" cy="20" r="2"/></g><path d="M4 22q20 12 40 0q-1 20-20 20t-20-20z" fill="#d97a4a"/>'],
mol:['Молоко','b','<path d="M12 8h24l-3 34h-18z" fill="#d6eaf0"/><path d="M13.500 17h21l-2 24h-17z" fill="#fff"/><path d="M28 17h6.500l-2 24h-8q4-10 3.500-24z" fill="#e3e9ec"/>'],
syr:['Сыр','b','<path d="M5 28l28-17q10 3 10 13v3z" fill="#ffd968"/><path d="M5 28h38v12h-38z" fill="#f0b02a"/><g fill="#c98a14"><circle cx="15" cy="34" r="3"/><circle cx="29" cy="35" r="2.500"/><ellipse cx="30" cy="20" rx="4" ry="2.500"/></g>'],
yai:['Яйцо','b','<ellipse cx="24" cy="26" rx="20" ry="16" fill="#d6e2e6"/><ellipse cx="23" cy="24" rx="19" ry="15" fill="#fff"/><circle cx="24" cy="24" r="8" fill="#f5a623"/><circle cx="22" cy="21" r="2.500" fill="#ffe08a"/>'],
kur:['Курица','b','<path d="M30 26l10 12" stroke="#fff4e0" stroke-width="6" stroke-linecap="round"/><circle cx="41" cy="37" r="4" fill="#fff4e0"/><circle cx="38" cy="41" r="4" fill="#fff4e0"/><path d="M8 12q12-12 24 2q8 14-3 18q-12 4-20-6q-6-8-1-14z" fill="#b8652c"/><path d="M11 13q8-8 16 0q-10-1-17 8q-2-4 1-8z" fill="#dc8f4e"/>'],
ryb:['Рыба','b','<path d="M34 24l11-10v20z" fill="#4d8ba0"/><path d="M3 24q15-19 34 0q-19 19-34 0z" fill="#6fb3c8"/><path d="M6 27q14 12 28 0q-14 5-28 0z" fill="#d8eef3"/><circle cx="12" cy="22" r="2" fill="#15323a"/>'],
yab:['Яблоко','v','<path d="M24 14q-18-8-19 11q2 19 14 18q5-2 10 0q12 1 14-18q-1-19-19-11z" fill="#d92b57"/><path d="M10 20q2-7 9-6" stroke="#ff9db2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 14v-8" stroke="#7a4326" stroke-width="3"/><path d="M25 9q8-8 13-3q-5 7-13 3z" fill="#5fbf5a"/>'],
mor:['Морковь','v','<path d="M31 13q8 5 4 10q-10 16-28 21q3-18 15-30q4-4 9-1z" fill="#f08a3b"/><path d="M19 24l6 5M13 32l5 4" stroke="#c0621c" stroke-width="2"/><path d="M31 15q-2-10 4-12q2 5-1 11q6-7 11-5q0 6-12 8z" fill="#4c9a4a"/>'],
ogu:['Огурец','v','<path d="M7 34q-2-6 5-10l17-14q9-5 12 1q3 6-4 12l-17 14q-9 5-13-3z" fill="#4c9a4a"/><path d="M12 28l19-15" stroke="#8fd07f" stroke-width="3" stroke-linecap="round"/><g fill="#2f6f35"><circle cx="21" cy="30" r="1.500"/><circle cx="29" cy="24" r="1.500"/><circle cx="35" cy="18" r="1.500"/></g>'],
pom:['Помидор','v','<ellipse cx="24" cy="27" rx="19" ry="16" fill="#e2432f"/><path d="M11 24q3-8 11-8" stroke="#ff9a86" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M24 14l-9-4 6 6-6 4 9-2 9 2-6-4 6-6z" fill="#3f8a42"/>'],
vin:['Виноград','v','<path d="M24 12v-8q6-2 9 1" stroke="#7a4326" stroke-width="3" fill="none"/><g fill="#7b55b0"><circle cx="13" cy="16" r="6"/><circle cx="24" cy="15" r="6"/><circle cx="35" cy="16" r="6"/><circle cx="18" cy="25" r="6"/><circle cx="30" cy="25" r="6"/><circle cx="24" cy="34" r="6"/></g><g fill="#c7aee6"><circle cx="11" cy="14" r="1.700"/><circle cx="22" cy="13" r="1.700"/><circle cx="33" cy="14" r="1.700"/><circle cx="16" cy="23" r="1.700"/><circle cx="28" cy="23" r="1.700"/></g>'],
kon:['Конфеты','s','<path d="M15 24l-12-9v18zM33 24l12-9v18z" fill="#f59ab3"/><circle cx="24" cy="24" r="12" fill="#d92b57"/><path d="M15 17q12 2 14 18M22 12q12 6 13 15" stroke="#fff" stroke-width="3" fill="none"/>'],
tor:['Пирожное','s','<path d="M10 27h28l-4 16h-20z" fill="#c98350"/><path d="M16 27l2 16M24 27v16M32 27l-2 16" stroke="#96592f" stroke-width="2"/><path d="M7 28q-2-8 6-9q2-10 11-10t11 10q8 1 6 9z" fill="#ffd3df"/><circle cx="24" cy="8" r="5" fill="#d92b57"/>'],
mrz:['Мороженое','s','<path d="M13 22h22l-11 23z" fill="#d9964a"/><path d="M17 27l10 10M31 27l-10 10" stroke="#a8693a" stroke-width="2"/><circle cx="17" cy="18" r="8" fill="#ffd3df"/><circle cx="31" cy="18" r="8" fill="#fff1cf"/><circle cx="24" cy="11" r="8" fill="#a9682f"/>'],
chi:['Чипсы','s','<path d="M10 7h28l-3 36h-22z" fill="#f0b02a"/><path d="M10 7h28l-.5 6h-27z" fill="#d92b57"/><ellipse cx="24" cy="28" rx="9" ry="7" fill="#ffe9a8"/><path d="M17 27q7-5 14 1" stroke="#d79a2c" stroke-width="2" fill="none"/>'],
gaz:['Газировка','s','<path d="M20 4h8v8q8 5 7 13l-1 17q0 2-3 2h-14q-3 0-3-2l-1-17q-1-8 7-13z" fill="#a9682f"/><path d="M19 3h10v5h-10z" fill="#d92b57"/><path d="M13 24h22v11h-21.500z" fill="#fff1cf"/><circle cx="24" cy="29" r="3" fill="#d92b57"/>']};
const SW={kon:'Конфеты: почти один сахар.',tor:'Пирожное: много сахара и жира.',mrz:'Мороженое: в нём есть молоко, но много сахара и жира.',chi:'Чипсы: много жира и соли.',gaz:'Газировка: в ней растворено много сахара.'};
const KEYS=g=>Object.keys(F).filter(k=>F[k][1]==g);
const ic=(k,s=48)=>`<svg class="ic" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${F[k][2]}</svg>`;
const why=k=>F[k][1]=='s'?SW[k]+' Таким продуктам место на полке «Понемногу».':`${F[k][0]}: здесь много ${GR[F[k][1]].what}.`;

/* ---------- органы ---------- */
const O={
rot:['Рот','зубы измельчают пищу, а слюна смачивает её и начинает расщеплять сложные углеводы','Начало пути'],
glo:['Глотка','это развилка: комочек пищи идёт в пищевод, а воздух в гортань'],
pis:['Пищевод','по этой трубке комочек пищи попадает в желудок'],
zel:['Желудок','его стенки сжимаются и перемешивают пищу с пищеварительным соком'],
ton:['Тонкий кишечник','здесь пищеварение завершается, а питательные вещества проходят через стенки в кровь'],
tol:['Толстый кишечник','сюда попадает непереваренное, а вода и некоторые минералы уходят отсюда в кровь']};
const WAY=Object.keys(O);
const ODD={gor:['Гортань','по гортани идёт воздух. Еде туда нельзя'],leg:['Лёгкие','лёгкие заняты воздухом, пища через них не идёт'],ser:['Сердце','сердце гонит кровь. Кусочки пищи в него не попадают']};
/* человек с органами. Подписи по бокам крупные, чтобы попасть пальцем */
const SHAPE={
rot:'<ellipse cx="170" cy="50" rx="13" ry="7"/>',
glo:'<path d="M164 58h12v22h-12z"/>',
pis:'<path d="M165 82h10v50q0 10 8 14l-6 8q-12-6-12-20z"/>',
zel:'<path d="M178 145q6 6 12 0q24-10 28 12q2 30-26 36q-18 4-24-6q18 0 18-16q-2-10-14-16z"/>',
ton:'<path d="M147 226h42q8 0 8 7t-8 7h-36q-8 0-8 7t8 7h38q8 0 8 7" fill="none" class="tube" stroke-width="9"/>',
tol:'<path d="M127 268v-52q0-8 8-8h72q8 0 8 8v44q0 12-14 14t-30 14" fill="none" class="tube" stroke-width="13"/>'};
const TAG={rot:[4,28,100,44,'Рот',157,50],glo:[236,46,100,44,'Глотка',176,68],pis:[4,92,100,44,'Пищевод',166,114],zel:[236,142,100,44,'Желудок',212,164],ton:[236,218,100,50,'Тонкий кишечник',196,247],tol:[4,206,100,50,'Толстый кишечник',122,232]};
const man=(on,live,done=[])=>`<svg class="man" viewBox="0 0 340 318" ${live?'':'aria-hidden="true"'}><path d="M170 6q32 0 32 36q0 24-14 34v12q46 4 58 30v200h-152v-200q12-26 58-30v-12q-14-10-14-34q0-36 32-36z" fill="#f3cfae"/><path d="M188 88q46 4 58 30v200h-20v-180q-6-34-38-50z" fill="#e3b48d"/><circle cx="159" cy="34" r="3" fill="#15323a"/><circle cx="181" cy="34" r="3" fill="#15323a"/>
${WAY.map(k=>{const t=TAG[k],w=t[4].split(' ');return`<g ${live?`data-g="${k}" role="button" tabindex="0" aria-label="${t[4]}"`:''} class="org ${on==k?'on':''} ${done.includes(k)?'ok':''}"><path d="M${t[0]<100?t[0]+t[2]:t[0]} ${t[1]+t[3]/2}L${t[5]} ${t[6]}" stroke="#8a7a62" stroke-width="1.500"/><g class="sh">${SHAPE[k]}</g><rect x="${t[0]}" y="${t[1]}" width="${t[2]}" height="${t[3]}" rx="13"/><text x="${t[0]+t[2]/2}" y="${t[1]+t[3]/2+(w.length>1?-3:5)}">${w.length>1?`${w[0]}<tspan x="${t[0]+t[2]/2}" dy="16">${w[1]}</tspan>`:w[0]}</text></g>`}).join('')}</svg>`;

/* ---------- сцена ---------- */
const face=(x,y,happy)=>`<circle cx="${x-11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-10}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+10}" cy="${y+1}" r="3" fill="#15323a"/><path d="M${x-8} ${y+(happy?12:17)}q8 ${happy?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`;
const CAT=`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M44 232q-6-50 16-60l14 20 14-20q22 10 16 60z" fill="#fff"/><path d="M88 172q22 10 16 60h-18q8-30 2-60z" fill="#d6e2e6"/><path d="M62 158h24v20h-24z" fill="#3d3a4c"/><path d="M62 176l12 18 12-18z" fill="#3d3a4c"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,136,true)}<path d="M70 143h8l-4 5z" fill="#f2a3b3"/><path d="M50 146l-18-3M50 151l-17 4M98 146l18-3M98 151l17 4" stroke="#d9d3e6" stroke-width="1.600" stroke-linecap="round"/><path d="M42 119q32-10 64 0" fill="none" stroke="#7a4326" stroke-width="5"/><g fill="#7ad4ee" stroke="#ffc438" stroke-width="4"><circle cx="61" cy="115" r="10"/><circle cx="87" cy="115" r="10"/></g>`;
const WHO={
fox:h=>`<path d="M368 226q42-6 34-52q-22 4-26 24z" fill="#e8742c"/><path d="M402 174q-14 2-20 12q12 4 18 12z" fill="#fff"/><path d="M304 232q-6-58 34-62q40 4 34 62z" fill="#e8742c"/><path d="M356 178q20 12 16 54h-16q6-30 0-54z" fill="#b9521a"/><path d="M322 232q-2-42 16-46q18 4 16 46z" fill="#fff4e6"/><path d="M308 128l-8-36 26 20zM368 128l8-36-26 20z" fill="#e8742c"/><path d="M309 116l-4-14 11 9zM367 116l4-14-11 9z" fill="#5d2f1a"/><path d="M302 130q6-26 36-26t36 26q-4 34-36 40q-32-6-36-40z" fill="#f08a3b"/><path d="M302 130q18 0 28 16l8 24q-32-6-36-40zM374 130q-18 0-28 16l-8 24q32-6 36-40z" fill="#fff4e6"/>${face(338,132,h)}<ellipse cx="338" cy="142" rx="5" ry="4" fill="#15323a"/>${h?'':'<path d="M320 123l12-4M356 123l-12-4" stroke="#5d2f1a" stroke-width="3" stroke-linecap="round"/>'}`,
crumb:h=>`<path d="M322 214v20M354 214v20" stroke="#8a5423" stroke-width="7" stroke-linecap="round"/><path d="M298 176q-6-26 16-34q8-22 30-14q26-4 32 20q14 16 2 38q-4 28-36 28q-34 6-40-16q-10-8-4-22z" fill="#b8742f"/><path d="M302 174q-6-22 15-30q8-20 28-12q18-2 24 12q-10 50-60 52q-8-8-7-22z" fill="#eab765"/><g fill="#c98a45"><circle cx="312" cy="190" r="4"/><circle cx="364" cy="186" r="5"/><circle cx="322" cy="144" r="3"/></g>${face(338,162,true)}<path d="M306 138q30-34 64-2" fill="none" stroke="#d92b57" stroke-width="7" stroke-linecap="round"/><circle cx="339" cy="120" r="8" fill="#ffc438"/>`,
hen:h=>`<path d="M326 220v16M350 220v16" stroke="#e08a1c" stroke-width="5" stroke-linecap="round"/><path d="M292 178q-8-24 8-32q2 18 18 22h20v-30h24q18 34 10 58q-8 28-36 28q-34 0-44-46z" fill="#fff4e6"/><path d="M360 160q16 28 12 40q-8 26-36 24q28-10 24-64z" fill="#dccbb0"/><path d="M312 184q14 22 34 6q-12-16-34-6z" fill="#dccbb0"/><path d="M322 100q4-14 12-4q6-14 12 0q10-6 10 8z" fill="#d92b57"/><ellipse cx="340" cy="126" rx="26" ry="25" fill="#fff4e6"/><circle cx="331" cy="122" r="5" fill="#fff"/><circle cx="331" cy="122" r="3" fill="#15323a"/><circle cx="351" cy="122" r="3" fill="#15323a"/><path d="M334 130h14l-7 11z" fill="#f0a020"/><path d="M337 142q4 10 8 0z" fill="#d92b57"/>`,
sugar:h=>`<path d="M334 200h8l-2 40h-4z" fill="#fff4e6"/><path d="M296 180q-20-20 2-38q-8-34 26-40q22-24 44 0q32 4 26 38q20 20-2 40q-8 26-40 22q-46 8-56-22z" fill="${h?'#ffd9e4':'#f27a9f'}"/><path d="M312 196q48 14 74-14M304 122q28-24 60-10M382 122q14 14 4 30" fill="none" stroke="${h?'#fff':'#ffb3c8'}" stroke-width="6" stroke-linecap="round"/>${face(342,146,h)}${h?'':'<path d="M324 134l14 6M360 134l-14 6" stroke="#8c1f42" stroke-width="4" stroke-linecap="round"/>'}`,
mess:h=>`<path d="M298 200q-26 10-20 28M380 200q26 6 22 28" fill="none" stroke="#5c3f86" stroke-width="6" stroke-linecap="round"/><circle cx="340" cy="172" r="54" fill="${h?'#a99bd0':'#7b55b0'}"/><path d="M340 118a54 54 0 0 1 0 108q34-50 0-108z" fill="#5c3f86" opacity=".45"/><path d="M290 156q50-34 98-6M288 180q50 30 104-4M310 128q-20 46 12 92M366 126q28 44-8 94M300 206q40-20 78 2" fill="none" stroke="#c7aee6" stroke-width="4" stroke-linecap="round"/><ellipse cx="340" cy="164" rx="27" ry="24" fill="${h?'#a99bd0':'#7b55b0'}"/>${face(340,160,h)}`};
let th=0,view={who:'fox',happy:false,org:''};
const put=h=>{const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',h)};
const add=(h,ms)=>{const d=document.createElement('div');d.className='fx';d.innerHTML=h;$('scene').append(d);later(()=>d.remove(),ms)};
const party=n=>add(Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join(''),2200);
const DOT={rot:[200,60],glo:[200,78],pis:[200,98],zel:[214,120],ton:[200,152],tol:[180,152]};
/* в середине: тарелка с едой (урок 1) или экран с путём Крошки (урок 2) */
const middle=()=>{if(th==0)return`<ellipse cx="200" cy="222" rx="62" ry="13" fill="#c9d8dc"/><ellipse cx="200" cy="218" rx="62" ry="12" fill="#fff"/><ellipse cx="200" cy="218" rx="46" ry="7" fill="#e3ecee"/>${['lep','yab','yai'].map((k,i)=>`<g transform="translate(${142+i*36} ${[176,170,178][i]})">${F[k][2]}</g>`).join('')}`;
const d=DOT[view.org];return`<path d="M184 196h32v34h-32z" fill="#2b3338"/><path d="M164 226h72v8h-72z" fill="#48545a"/><rect x="142" y="36" width="116" height="164" rx="18" fill="#2b3338"/><rect x="150" y="44" width="100" height="148" rx="12" fill="#0f4550"/><g fill="#5cc3cd" opacity=".55"><circle cx="200" cy="64" r="14"/><path d="M192 74h16v10q24 2 28 16v84h-72v-84q4-14 28-16z"/></g><g fill="none" stroke="#ffb09b" stroke-width="4" stroke-linecap="round"><path d="M200 66v40q4 4 10 2q12 0 8 14q-6 10-16 8v8"/><path d="M190 144h20q5 4 0 8h-20q-5 4 0 8h20"/><path d="M180 172v-38h42v34l-22 10"/></g>${d?`<circle cx="${d[0]}" cy="${d[1]}" r="12" fill="#ffc438" opacity=".35" class="pulse"/><circle cx="${d[0]}" cy="${d[1]}" r="6" fill="#ffc438"/>`:''}`};
function scene(o={}){Object.assign(view,o);
const jar=(x,c,s)=>`<g transform="translate(${x} 0)"><rect x="5" y="24" width="22" height="6" rx="2" fill="#7a4326"/><rect x="2" y="30" width="28" height="36" rx="6" fill="#dff3f6"/><path d="M2 46h28v14q0 6-6 6h-16q-6 0-6-6z" fill="${c}"/><path d="M21 46h9v14q0 6-6 6h-6q4-8 3-20z" fill="${s}"/></g>`;
put(`<svg data-m="lab" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="sg" x2="0" y2="1"><stop stop-color="#bfe9f2"/><stop offset="1" stop-color="#eaf7e0"/></linearGradient></defs>
<path d="M-600-600h1600v900h-1600z" fill="#1f8a78"/><path d="M-600 200h1600v100h-1600z" fill="#156357"/>
<rect x="22" y="14" width="96" height="84" rx="12" fill="#fffaf1"/><rect x="29" y="21" width="82" height="70" rx="7" fill="url(#sg)"/><path d="M29 78q20-18 40-6q20-16 42 0v12q0 7-7 7h-68q-7 0-7-7z" fill="#6bb26a"/><path d="M68 21h5v70h-5z" fill="#fffaf1"/>
<path d="M276 66h116v7h-116z" fill="#c07a4a"/>${jar(282,'#ffc438','#d79a2c')}${jar(318,'#d92b57','#a81d42')}${jar(354,'#7ad4ee','#4fa9c6')}
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#b98a5a"/><path d="M-600 228h1600v7h-1600z" fill="#dcb07e"/>${middle()}</svg>`)}

/* ---------- задания: продукты, числа и порядок каждый раз новые ---------- */
const food=k=>({i:k,n:F[k][0],k:F[k][1],w:why(k)});
const BIN=g=>({k:g,n:GR[g].n,s:GR[g].j,c:GR[g].c});
const boss=(g,n)=>()=>({...g(),boss:n});
const JOB={
c:['Завтра матч','Лисёнку нужна энергия надолго. Выбери все продукты, <b>богатые углеводами</b>.'],
b:['Лисёнок растёт','Для роста нужны белки. Выбери все продукты, <b>богатые белком</b>.'],
v:['Вокруг все чихают','Лисёнок хочет укрепить защиту. Выбери продукты, <b>богатые витаминами и минералами</b>.']};
const G1={
sort(){return{sk:'group',t:'sort',items:mixUp([...some(KEYS('c'),1),...some(KEYS('b'),2),...some(KEYS('v'),1),...some(KEYS('s'),2)]).map(food),bins:['c','b','v','s'].map(BIN),who:'fox',h:'Наведи порядок в кладовой',x:'Появилась четвёртая полка: для продуктов, которых нужно немного.',why:'Каждая полка делает своё дело. Поэтому нужны разные продукты.'}},
job(g=R(['c','b','v'])){const a=N(2,3);return{sk:'job',t:'sel',ok:[g],items:mixUp([...some(KEYS(g),a),...some(['c','b','v'].filter(x=>x!=g).flatMap(k=>some(KEYS(k),2)),5-a),R(KEYS('s'))]),who:'fox',h:JOB[g][0],x:JOB[g][1]}},
job2(){const [a,b]=R([['c','b'],['c','v'],['b','v']]),o=['c','b','v'].find(x=>x!=a&&x!=b);return{sk:'job',t:'sel',ok:[a,b],items:mixUp([...some(KEYS(a),2),...some(KEYS(b),2),R(KEYS(o)),R(KEYS('s'))]),who:'sugar',h:'Два дела сразу',x:`Лисёнку нужны продукты, которые <b>${GR[a].j.toLowerCase()}</b>, и продукты, которые <b>${GR[b].j.toLowerCase()}</b>. Выбери все.`}},
water(){const k=N(1,4);return{sk:'water',t:'water',k,who:'fox',h:'Не забудь про воду',x:`В день нужно от <b>6 до 8 стаканов</b> воды. Лисёнок выпил ${gl(k)}. Налей, сколько ещё нужно до вечера.`}},
gap(){const m=R(['c','b','v']),o=['c','b','v'].filter(x=>x!=m),on=[...some(KEYS(o[0]),1),...some(KEYS(o[1]),1)],r=o.map(g=>R(KEYS(g).filter(k=>!on.includes(k))));return{sk:'plate',t:'gap',m,on,opts:mixUp([R(KEYS(m)),...r,R(KEYS('s'))]),who:'fox',h:'Чего не хватает?',x:'На тарелке уже есть еда двух групп. Добавь один продукт, чтобы были все три.'}},
chart(){let a;do{a=Array.from({length:12},()=>N(1,3))}while([1,2,3].some(v=>{const n=a.filter(x=>x==v).length;return n<2||n>6}));return{sk:'chart',t:'chart',a,who:'fox',h:'Опрос про сладкое',x:'12 лисят ответили, сколько раз в день едят сладкое. Построй столбики по ответам.'}},
plate(){return{sk:'plate',t:'plate',pre:R([['c','b'],['c','c'],['v','b'],['c','v']]),who:'fox',h:'Собери обед',x:'На тарелке 8 мест, два уже заняты. Заполни остальные.'}},
plate2(){return{sk:'plate',t:'plate',pre:R([['s','c','b'],['s','b','b'],['s','c','c']]),who:'sugar',h:'Вихрь подбросил сладкое',x:'Одно место уже занято сладким, и убрать его нельзя. Собери тарелку так, чтобы она осталась разумной.'}},
label(){const nm=mixUp([['Лимонад «Молния»','#f0b02a'],['Холодный чай «Листик»','#4c9a4a'],['Напиток «Закат»','#d92b57'],['Морс «Тучка»','#7b55b0']]).slice(0,3);let p,s;do{p=nm.map(([n,c])=>({n,c,per:N(4,11),vol:R([200,300,500])}));p.forEach(x=>x.all=x.per*x.vol/100);s=[...p].sort((a,b)=>b.all-a.all)}while(s[0].all-s[1].all<6||new Set(p.map(x=>x.per)).size<3||s[0].per==Math.max(...p.map(x=>x.per)));return{sk:'label',t:'label',p,who:'sugar',h:'Где сахар спрятался?',x:'Спереди всё красиво. Поверни бутылки и найди ту, где сахара <b>больше всего во всей бутылке</b>.'}}};
const CL={
rot:['Зубы измельчают пищу','Слюна начинает расщеплять сложные углеводы','Язык лепит из пищи гладкий комочек'],
glo:['Здесь развилка: воздуху в одну сторону, пище в другую','Комочек только что покинул рот и сейчас попадёт в пищевод'],
pis:['Крошка едет по трубке прямо в желудок','Глотка позади, желудок ещё впереди'],
zel:['Стенки сжимаются и мешают пищу с соком','Отсюда частично переваренная пища уйдёт в тонкий кишечник'],
ton:['Питательные вещества проходят через стенки в кровь','Здесь пищеварение завершается'],
tol:['Сюда приходит то, что не переварилось','Из непереваренных остатков вода уходит в кровь']};
const clue=ks=>ks.map(k=>[k,R(CL[k])]);
const it=(n,k,w,s)=>({n,k,w,s});
const FORK=[it('Вдох через нос','g','Это воздух. Его путь в гортань и дальше в лёгкие.'),it('Воздух при зевке','g','Зевок тоже вдох. Воздух идёт в гортань.'),it('Глубокий вдох перед прыжком','g','Это воздух, ему нужно в гортань.'),it('Воздух, чтобы запеть','g','Воздух идёт в гортань и дальше в лёгкие.')],
EAT=[it('Комочек лепёшки','p','Это пища. Её путь в пищевод и дальше в желудок.'),it('Глоток воды','p','Питьё идёт туда же, куда пища: в пищевод.'),it('Кусочек яблока','p','Это пища, ей нужно в пищевод.'),it('Глоток молока','p','Питьё идёт в пищевод, а не в гортань.')];
const INB=[it('Простые сахара из лепёшки','k','Углевод уже расщеплён до простых веществ, они проходят через стенку.'),it('Белок сыра, расщеплённый соком','k','Крупный белок уже разделился на мелкие части, они проходят в кровь.'),it('Витамины из яблока','k','Витамины и так мелкие, стенка их пропускает.'),it('Простые вещества из каши','k','Сложное уже стало простым, значит, пройдёт в кровь.')],
ON=[it('Волокна яблочной кожуры','d','Наши соки не расщепляют эти волокна. Они идут дальше.'),it('Оболочка кукурузного зерна','d','Она почти не переваривается, поэтому идёт дальше.'),it('Косточка винограда','d','Твёрдая косточка не расщепилась. Крупное через стенку не пройдёт.'),it('Волокна моркови','d','Волокна не расщепились, их путь в толстый кишечник.')];
const MOD=[[it('Тёрка измельчает картофель','a','Тёрка режет еду на мелкие кусочки. Во рту это делают зубы.'),it('Вилка разминает морковь','a','Вилка превращает кусок в мелкие кусочки. Во рту это делают зубы.')],
[it('Лимонный сок в пакете','s','Сок в модели льют в пакет. Пакет здесь желудок, а сок в нём: пищеварительный.')],
[it('Пакет, который сжимают и трясут','z','Пакет сжимается и перемешивает кашицу, как стенки желудка.')],
[it('Носок, через который сочится жидкость','t','Жидкость проходит сквозь ткань, как питательные вещества сквозь стенку тонкого кишечника.')]];
const BOTH=[it('Пищевод','o','Пищевод есть и у кошки, и у курицы.','трубка ко входу в желудок'),it('Тонкий кишечник','o','Питательные вещества уходят в кровь и у кошки, и у курицы.','отсюда питательные вещества уходят в кровь'),it('Толстый кишечник','o','Он есть у обеих.','сюда идёт непереваренное')],
HEN=[it('Зоб','h','Зоб есть у курицы. Кошка жуёт зубами, и такой мешочек ей не нужен.','мешочек, где зерно хранится и размокает'),it('Клюв','h','У кошки вместо клюва рот с зубами.','им удобно клевать зерно'),it('Мускулистый желудок','h','У курицы нет зубов, поэтому зерно перетирает этот желудок. Помогают проглоченные камешки.','перетирает зерно вместо зубов')];
const G2={
organ(){return{sk:'organ',t:'body',q:clue(some(WAY,2)),who:'crumb',h:'Где сейчас Крошка?',x:'Приборы передают подсказку. Нажми на нужный орган.'}},
log(){return{sk:'organ',t:'body',q:clue(some(WAY,3)),who:'mess',h:'Три сигнала подряд',x:'Кавардак заглушил приборы. Определи орган по каждому сигналу.'}},
path(){return{sk:'path',t:'path',odd:R(Object.keys(ODD)),o:0,who:'crumb',h:'Проложи маршрут',x:'Нажимай на органы по порядку, от первого до последнего. Один здесь лишний.'}},
swap(){let i,j;do{i=N(0,5);j=N(0,5)}while(i>=j);const o=[...WAY];[o[i],o[j]]=[o[j],o[i]];return{sk:'path',t:'swap',o,who:'mess',h:'Кавардак поменял два органа',x:'Найди два органа не на своих местах. Нажми на один, потом на другой: они поменяются.'}},
gate(){return{sk:'gate',t:'sort',items:mixUp([...some(FORK,N(2,3)),...some(EAT,3)]),bins:[{k:'g',n:'Гортань',s:'к лёгким',c:'#1d7f9f'},{k:'p',n:'Пищевод',s:'к желудку',c:'#a8690a'}],who:'crumb',org:'glo',h:'Регулировщик в глотке',x:'В глотке путь раздваивается. Отправляй каждого в свою сторону.',why:'Воздух и пища проходят через глотку, потом расходятся. Поэтому за едой лучше не болтать и не смеяться: кусочек может попасть не туда.'}},
blood(){return{sk:'blood',t:'sort',items:mixUp([...some(INB,3),...some(ON,2)]),bins:[{k:'k',n:'В кровь',s:'через стенку',c:'#c2264d'},{k:'d',n:'Дальше',s:'в толстый кишечник',c:'#8a5a2c'}],who:'crumb',org:'ton',h:'Кто пройдёт в кровь?',x:'Стенка тонкого кишечника пропускает только простые вещества.',why:'Простое прошло в кровь, а волокна и оболочки отправились в толстый кишечник.'}},
model(){return{sk:'model',t:'sort',items:mixUp(MOD.map(R)),bins:mixUp([{k:'a',n:'Зубы',c:'#1d7f9f'},{k:'s',n:'Сок желудка',c:'#a8690a'},{k:'z',n:'Желудок',c:'#c2264d'},{k:'t',n:'Тонкий кишечник',c:'#2f7d3b'}]),who:'crumb',org:'zel',h:'Кухонная модель',x:'Кот показал пищеварение на кухне: измельчил овощи, смешал в пакете с соком лимона и выжал через носок. Что на что похоже?',why:'Модель похожа на настоящее в главном, но не во всём: живой желудок сам делает сок.'}},
zoo(){return{sk:'zoo',t:'sort',items:mixUp([...some(BOTH,2),...HEN]),bins:[{k:'o',n:'У обеих',s:'у кошки и у курицы',c:'#1d7f9f'},{k:'h',n:'Только у курицы',s:'',c:'#a8690a'}],who:'hen',h:'Курица и кошка',x:'Путь пищи у них похож, но у курицы нет зубов. Разложи органы.',why:'Главная часть пути одинаковая. Отличия помогают курице справляться с зерном без зубов.'}}};
const LESSON1=[
()=>({t:'say',who:'fox',h:'Лисёнок зевает на тренировке',x:'На завтрак были только конфеты, и к середине игры силы кончились. Кот-лаборант хочет собрать ему хорошую тарелку. Поможешь?',btn:'Помочь'}),
()=>({t:'scan',items:mixUp(['c','b','v','s'].map(g=>R(KEYS(g)))),who:'fox',h:'Что внутри?',x:'Нажми на каждый продукт. Лупа покажет, чем он полезен.'}),
()=>({t:'sort',items:mixUp(['c','b','v'].flatMap(g=>some(KEYS(g),2))).map(food),bins:['c','b','v'].map(BIN),who:'fox',h:'Три полки',x:'Разложи продукты. Нажми на полку, которая подходит.',why:'Энергия, рост и защита: у каждой полки своё дело.'}),
()=>({t:'plate',pre:[],who:'fox',h:'Первая тарелка',x:'На тарелке 8 мест. Больше всего овощей и фруктов, затем зерновые и немного белкового.'}),
()=>({t:'rule1',who:'fox'}),
G1.sort,()=>G1.job(),G1.water,G1.gap,G1.chart,G1.plate,
()=>({t:'say',who:'sugar',h:'Прилетел Сладкий Вихрь!',x:'Он прячет сахар там, где его не ждут. Три верных ответа, и он утихнет.',btn:'Остановить Вихря'}),
boss(G1.label,3),boss(G1.job2,2),boss(G1.plate2,1),
()=>({t:'end',who:'sugar'})];
const LESSON2=[
()=>({t:'say',who:'crumb',org:'rot',h:'Куда девается завтрак?',x:'Крошка от лепёшки надела шлем и отправляется в путь по организму. Мы следим за ней на экране. Поехали?',btn:'В путь'}),
()=>({t:'work',org:'rot',need:[N(3,4),N(2,3)],tools:['Жевать','Слюна'],say:['Комок ещё крупный','Зубам нужно поработать подольше: большой кусок трудно глотать.','Комок сухой','Добавь слюны. Она смачивает пищу и начинает расщеплять сложные углеводы.'],btn:'Проглотить',who:'crumb',h:'Остановка первая: рот',x:'Измельчи кусок зубами и смочи слюной.',why:'Зубы измельчили, слюна смочила. Гладкий комочек уходит через глотку в пищевод, а оттуда в желудок.'}),
()=>({t:'work',org:'zel',need:[N(3,4),N(2,3)],tools:['Сжать стенки','Добавить сок'],say:['Плохо перемешано','Стенкам желудка нужно сжаться ещё.','Сока мало','Без пищеварительного сока сложные вещества не расщепляются.'],btn:'Открыть выход',who:'crumb',h:'Остановка вторая: желудок',x:'Преврати комочки в жидкую кашицу.',why:'Желудок сжимался и мешал пищу с соком. Частично переваренная пища идёт в тонкий кишечник.'}),
()=>({t:'absorb',org:'ton',who:'crumb',h:'Остановка третья: тонкий кишечник',x:'Стенка пропускает в кровь только мелкие частицы. Нажимай на них.'}),
()=>({t:'rule2',org:'rot',who:'crumb'}),
G2.organ,G2.path,G2.gate,G2.blood,G2.model,G2.zoo,
()=>({t:'say',who:'mess',h:'Явился Кавардак!',x:'Он перепутал маршрут и сигналы. Три верных ответа, и всё встанет на места.',btn:'Навести порядок'}),
boss(G2.swap,3),boss(()=>({...G2.blood(),who:'mess'}),2),boss(G2.log,1),
()=>({t:'end',who:'mess'})];
const SK={group:'Узнавать группы продуктов',job:'Подбирать еду для дела',plate:'Собирать разумную тарелку',water:'Следить за водой',chart:'Строить столбчатую диаграмму',label:'Читать этикетку',
organ:'Узнавать орган по работе',path:'Помнить путь пищи',gate:'Различать путь воздуха и пищи',blood:'Понимать, что уходит в кровь',model:'Понимать модель',zoo:'Сравнивать животных'};
const POOL={group:[G1.sort],job:[()=>G1.job('c'),()=>G1.job('b'),()=>G1.job('v')],plate:[G1.gap,G1.plate,G1.plate2],water:[G1.water],chart:[G1.chart],label:[G1.label],organ:[G2.organ,G2.log],path:[G2.path,G2.swap],gate:[G2.gate],blood:[G2.blood],model:[G2.model],zoo:[G2.zoo]};
const L=[
{n:INFO.les[0],d:'Рациональное питание',st:LESSON1,sk:INFO.sk[0],hp:n=>'Вихрь кружит, осталось: '+pl(n,'ответ','ответа','ответов'),end:['Вихрь утих!','Лисёнок с хорошей тарелкой доиграл матч до конца.']},
{n:INFO.les[1],d:'Пищеварительная система',st:LESSON2,sk:INFO.sk[1],hp:n=>'Кавардак держится: '+pl(n,'ответ','ответа','ответов'),end:['Маршрут открыт!','Кавардак распутался, а завтрак стал силой для нового дня.']}];
const SOON=[['Воздушная почта','Дыхательная система'],['Красная река','Кровеносная система']];

/* ---------- состояние ---------- */
const KEY='atlas-sci';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T,train=null,first=true,ti=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON, idx=()=>train?ti:S.i;
const open=c=>{train=null;A.c=c;if(c<0){save();return home()}th=c;S=A.L[c];LESSON=L[c].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;save();show()};
function home(){th=0;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'fox',happy:true,org:''});$('panel').scrollTop=0;
$('in').innerHTML='<h2>Глава «Пищеварительная система»</h2>'+L.map((l,i)=>{const p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520);open(+e.dataset.l)})}
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){T=list()[idx()]();first=true;$('dots').innerHTML=list().map((_,i)=>`<i class="${i<=idx()?'on':''}"></i>`).join('');
$('scene').className=/say|end|water/.test(T.t)?'':'sm';scene({who:T.who,happy:T.t=='end',org:T.org||''});$('panel').scrollTop=0;
const hp=T.boss?`<p class="known">${L[A.c].hp(T.boss)}</p>`:'';
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>${hp}`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
const seen=()=>later(()=>$('fb')?.scrollIntoView({block:'nearest',behavior:'smooth'}),0);
function fb(ok,head,txt){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?yes():no();if(ok)$('fb').append(btn('Дальше',next));seen()}
const hint=(h,t)=>fb(false,h,t), clear=()=>$('fb').innerHTML='';
const win=txt=>{mark(true);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt)};
const lose=(h,txt)=>{mark(false);fb(false,h,txt)};
const all=(q,f)=>$('w').querySelectorAll(q).forEach(f);

const UI={
say(){$('w').append(btn(T.btn,next))},

scan(){const got=new Set();$('w').innerHTML=`<div class="opts">${T.items.map(k=>`<button class="fd" data-o="${k}">${ic(k)}<span>${F[k][0]}</span></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const k=e.dataset.o,g=GR[F[k][1]];got.add(k);e.style.boxShadow=`inset 0 0 0 4px ${g.c}`;beep(400+60*got.size);$('fb').innerHTML=`<div class="fb ok"><b>${F[k][0]}</b>${F[k][1]=='s'?SW[k].split(': ')[1].replace(/^./,x=>x.toUpperCase())+' Такое едят понемногу.':`Здесь много ${g.what}.`}</div>`;if(got.size==4)$('fb').append(btn('Дальше',next));seen()})},

/* разложить по полкам: по одному предмету, ошибка объясняется сразу */
sort(){let n=0;const at={};const draw=()=>{const x=T.items[n];$('w').innerHTML=(x?`<div class="now">${x.i?ic(x.i,64):''}<div><small>${n+1} из ${T.items.length}</small><b>${x.n}</b>${x.s?`<span>${x.s}</span>`:''}</div></div>`:'')+`<div class="opts bins">${T.bins.map(b=>`<button data-b="${b.k}" style="background:${b.c}" ${x?'':'disabled'}><b>${b.n}</b>${b.s?`<span>${b.s}</span>`:''}<div class="got">${(at[b.k]||[]).map(y=>y.i?ic(y.i,26):'<i></i>').join('')}</div></button>`).join('')}</div>`;
all('[data-b]',e=>e.onclick=()=>{const b=e.dataset.b;if(b!=x.k)return lose(`«${x.n}» не сюда`,x.w);(at[b]??=[]).push(x);n++;clear();draw();if(n==T.items.length)return win(T.why);beep(380+50*n)})};draw()},

sel(){const on=new Set();$('w').innerHTML=`<div class="opts">${T.items.map(k=>`<button class="fd" data-o="${k}" aria-pressed="false">${ic(k)}<span>${F[k][0]}</span></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const k=e.dataset.o;on.has(k)?on.delete(k):on.add(k);e.classList.toggle('sel');e.setAttribute('aria-pressed',on.has(k));beep(440);clear()});
const c=btn('Готово',()=>{if(!on.size)return hint('Пока пусто','Нажми на продукты, которые подходят.');const bad=[...on].find(k=>!T.ok.includes(F[k][1]));
if(bad)return lose(`${F[bad][0]} не для этого`,F[bad][1]=='s'&&T.ok.includes('c')&&bad!='chi'?SW[bad]+' Сахар бодрит быстро, но ненадолго.':why(bad));
if(T.items.some(k=>T.ok.includes(F[k][1])&&!on.has(k)))return lose('Есть ещё','Выбранное верно, но подходит и другой продукт.');
c.remove();all('button',b=>b.disabled=true);win(T.ok.map(g=>`${GR[g].n}: здесь много ${GR[g].what}.`).join('<br>'))});$('w').append(c)},

water(){let v=0;const draw=d=>{const s=T.k+v;$('w').innerHTML=`<div class="gls">${Array.from({length:10},(_,i)=>`<i class="${i<T.k?'was':i<s?'new':''}"></i>`).join('')}</div><div class="jar"><b>Всего ${gl(s)}</b><div class="pm"><button data-d="-1" aria-label="Убрать стакан" ${d||!v?'disabled':''}>−</button><span>+${v}</span><button data-d="1" aria-label="Налить стакан" ${d||s>=10?'disabled':''}>+</button></div></div>`;
all('[data-d]',e=>e.onclick=()=>{v+=+e.dataset.d;+e.dataset.d>0?Zvuk.pour(v):beep(300);clear();draw()});if(!d)$('w').append(btn('Готово',()=>{const s=T.k+v;
if(s<6)return lose('Маловато',`${T.k} + ${v} = ${s}. До шести ещё ${gl(6-s)}.`);if(s>8)return lose('Больше, чем нужно',`${T.k} + ${v} = ${s}. В обычный день хватает 6–8 стаканов.`);
draw(1);win(`${T.k} + ${v} = ${s}. Пить лучше понемногу весь день, а не всё сразу.`)}))};draw()},

gap(){$('w').innerHTML=`<div class="dish">${T.on.map(k=>`<div>${ic(k)}<span>${F[k][0]}</span></div>`).join('')}<div class="q">?</div></div><div class="opts">${T.opts.map(k=>`<button class="fd" data-o="${k}">${ic(k)}<span>${F[k][0]}</span></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const k=e.dataset.o,g=F[k][1];if(g!=T.m)return lose(`${F[k][0]} не заполнит место`,g=='s'?SW[k]+' Нужной группы на тарелке так и не будет.':`Группа «${GR[g].n}» на тарелке уже есть: ${F[T.on.find(x=>F[x][1]==g)][0].toLowerCase()}. Какой ещё нет?`);
$('w').querySelector('.q').outerHTML=`<div>${ic(k)}<span>${F[k][0]}</span></div>`;all('.opts button',b=>b.disabled=true);win(`Теперь есть и ${GR[T.m].n.toLowerCase()}. ${why(k)}`)})},

/* ответы опроса → столбики → вопрос по диаграмме */
chart(){const c=[1,2,3].map(v=>T.a.filter(x=>x==v).length),v=[0,0,0],nm=['1 раз','2 раза','3 раза'],mk=new Set();let st=0;
const draw=d=>{$('w').innerHTML=(st?'':`<div class="chips">${T.a.map((x,i)=>`<button data-m="${i}" class="${mk.has(i)?'off':''}" aria-label="Ответ ${x}">${x}</button>`).join('')}</div>`)+`<div class="plot"><div class="ax">${[6,4,2,0].map(n=>`<span>${n}</span>`).join('')}</div>${v.map((n,i)=>`<div class="col"><div class="bx"><i style="height:${n/6*100}%;background:${['#1d7f9f','#a8690a','#d92b57'][i]}">${n||''}</i></div><b>${nm[i]}</b>${st?'':`<div class="ud"><button data-c="${i}" data-d="-1" aria-label="${nm[i]}: ниже" ${n?'':'disabled'}>−</button><button data-c="${i}" data-d="1" aria-label="${nm[i]}: выше" ${n>5?'disabled':''}>+</button></div>`}</div>`).join('')}</div>`;
all('[data-m]',e=>e.onclick=()=>{const i=+e.dataset.m;mk.has(i)?mk.delete(i):mk.add(i);e.classList.toggle('off');beep(500)});
all('[data-c]',e=>e.onclick=()=>{const i=+e.dataset.c;v[i]+=+e.dataset.d;beep(330+40*v[i]);clear();draw()});
if(!st)$('w').append(btn('Столбики готовы',()=>{const i=[0,1,2].find(i=>v[i]!=c[i]);if(i!=null)return lose(`Проверь столбик «${nm[i]}»`,`Он сейчас ${v[i]?'высотой '+v[i]:'пустой'}, а ответов «${i+1}» ${v[i]<c[i]?'больше':'меньше'}. Нажимай на посчитанные ответы, они побледнеют.`);
st=1;yes();clear();draw()}));
else{const a=c[1]+c[2],o=[...new Set([a,c[1],c[2],c[0],a+1,a-1])].slice(0,4);$('w').insertAdjacentHTML('beforeend',`<p class="ask">Сколько лисят едят сладкое два раза в день или чаще?</p><div class="opts">${mixUp(o).map(n=>`<button data-n="${n}" ${d?'disabled':''}>${n}</button>`).join('')}</div>`);
all('[data-n]',e=>e.onclick=()=>{const n=+e.dataset.n;if(n==a){draw(1);return win(`${c[1]} + ${c[2]} = ${a}. «Два раза или чаще» — это два последних столбика вместе.`)}lose('Посмотри ещё раз',n==c[1]?'Это только те, кто ответил «2 раза». «Или чаще» добавляет ещё один столбик.':n==c[2]?'Это только те, кто ответил «3 раза». Два раза тоже подходит.':n==c[0]?'Это те, кто ест сладкое один раз.':'Сложи высоты двух последних столбиков.')})}};draw()},

plate(){const pic=T.pre.map(g=>R(KEYS(g))),lock=pic.length,cnt=g=>pic.filter(k=>F[k][1]==g).length;let done=false;
const draw=()=>{const P=(a,r)=>[110+r*Math.sin(a),110-r*Math.cos(a)].map(x=>x.toFixed(1)).join(' ');
$('w').innerHTML=`<div class="tar"><svg viewBox="0 0 220 220" role="group" aria-label="Тарелка"><circle cx="110" cy="112" r="106" fill="#c9d8dc"/><circle cx="110" cy="109" r="106" fill="#fff"/>${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4,b=a+Math.PI/4,k=pic[i],[x,y]=P(a+Math.PI/8,64).split(' ');return`<g ${k&&i>=lock&&!done?`data-x="${i}" role="button" tabindex="0" aria-label="Убрать: ${F[k][0]}"`:''}><path d="M110 110L${P(a,94)}A94 94 0 0 1 ${P(b,94)}z" fill="${k?GR[F[k][1]].c:'#eef3f4'}" ${k?'opacity=".55"':''} stroke="#fff" stroke-width="3"/>${k?`<g transform="translate(${x-22} ${y-22}) scale(.92)">${F[k][2]}</g>`:''}</g>`}).join('')}</svg><div class="cnt">${['v','c','b','s'].map(g=>`<div style="color:${GR[g].c}"><b>${cnt(g)}</b> ${GR[g].n}</div>`).join('')}</div></div>${done?'':`<div class="opts bins">${['v','c','b','s'].map(g=>`<button data-p="${g}" style="background:${GR[g].c}" ${pic.length>7?'disabled':''}><b>+ ${GR[g].n}</b></button>`).join('')}</div>`}`;
all('[data-p]',e=>e.onclick=()=>{const g=e.dataset.p,k=KEYS(g).filter(k=>!pic.includes(k));pic.push(R(k.length?k:KEYS(g)));beep(360+40*pic.length);clear();draw()});
all('[data-x]',e=>{e.onclick=()=>{pic.splice(+e.dataset.x,1);beep(300);clear();draw()};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}});
if(!done)$('w').append(btn('Тарелка готова',()=>{const [v,c,b,s]=['v','c','b','s'].map(cnt),tip=' Лишнее убирай нажатием на кусочек.';
if(pic.length<8)return hint('Есть свободные места',`Заполни ещё ${8-pic.length}.`);
if(s>1)return lose('Сладкого многовато',`Таких кусочков ${s}. Сахар и жир едят понемногу, одного места хватит.`+tip);
if(!b)return lose('Нет белкового','Белки помогают расти. Добавь хотя бы один такой продукт.'+tip);
if(c<2)return lose('Мало зерновых',`Их ${c}, а они дают энергию на весь день. Нужно хотя бы 2.`+tip);
if(v<3)return lose('Мало овощей и фруктов',`Их ${v}. В них витамины и минералы, нужно хотя бы 3 места.`+tip);
if(c>v||b>v)return lose(c>v?'Зерновых слишком много':'Белковых слишком много',`Их ${c>v?c:b}, а овощей и фруктов ${v}. На хорошей тарелке овощей и фруктов больше всего.`+tip);
done=true;draw();win(`Овощей и фруктов ${v}, зерновых ${c}, белковых ${b}${s?', сладкого только '+s:''}. Есть всё для энергии, роста и защиты.`)}))};draw()},

rule1(){let n=0;$('w').innerHTML='<h2>Секрет хорошей тарелки</h2><p>Нужны <b>разные</b> продукты, потому что у каждой группы своё дело.</p><div id="ru"></div><p>Сладкого, жирного и солёного берём понемногу. Такое продуманное питание называют рациональным.</p>';
const d=()=>$('ru').innerHTML=['c','b','v'].map(g=>`<div class="rl" style="border-color:${GR[g].c}">${ic(KEYS(g)[n%5],44)}<div><b>${GR[g].j}</b><span>${{c:'углеводы',b:'белки',v:'витамины и минералы'}[g]}: ${F[KEYS(g)[n%5]][0].toLowerCase()}</span></div></div>`).join('');d();
$('w').append(btn('Другие продукты',()=>{n++;beep(380+40*(n%5));d()},'alt'),btn('Понятно, к делу',next))},

label(){const op=new Set();let done=false;const top=Math.max(...T.p.map(x=>x.all));const draw=()=>{$('w').innerHTML=T.p.map((x,i)=>`<div class="pack"><svg viewBox="0 0 40 64" width="40" height="64" aria-hidden="true"><path d="M14 2h12v10q10 6 10 18v28q0 4-4 4h-24q-4 0-4-4v-28q0-12 10-18z" fill="${x.c}"/><path d="M26 12q10 6 10 18v28q0 4-4 4h-6q4-20 0-50z" fill="#000" opacity=".18"/><path d="M13 1h14v6h-14z" fill="#fffaf1"/></svg><div>${op.has(i)?`<b>${x.n}</b><span>Сахара в 100 ml: <b>${x.per} g</b><br>Вся бутылка: <b>${x.vol} ml</b></span>`:`<b>${x.n}</b><span>${['Освежает за секунду!','Вкус природы!','Любимый с детства!'][i]}</span>`}</div>${op.has(i)?`<button data-o="${i}" ${done?'disabled':''}>Здесь</button>`:`<button class="tn" data-t="${i}">Повернуть</button>`}</div>`).join('');
all('[data-t]',e=>e.onclick=()=>{op.add(+e.dataset.t);beep(420+60*op.size);clear();draw()});
all('[data-o]',e=>e.onclick=()=>{if(op.size<3)return hint('Не спеши','Поверни все три бутылки, потом сравнивай.');const x=T.p[+e.dataset.o],m=`${x.per} × ${x.vol/100} = ${x.all} g`;
if(x.all==top){done=true;draw();return win(`В бутылке ${pl(x.vol/100,'раз','раза','раз')} по 100 ml: ${m} сахара. Это примерно ${pl(Math.round(x.all/5),'чайная ложка','чайные ложки','чайных ложек')}.`)}
lose('Не самая сладкая',x.per==Math.max(...T.p.map(y=>y.per))?`В 100 ml тут и правда больше всего, но бутылка невелика: ${m}. Посчитай остальные так же.`:`Здесь ${m}. Умножь сахар в 100 ml на число сотен в каждой бутылке.`)})};draw()},

/* рот и желудок: два действия, пища меняется на глазах */
work(){let a=0,b=0;const [na,nb]=T.need;const draw=(cls='')=>{const n=1+a,r=1+(a>1)+(a>3),w=Math.min(1,a/na),wet=Math.min(1,b/nb),sz=96/n+6,rt=T.org=='rot',col=`rgb(${[234-20*wet,183-35*wet,101+20*wet].map(Math.round)})`;let p='';
for(let y=0;y<r;y++)for(let x=0;x<n;x++)p+=`<rect x="${160+(x-(n-1)/2)*(sz+2+w*8)-sz/2}" y="${74+(y-(r-1)/2)*(60/r+4)-28/r}" width="${sz}" height="${56/r}" rx="${6+wet*10}" fill="${col}" transform="rotate(${((x*7+y*5)%9-4)*w*3} 160 74)"/>`;
$('w').innerHTML=`<svg class="cav ${cls}" viewBox="0 0 320 148" aria-hidden="true"><rect width="320" height="148" rx="18" fill="${rt?'#b43b52':'#c95a4a'}"/>${rt?`<path d="M20 148q140-46 280 0z" fill="#ef8a9a"/><g class="up" fill="#fff">${Array.from({length:8},(_,i)=>`<rect x="${38+i*31}" y="0" width="27" height="26" rx="7"/>`).join('')}</g>`:`<path class="up" d="M0 0h320v22q-26 14-54 0t-54 0t-54 0t-54 0t-54 0t-50 0z" fill="#e98472"/><path d="M0 148h320v-18q-26-14-54 0t-54 0t-54 0t-54 0t-54 0t-50 0z" fill="#e98472"/>`}<rect x="10" y="${136-b*14}" width="300" height="${b*14}" rx="8" fill="${rt?'#cfeef6':'#ffe07a'}" opacity=".55"/><g class="pc">${p}</g></svg><div class="opts" style="margin-top:10px">${T.tools.map((t,i)=>`<button class="tl" data-a="${i}">${t}</button>`).join('')}</div>`;
all('[data-a]',e=>e.onclick=()=>{if(+e.dataset.a){b=Math.min(b+1,4);Zvuk.pour(b)}else{a=Math.min(a+1,5);Zvuk.knock()}clear();draw(+e.dataset.a?'':'bite')});
$('w').append(btn(T.btn,()=>{if(a<na)return lose(T.say[0],T.say[1]);if(b<nb)return lose(T.say[2],T.say[3]);$('w').querySelector('.go').remove();all('button',x=>x.disabled=true);win(T.why)}))};draw()},

/* тонкий кишечник: сок делит цепочки, мелкое проходит в кровь */
absorb(){const U=[...[0,1,2].map(i=>({x:38+i*28,y:38,c:'#ffc438',g:0,s:0})),...[0,1,2].map(i=>({x:196+i*28,y:38,c:'#7ad4ee',g:1,s:0})),{x:160,y:88,c:'#ff9a4b',g:2,s:1}];let juice=false;
$('w').innerHTML=`<svg class="cav" viewBox="0 0 320 214" role="group" aria-label="Тонкий кишечник"><rect width="320" height="214" rx="18" fill="#f3b59f"/><path d="M0 142q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22q0-22 10-22t10 22v14h-320z" fill="#d9776a"/><path d="M0 154h320v42q0 18-18 18h-284q-18 0-18-18z" fill="#c2264d"/><text x="12" y="204" class="lb">кровь</text>
<g id="lk" stroke="#8a4a3a" stroke-width="7"><path d="M38 38h56M196 38h56"/></g>${[[52,92],[262,92]].map(([x,y])=>`<g data-v role="button" tabindex="0" aria-label="Волокно" transform="translate(${x} ${y})"><rect x="-36" y="-22" width="72" height="44" fill="transparent"/><path d="M-28 4q7-16 14 0t14 0t14 0t14 0" fill="none" stroke="#3f8a42" stroke-width="8" stroke-linecap="round"/></g>`).join('')}
${U.map((u,i)=>`<g data-u="${i}" role="button" tabindex="0" aria-label="${['Углевод','Белок','Витамин'][u.g]}" class="mv" style="transform:translate(${u.x}px,${u.y}px)"><circle r="20" fill="transparent"/><circle r="13" fill="${u.c}" stroke="#7a4326" stroke-opacity=".35" stroke-width="2"/><circle cx="-4" cy="-4" r="3.500" fill="#fff" opacity=".7"/></g>`).join('')}</svg><p class="key"><i style="background:#ffc438"></i>углевод <i style="background:#7ad4ee"></i>белок <i style="background:#ff9a4b"></i>витамин <i style="background:#3f8a42"></i>волокна</p>`;
const el=i=>$('w').querySelector(`[data-u="${i}"]`),mv=(i,x,y)=>el(i).style.transform=`translate(${x}px,${y}px)`;
const j=btn('Добавить сок',()=>{juice=true;Zvuk.pour(3);$('lk').remove();U.forEach((u,i)=>{if(!u.s){u.s=1;const k=i%3;mv(i,u.x+(k-1)*13,u.y+[4,-10,6][k])}});j.remove();clear()});
const hit=(q,f)=>all(q,e=>{e.onclick=()=>f(e);e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();f(e)}}});
hit('[data-v]',()=>hint('Волокна не проходят','Соки их не расщепляют. Они отправятся дальше, в толстый кишечник.'));
hit('[data-u]',e=>{const i=+e.dataset.u,u=U[i];if(u.s==2)return;if(!u.s)return hint('Слишком крупная цепочка','Через стенку проходит только мелкое. Сначала раздели цепочку соком.');
u.s=2;const n=U.filter(x=>x.s==2).length;mv(i,66+n*32,178);beep(380+50*n);clear();if(n==U.length)win('Сложные вещества разделились на простые и ушли в кровь. Она разнесёт их по всему телу. Волокна идут в толстый кишечник: там в кровь уходит вода, а остатки покидают тело.')});
$('w').append(j)},

rule2(){let n=0;$('w').innerHTML='<h2>Секрет пищеварения</h2><p>Организм превращает <b>сложное в простое</b>: только простые вещества проходят в кровь.</p><div id="ru"></div>';
const d=()=>{const k=WAY[n];scene({org:k});$('ru').innerHTML=man(k,false,WAY.slice(0,n))+`<p style="min-height:78px"><b>${n+1}. ${O[k][0]}</b><br>${O[k][1][0].toUpperCase()+O[k][1].slice(1)}.</p>`};d();
$('w').append(btn('Следующий орган',()=>{n=(n+1)%6;beep(360+50*n);d()},'alt'),btn('Понятно, за работу',next))},

body(){let n=0;const ok=[];const draw=()=>{const q=T.q[n];$('w').innerHTML=(q?`<div class="sig"><small>Сигнал ${n+1} из ${T.q.length}</small>${q[1]}</div>`:'')+man('',!!q,ok);
all('[data-g]',e=>{e.onclick=()=>{const g=e.dataset.g;if(g!=q[0])return lose(`Это ${O[g][0].toLowerCase()}`,`${O[g][1][0].toUpperCase()+O[g][1].slice(1)}. Сигнал про другое место.`);
ok.push(g);n++;clear();draw();scene({org:g});if(n==T.q.length)return win(T.q.map(x=>`${O[x[0]][0]}: ${O[x[0]][1]}.`).join('<br>'));beep(520)};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}})};draw()},

path(){let n=0;const c=mixUp([...WAY,T.odd]),name=k=>(O[k]||ODD[k])[0];const draw=()=>{$('w').innerHTML=`<ol class="way">${WAY.map((k,i)=>`<li class="${i<n?'on':''}">${i<n?O[k][0]:i+1}</li>`).join('')}</ol><div class="opts">${c.map(k=>`<button class="tl" data-r="${k}" ${WAY.indexOf(k)>-1&&WAY.indexOf(k)<n||n>5?'disabled':''}>${name(k)}</button>`).join('')}</div>`;
all('[data-r]',e=>e.onclick=()=>{const k=e.dataset.r;if(k!=WAY[n])return lose(ODD[k]?`${name(k)}: лишняя остановка`:`${name(k)}: ещё рано`,ODD[k]?ODD[k][1][0].toUpperCase()+ODD[k][1].slice(1)+'.':n?`Крошка сейчас здесь: ${O[WAY[n-1]][0].toLowerCase()}. Вспомни: ${O[WAY[n-1]][1]}.`:'Пища начинает путь там, где её жуют.');
scene({org:k});n++;beep(340+50*n);clear();draw();if(n==6)win(`Маршрут открыт. ${name(T.odd)} не участвует: ${ODD[T.odd][1]}.`)})};draw()},

swap(){let p=-1;const o=[...T.o];const draw=d=>{$('w').innerHTML=`<div class="opts one">${o.map((k,i)=>`<button data-r="${i}" class="${p==i?'sel':''}" ${d?'disabled':''}><b>${i+1}</b> ${O[k][0]}</button>`).join('')}</div>`;
all('[data-r]',e=>e.onclick=()=>{const i=+e.dataset.r;clear();if(p<0)p=i;else{[o[p],o[i]]=[o[i],o[p]];p=-1}beep(440);draw()});
if(!d)$('w').append(btn('Проверить маршрут',()=>{const i=o.findIndex((k,i)=>k!=WAY[i]);if(i<0){p=-1;draw(1);return win(WAY.map(k=>O[k][0]).join(', ')+'.')}
lose(`Проверь место ${i+1}`,i?`Перед ним ${O[o[i-1]][0].toLowerCase()}: ${O[o[i-1]][1]}. Кто должен быть следующим?`:'Путь начинается там, где пищу жуют.')}))};draw()},

end(){const l=L[A.c];if(!S.d){S.d=1;save()}const e=l.sk.map(k=>[k,SK[k],...(S.s[k]||[0,0])]),ok=e.reduce((s,x)=>s+x[2],0),n=e.reduce((s,x)=>s+x[3],0),weak=e.filter(x=>x[3]&&x[2]<x[3]).sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0];
Zvuk.win();party(26);$('w').innerHTML=`<h2>${l.end[0]}</h2><p>${l.end[1]} С первой попытки решено ${ok} из ${n}.</p><div class="res">${e.map(x=>`<span>${x[1]}</span><b>${x[2]} из ${x[3]}</b><div><i style="width:${x[3]?x[2]/x[3]*100:0}%"></i></div>`).join('')}</div><p>${weak?`Стоит потренировать: <b class="wr">${weak[1].toLowerCase()}</b>.`:'Все умения на месте. Можно пройти ещё раз, задания будут новые.'}</p>`;
if(weak)$('w').append(btn('Потренировать',()=>{const p=POOL[weak[0]];train=[0,1,2].map(i=>p[i%p.length]);S.s[weak[0]]=[0,0];ti=0;save();show()}));
$('w').append(btn('На карту',()=>open(-1),weak?'alt':''),btn('Пройти заново',()=>{S=A.L[A.c]={i:0,s:{},d:1};save();show()},'alt'))}};

Zvuk.button($('snd'));
$('map').onclick=()=>{beep(520);A.c<0?opt.exit():open(-1)};
const good=p=>p&&p.s&&p.i>=0;
let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
if(!o?.L)o=opt.data;if(o?.L)L.forEach((l,i)=>{const p=o.L[i];if(good(p)&&p.i<l.st.length)A.L[i]=p});
const c=opt.go=='last'?o&&o.c:opt.go;open(L[c]?c:-1);
window.__t=()=>T;
return()=>A
};
let get=()=>null,stop;
Miry.sci={info:INFO,mount(root,opt){root.innerHTML=HTML;stop=new AbortController();get=run(opt,stop)},unmount(){stop?.abort()},data:()=>get()};
}
