/* Мир естественных наук «Живая лаборатория». Загружается из index.html при входе на остров.
   Ключ прогресса atlas-sci, порядок уроков и умений в INFO не менять: он записан в кодах переноса. */
{
const INFO={les:['Тарелка силы','Путешествие завтрака','Воздушная почта','Красная река','Невидимые гости'],steps:[16,16,16,16,16],sk:[['group','job','water','plate','chart','label'],['organ','path','gate','blood','model','zoo'],['airorg','airway','gas','nose','chest','rate','beast'],['vessel','cargo','loop','color','dots','pulse'],['kind','good','way','spot','chain','case','proof']]};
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
.pic,.ring{display:block;width:100%;max-height:330px;border-radius:18px}.pic{background:#d5eaec}
.cap{min-height:52px;margin:8px 0 6px}.rng{display:block;margin-top:10px;font-weight:700}.rng input{display:block;width:100%;height:48px;margin:0;accent-color:#d92b57;cursor:pointer}
.chest .lg{transform-origin:160px 60px;transform:scale(.86);transition:transform .6s}.chest .rb{transform-origin:160px 60px;transition:transform .6s}.chest .df{transform-origin:160px 190px;transition:transform .6s}.chest .ar{opacity:0}
.chest.dn .lg,.chest.up .lg{transform:scale(.95)}.chest.dn.up .lg{transform:scale(1.07,1.06)}.chest.up .rb{transform:translateY(-7px) scaleX(1.09)}.chest.dn .df{transform:translateY(8px) scaleY(.35)}
.chest.in .ar{animation:vd 1.1s 3}.chest.out .ar{animation:vyd 1.1s 3;transform-origin:160px 22px}.chest.out .ar path{transform:scaleY(-1);transform-origin:160px 22px}
@keyframes vd{0%{opacity:0;transform:translateY(-12px)}40%{opacity:1}100%{opacity:0;transform:translateY(16px)}}@keyframes vyd{0%{opacity:0;transform:translateY(14px)}40%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}
.flow{stroke-dasharray:1 19;animation:fl 1s infinite linear}.flow.back{animation-direction:reverse}@keyframes fl{to{stroke-dashoffset:-20}}#rv{transition:fill 1s}
.drift{animation:drf 5s infinite ease-in-out}.stuck .drift{animation:none}@keyframes drf{0%,100%{transform:translate(-7px,3px)}35%{transform:translate(6px,-7px)}70%{transform:translate(8px,6px)}}
.hair{transform-box:fill-box;transform-origin:50% 100%;animation:hr 3s infinite ease-in-out}@keyframes hr{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
.bars5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}.bars5 button{border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:8px 6px}.bars5 span{height:120px;display:flex;align-items:flex-end}.bars5 i{display:block;width:100%;background:#1d7f9f;border-radius:7px 7px 0 0}.bars5 b{display:block;font-size:20px;margin-top:4px}.bars5 .sel{box-shadow:inset 0 0 0 4px var(--gold)}.bars5 .sel i{background:#c2264d}
.tbl{display:grid;grid-template-columns:92px repeat(3,minmax(0,1fr));gap:6px;align-items:center;text-align:center}.tbl b{font-size:15px;font-weight:700}.tbl .an{font-size:15px;text-align:left}.tbl button{height:52px;border-radius:13px;font-size:26px;font-weight:800;color:#fff;line-height:1}.tbl .yes{background:#1d7f9f}.tbl .no{background:#fff;color:#6b6250;box-shadow:inset 0 0 0 2px var(--line)}
.hrt .pump{transform-origin:160px 120px;transition:transform .25s cubic-bezier(.3,1.500,.5,1)}.hrt.sq .pump{transform:scale(.8)}.hrt .fill{transform-origin:160px 182px;transition:transform .35s}.hrt.sq .fill{transform:scale(.25)}.hrt .flow{opacity:0;fill:none}.hrt.sq .fa,.hrt.full .fv{opacity:.85}.vt{font:700 15px Rubik,sans-serif;fill:var(--ink);text-anchor:middle}
.tubes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.tubes button{background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px var(--line);padding:8px 2px 10px}.tubes svg{display:block;width:86%;max-width:110px;margin:auto}.tubes b{font-size:15px}.tubes .sel{box-shadow:inset 0 0 0 4px var(--blue)}.fb span b{display:inline;font-size:inherit}
.boat{animation:bt 3s infinite ease-in-out;transform-origin:160px 180px}@keyframes bt{0%,100%{transform:rotate(-1.200deg)}50%{transform:rotate(1.200deg) translateY(2px)}}
.crg{display:grid;gap:7px;margin-top:10px}.crg button{display:grid;grid-template-columns:22px minmax(0,1fr) auto;gap:10px;align-items:center;min-height:50px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);padding:4px 14px;text-align:left}.crg i{width:20px;height:20px;border-radius:50%}.crg b{font-size:16px;white-space:normal;line-height:1.15}.crg span{font-size:14px;color:#4d5f64}.crg .sel{background:#ffe3e9;box-shadow:inset 0 0 0 3px #c2264d}
.ring text{font:700 14px Rubik,sans-serif;text-anchor:middle;fill:var(--ink)}.ring .st{text-anchor:start;font-weight:500}.ring .wt{fill:#fff;font-size:12px}.ves[data-v]{cursor:pointer}.ves:focus{outline:none}.ves:focus-visible{outline:3px solid var(--gold)}.lung{animation:lng 3.600s infinite ease-in-out;transform-origin:170px 40px}@keyframes lng{50%{transform:scale(1.050)}}.beat{animation:bea 1s infinite;transform-origin:170px 150px}@keyframes bea{0%,40%,100%{transform:none}12%{transform:scale(.93)}26%{transform:scale(1.030)}}
#ru .ring{max-height:270px}.scb{animation:bea 1s infinite;transform-box:fill-box;transform-origin:50% 50%}.scl{animation:lng 3.600s infinite ease-in-out;transform-box:fill-box;transform-origin:50% 30%}
.tb5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-bottom:10px}.tb5 div{background:#ffe9b8;border-radius:11px;padding:5px 2px;text-align:center;line-height:1.15}.tb5 span{display:block;font-size:14px}.tb5 b{font-size:18px}
.grid5{display:grid;grid-template-columns:30px repeat(5,minmax(0,1fr));align-items:center}.grid5>span{font-size:14px;text-align:right;padding-right:6px}.grid5 button{height:36px;background:#fff;border-radius:0;display:grid;place-items:center;box-shadow:inset 0 0 0 .5px var(--line);background:linear-gradient(var(--line),var(--line)) center/100% 1px no-repeat #fff}.grid5 i{width:8px;height:8px;border-radius:50%;background:#e3d8c4}.grid5 .on i{width:22px;height:22px;background:#d92b57;box-shadow:0 0 0 3px #ffd3df}.grid5 em{font-style:normal;font-size:14px;font-weight:500;text-align:center;padding-top:4px}
h2.ch{margin-top:18px}
@media(max-width:350px){.tbl{grid-template-columns:82px repeat(3,minmax(0,1fr));gap:5px}.tbl b{font-size:13px}.tbl .an{font-size:14px}.bins b{font-size:15px}.bins button{padding:8px 5px}.opts button.tl{font-size:15px;padding:4px}.way li{font-size:12.500px}.opts button.fd{font-size:14px;gap:4px;padding:5px 6px}.opts .fd .ic{width:32px;height:32px}.tubes b{font-size:13.500px}.pack{gap:6px;padding:8px}.pack button{font-size:14px;padding:0 7px}.tb5 span,.grid5 em{font-size:12.500px}.cnt{font-size:13px}.crg button{padding:4px 10px;gap:7px}}
@media(max-height:620px) and (max-width:819px){.pic{max-height:32vh}.cap{min-height:26px}}
.sock{animation:sck 2.2s infinite ease-in-out;transform-origin:29px 76px}@keyframes sck{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(6deg) scaleX(.94)}}.vane{animation:van 5s infinite linear;transform-origin:382px 100px}@keyframes van{to{transform:rotate(360deg)}}.ray{animation:ry 6s infinite ease-in-out;transform-origin:46px 34px}@keyframes ry{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(14deg)}}.flow.wide{stroke-dasharray:22 38;animation:flw 3s infinite linear}@keyframes flw{to{stroke-dashoffset:-60}}
.pal{display:block;margin:auto}.pal.ill{animation:pch .5s cubic-bezier(.3,1.600,.5,1)}@keyframes pch{0%{transform:scale(.7)}60%{transform:scale(1.150) rotate(-6deg)}}
.pals{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.pals button{background:#fff;border-radius:16px;box-shadow:inset 0 0 0 2px var(--line);padding:9px 2px;min-height:74px}.pals button.red{background:#ffe3e9;box-shadow:inset 0 0 0 3px #d92b57}.pals.sm{grid-template-columns:repeat(8,minmax(0,1fr));gap:5px}.pals.sm svg{width:100%;height:auto;max-width:42px}.pals.nm{grid-template-columns:repeat(3,minmax(0,1fr))}.pals.nm button{padding:6px 2px;min-height:68px}.pals.nm b{display:block;font-size:15px}.pals.nm button:disabled{opacity:.45}
.tubes.five button{padding:7px 2px 9px}.tubes.five svg{width:74px;max-width:88%}.tubes.five b{font-size:14px;letter-spacing:-.01em}.tubes .was:not(.sel){box-shadow:inset 0 0 0 2px var(--blue)}
.wob{animation:none}.wing{animation:wng .16s infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes wng{50%{transform:scaleY(.55)}}
.trip{animation:trp 2.600s infinite ease-in-out}@keyframes trp{0%{transform:translateX(-64px) scale(.7);opacity:0}25%,75%{opacity:1}50%{transform:none}100%{transform:translateX(64px) scale(.7);opacity:0}}
.zz{opacity:0;transform-origin:160px 108px;transition:opacity .35s}
.clue{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px}.clue li{background:#fff;border-left:6px solid var(--gold);border-radius:4px 12px 12px 4px;padding:7px 12px;font-size:16px;line-height:1.3}
.homes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;text-align:center}.homes svg{display:block;width:100%;margin:4px 0 6px}.homes button{display:block;width:100%;min-height:46px;border-radius:12px;background:#e4f5fa;font-weight:700;font-size:14px;line-height:1.15;margin-top:6px;padding:4px}.homes button.sel{background:#ffe9b8}.homes p{margin:6px 0 0;font-weight:800;color:#1d6f86}.homes p.bad{color:#c2264d}
.lens{animation:drf 6s infinite ease-in-out}.mb{animation:drf 9s infinite ease-in-out}.mb.l2{animation-duration:12s;animation-delay:-4s}
@media(max-width:350px){.tubes.five{gap:5px}.tubes.five button{padding-left:0;padding-right:0}.tubes.five b{font-size:13px;letter-spacing:-.03em}.homes button{font-size:13px}.pals.nm b{font-size:14px}}

.pals.sm .ill{animation:pcs .4s ease-out}@keyframes pcs{0%{transform:scale(.6)}}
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
const man=(on,live,done=[],sys)=>{const SH=sys=='air'?SHAPE2:SHAPE,TG=sys=='air'?TAG2:TAG,WY=Object.keys(SH);return `<svg class="man" viewBox="0 0 340 318" ${live?'':'aria-hidden="true"'}><path d="M170 6q32 0 32 36q0 24-14 34v12q46 4 58 30v200h-152v-200q12-26 58-30v-12q-14-10-14-34q0-36 32-36z" fill="#f3cfae"/><path d="M188 88q46 4 58 30v200h-20v-180q-6-34-38-50z" fill="#e3b48d"/><circle cx="159" cy="34" r="3" fill="#15323a"/><circle cx="181" cy="34" r="3" fill="#15323a"/>${sys=='air'?LUNG:''}
${WY.map(k=>{const t=TG[k],w=t[4].split(' ');return`<g ${live?`data-g="${k}" role="button" tabindex="0" aria-label="${t[4]}"`:''} class="org ${on==k?'on':''} ${done.includes(k)?'ok':''}"><path d="M${t[0]<100?t[0]+t[2]:t[0]} ${t[1]+t[3]/2}L${t[5]} ${t[6]}" stroke="#8a7a62" stroke-width="1.500"/><g class="sh">${SH[k]}</g><rect x="${t[0]}" y="${t[1]}" width="${t[2]}" height="${t[3]}" rx="13"/><text x="${t[0]+t[2]/2}" y="${t[1]+t[3]/2+(w.length>1?-3:5)}">${w.length>1?`${w[0]}<tspan x="${t[0]+t[2]/2}" dy="16">${w[1]}</tspan>`:w[0]}</text></g>`}).join('')}</svg>`};
const up=t=>t[0].toUpperCase()+t.slice(1);
/* ---------- дыхание и кровь: уроки 3 и 4 ---------- */
const AIR={
nos:['Носовая полость','волоски и слизь задерживают пыль, а воздух согревается'],
glt:['Глотка','по ней воздух из носа идёт к гортани'],
gor:['Гортань','здесь находится голосовой аппарат, а воздух идёт дальше в трахею'],
tra:['Трахея','эта трубка ведёт от гортани и разделяется на два бронха'],
bro:['Бронхи','они ветвятся в лёгких всё тоньше, как ветки дерева'],
alv:['Альвеолы','это воздушные мешочки в лёгких: кислород уходит в кровь, а углекислый газ приходит из неё']};
const GAS={nos:['Нос',''],tra:['Трахея',''],bro:['Бронхи',''],alv:['Альвеолы',''],kro:['Кровь',''],kle:['Клетка мышцы','']};
const GO2=[['nos','воздух с кислородом входит через нос и спускается в трахею'],['tra','трахея делится на два бронха'],['bro','бронхи ветвятся и заканчиваются альвеолами'],['alv','сквозь тонкую стенку альвеолы кислород переходит в кровь'],['kro','кровь несёт кислород к каждой клетке'],['kle','']];
const GCO=[['kle','в клетке образуется углекислый газ, его забирает кровь'],['kro','кровь несёт углекислый газ в лёгкие, к альвеолам'],['alv','из альвеол воздух выходит через бронхи'],['bro','бронхи сходятся в трахею'],['tra','дальше остаётся выйти через нос'],['nos','']];
const RIV={
prav:['Правая часть сердца','она получает от органов кровь с углекислым газом и толкает её в лёгкие'],
leg:['Лёгкие','здесь кровь отдаёт углекислый газ, набирает кислород и возвращается в сердце, в левую часть'],
lev:['Левая часть сердца','она получает из лёгких кровь с кислородом и толкает её ко всем органам'],
art:['Артерии к органам','по ним кровь уходит от сердца и попадает в тонкие капилляры'],
kap:['Капилляры органов','здесь кровь отдаёт кислород и питательные вещества, забирает углекислый газ и уходит в вены'],
ven:['Вены от органов','по ним кровь возвращается в сердце, в правую часть']};
const ODD2={zhe:['Желудок','желудок занят пищей'],pis:['Пищевод','по пищеводу идёт пища']};
const ODD3={trh:['Трахея','по трахее идёт воздух, а не кровь'],pis:['Пищевод','по пищеводу идёт пища, а не кровь']};
const SYS={dig:O,air:AIR,gas:GAS,riv:RIV};
const sysOf=()=>SYS[T.sys||'dig'];
const SHAPE2={
nos:'<path d="M160 50q0-16 10-18q10 2 10 18q-10 6-20 0z"/>',
glt:'<path d="M164 56h12v17h-12z"/>',
gor:'<path d="M161 75h18l-3 17h-12z"/>',
tra:'<path d="M165 94h10v34h-10z"/>',
bro:'<path d="M170 130q-4 12-24 20M170 130q4 12 24 20M146 150l-10 14M146 150l4 16M194 150l10 14M194 150l-4 16" fill="none" class="tube" stroke-width="7"/>',
alv:[[136,176],[150,178],[190,178],[204,176]].map(([x,y])=>`<circle cx="${x-5}" cy="${y}" r="6"/><circle cx="${x+5}" cy="${y}" r="6"/><circle cx="${x}" cy="${y+9}" r="6"/>`).join('')};
const TAG2={nos:[4,16,100,44,'Носовая полость',162,42],glt:[236,30,100,44,'Глотка',176,64],gor:[4,72,100,44,'Гортань',162,84],tra:[236,86,100,44,'Трахея',175,110],bro:[4,130,100,44,'Бронхи',146,150],alv:[236,154,100,44,'Альвеолы',206,180]};
const LUNG='<g fill="#f0a3a8" stroke="#c96a76" stroke-width="2"><path d="M160 116q-34-6-42 44q-6 40 4 46q26 0 40-12q4-40-2-78z"/><path d="M180 116q34-6 42 44q6 40-4 46q-26 0-40-12q-4-40 2-78z"/></g><path d="M112 222q58-34 116 0" fill="none" stroke="#a85a3a" stroke-width="6" stroke-linecap="round"/>';
/* круг крови: a сердце→лёгкие, b лёгкие→сердце, c сердце→органы, d органы→сердце */
const VES={
a:['M148 134C88 122 76 62 130 44',94,84,-78,'артерия',4,84,'b','Этот сосуд идёт от правой части сердца в лёгкие. Кислород кровь ещё не набрала.'],
b:['M210 44C264 62 252 122 192 134',246,84,102,'вена',286,84,'r','Кровь идёт из лёгких. Там она набрала кислород.'],
c:['M194 166C262 176 266 244 216 262',250,214,96,'артерия',282,220,'r','Левая часть сердца шлёт сюда кровь, богатую кислородом.'],
d:['M124 262C74 244 78 176 146 166',90,214,-84,'вена',4,220,'b','В органах кровь отдала кислород и забрала углекислый газ.']};
const HEART='M170 188C120 158 120 118 146 116Q162 116 170 130Q178 116 194 116C220 118 220 158 170 188Z';
const ring=(col,dir,live,on='')=>`<svg class="ring" viewBox="0 0 340 304"><g fill="#f0a3a8" stroke="#c96a76" stroke-width="2" class="lung"><path d="M164 12q-34-2-38 34q0 24 8 28q20-2 30-10z"/><path d="M176 12q34-2 38 34q0 24-8 28q-20-2-30-10z"/></g><text x="170" y="94">лёгкие</text>
${Object.entries(VES).map(([k,v])=>`<g class="ves" ${live?`data-v="${k}" role="button" tabindex="0" aria-label="Сосуд ${k=='a'?1:k=='b'?2:k=='c'?3:4}, ${v[4]}"`:''}><path d="${v[0]}" fill="none" stroke="transparent" stroke-width="46"/><path d="${v[0]}" fill="none" stroke="${{r:'#c2264d',b:'#2d5f9e'}[col[k]]||'#a9b8bf'}" stroke-width="18" stroke-linecap="round"/><path d="${v[0]}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" class="flow ${dir[k]?'':'back'}"/><g transform="translate(${v[1]} ${v[2]}) rotate(${v[3]+(dir[k]?0:180)})"><circle r="14" fill="#fff"/><path d="M-6-7l12 7-12 7z" fill="#15323a"/></g><text x="${v[5]}" y="${v[6]}" class="st">${v[4]}</text></g>`).join('')}
<g class="beat"><path d="${HEART}" fill="#c2264d"/><path d="M170 188C120 158 120 118 146 116Q162 116 170 130Z" fill="#2d5f9e"/><path d="M142 126q-10 4-9 18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M170 130v58" stroke="#fff" stroke-width="3"/></g><text x="150" y="150" class="wt">прав.</text><text x="190" y="150" class="wt">лев.</text>
<path d="M126 250q44-20 88 0q14 22 0 40q-44 14-88 0q-14-18 0-40z" fill="#f3cfae" stroke="#c98f62" stroke-width="2"/><text x="170" y="275">органы</text>${on?`<circle class="pulse" cx="${on[0]}" cy="${on[1]}" r="13" fill="#ffc438" opacity=".55"/><circle cx="${on[0]}" cy="${on[1]}" r="8" fill="#ffc438" stroke="#8a5a00" stroke-width="2"/>`:''}</svg>`;
const TRUE={a:1,b:1,c:1,d:1},COLR={a:'b',b:'r',c:'r',d:'b'};

/* ---------- сцена ---------- */
const face=(x,y,happy)=>`<circle cx="${x-11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-10}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+10}" cy="${y+1}" r="3" fill="#15323a"/><path d="M${x-8} ${y+(happy?12:17)}q8 ${happy?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`;
const CAT=`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M44 232q-6-50 16-60l14 20 14-20q22 10 16 60z" fill="#fff"/><path d="M88 172q22 10 16 60h-18q8-30 2-60z" fill="#d6e2e6"/><path d="M62 158h24v20h-24z" fill="#3d3a4c"/><path d="M62 176l12 18 12-18z" fill="#3d3a4c"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,136,true)}<path d="M70 143h8l-4 5z" fill="#f2a3b3"/><path d="M50 146l-18-3M50 151l-17 4M98 146l18-3M98 151l17 4" stroke="#d9d3e6" stroke-width="1.600" stroke-linecap="round"/><path d="M42 119q32-10 64 0" fill="none" stroke="#7a4326" stroke-width="5"/><g fill="#7ad4ee" stroke="#ffc438" stroke-width="4"><circle cx="61" cy="115" r="10"/><circle cx="87" cy="115" r="10"/></g>`;
const WHO={
fox:h=>`<path d="M368 226q42-6 34-52q-22 4-26 24z" fill="#e8742c"/><path d="M402 174q-14 2-20 12q12 4 18 12z" fill="#fff"/><path d="M304 232q-6-58 34-62q40 4 34 62z" fill="#e8742c"/><path d="M356 178q20 12 16 54h-16q6-30 0-54z" fill="#b9521a"/><path d="M322 232q-2-42 16-46q18 4 16 46z" fill="#fff4e6"/><path d="M308 128l-8-36 26 20zM368 128l8-36-26 20z" fill="#e8742c"/><path d="M309 116l-4-14 11 9zM367 116l4-14-11 9z" fill="#5d2f1a"/><path d="M302 130q6-26 36-26t36 26q-4 34-36 40q-32-6-36-40z" fill="#f08a3b"/><path d="M302 130q18 0 28 16l8 24q-32-6-36-40zM374 130q-18 0-28 16l-8 24q32-6 36-40z" fill="#fff4e6"/>${face(338,132,h)}<ellipse cx="338" cy="142" rx="5" ry="4" fill="#15323a"/>${h?'':'<path d="M320 123l12-4M356 123l-12-4" stroke="#5d2f1a" stroke-width="3" stroke-linecap="round"/>'}`,
crumb:h=>`<path d="M322 214v20M354 214v20" stroke="#8a5423" stroke-width="7" stroke-linecap="round"/><path d="M298 176q-6-26 16-34q8-22 30-14q26-4 32 20q14 16 2 38q-4 28-36 28q-34 6-40-16q-10-8-4-22z" fill="#b8742f"/><path d="M302 174q-6-22 15-30q8-20 28-12q18-2 24 12q-10 50-60 52q-8-8-7-22z" fill="#eab765"/><g fill="#c98a45"><circle cx="312" cy="190" r="4"/><circle cx="364" cy="186" r="5"/><circle cx="322" cy="144" r="3"/></g>${face(338,162,true)}<path d="M306 138q30-34 64-2" fill="none" stroke="#d92b57" stroke-width="7" stroke-linecap="round"/><circle cx="339" cy="120" r="8" fill="#ffc438"/>`,
hen:h=>`<path d="M326 220v16M350 220v16" stroke="#e08a1c" stroke-width="5" stroke-linecap="round"/><path d="M292 178q-8-24 8-32q2 18 18 22h20v-30h24q18 34 10 58q-8 28-36 28q-34 0-44-46z" fill="#fff4e6"/><path d="M360 160q16 28 12 40q-8 26-36 24q28-10 24-64z" fill="#dccbb0"/><path d="M312 184q14 22 34 6q-12-16-34-6z" fill="#dccbb0"/><path d="M322 100q4-14 12-4q6-14 12 0q10-6 10 8z" fill="#d92b57"/><ellipse cx="340" cy="126" rx="26" ry="25" fill="#fff4e6"/><circle cx="331" cy="122" r="5" fill="#fff"/><circle cx="331" cy="122" r="3" fill="#15323a"/><circle cx="351" cy="122" r="3" fill="#15323a"/><path d="M334 130h14l-7 11z" fill="#f0a020"/><path d="M337 142q4 10 8 0z" fill="#d92b57"/>`,
sugar:h=>`<path d="M334 200h8l-2 40h-4z" fill="#fff4e6"/><path d="M296 180q-20-20 2-38q-8-34 26-40q22-24 44 0q32 4 26 38q20 20-2 40q-8 26-40 22q-46 8-56-22z" fill="${h?'#ffd9e4':'#f27a9f'}"/><path d="M312 196q48 14 74-14M304 122q28-24 60-10M382 122q14 14 4 30" fill="none" stroke="${h?'#fff':'#ffb3c8'}" stroke-width="6" stroke-linecap="round"/>${face(342,146,h)}${h?'':'<path d="M324 134l14 6M360 134l-14 6" stroke="#8c1f42" stroke-width="4" stroke-linecap="round"/>'}`,
mess:h=>`<path d="M298 200q-26 10-20 28M380 200q26 6 22 28" fill="none" stroke="#5c3f86" stroke-width="6" stroke-linecap="round"/><circle cx="340" cy="172" r="54" fill="${h?'#a99bd0':'#7b55b0'}"/><path d="M340 118a54 54 0 0 1 0 108q34-50 0-108z" fill="#5c3f86" opacity=".45"/><path d="M290 156q50-34 98-6M288 180q50 30 104-4M310 128q-20 46 12 92M366 126q28 44-8 94M300 206q40-20 78 2" fill="none" stroke="#c7aee6" stroke-width="4" stroke-linecap="round"/><ellipse cx="340" cy="164" rx="27" ry="24" fill="${h?'#a99bd0':'#7b55b0'}"/>${face(340,160,h)}`};
Object.assign(WHO,{
lupa:h=>`<path d="M366 196l28 34" stroke="#7a4326" stroke-width="15" stroke-linecap="round"/><path d="M370 196l26 32" stroke="#b5713a" stroke-width="5" stroke-linecap="round"/><path d="M322 214v18M346 216v16" stroke="#a87414" stroke-width="7" stroke-linecap="round"/><circle cx="336" cy="164" r="54" fill="#d79a2c"/><path d="M374 126a54 54 0 0 1-76 76q70-8 76-76z" fill="#a87414"/><circle cx="336" cy="164" r="43" fill="#d8f1f8"/><path d="M306 150q6-18 22-24" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M292 122q8-34 46-34q36 2 42 34z" fill="#6b5a4c"/><path d="M340 88q36 2 40 34h-22q0-22-18-34z" fill="#4a3e34"/><path d="M280 124q56-18 112 0l-4 9q-52-14-104 0z" fill="#8f7d6c"/>${face(336,164,true)}`,
chih:h=>`<path d="M290 226q-20-36 0-64q-6-36 32-42q34-16 58 12q26 14 18 48q12 28-12 48q-20-10-32 2q-18-12-30 0q-18-14-34-4z" fill="${h?'#b9d8b0':'#7fb069'}"/><path d="M380 132q26 14 18 48q12 28-12 48q-20-10-32 2q46-32 26-98z" fill="${h?'#98bf8d':'#56854a'}"/><path d="M308 134q4-10 16-12" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".5"/>${face(340,158,h)}<circle cx="340" cy="169" r="8" fill="#e2432f"/><circle cx="337" cy="166" r="2.500" fill="#ffb3a6"/>${h?'':'<path d="M322 146l14 6M358 146l-14 6" stroke="#2f4a28" stroke-width="4" stroke-linecap="round"/><g fill="#7ad4ee"><circle cx="286" cy="188" r="6"/><circle cx="274" cy="174" r="4"/><circle cx="270" cy="198" r="4"/></g>'}`,
wind:h=>`<path d="M286 176q-8-44 34-56q46-12 68 22q18 34-8 62q-30 28-66 14q-34-12-28-42z" fill="#8fd3ea"/><path d="M388 142q18 34-8 62q-30 28-66 14q60-4 74-76z" fill="#5fb3d4"/><path d="M276 210q26 16 54 8M284 226q34 10 64-4M392 132q12-20-4-30q-14-6-20 6" fill="none" stroke="#bfe9f6" stroke-width="7" stroke-linecap="round"/><path d="M312 122q-2-26 26-28q30 0 34 28q-30-12-60 0z" fill="#1d5f9e"/><path d="M308 122q32-14 68 0l2 8q-36-12-72 0z" fill="#ffc438"/><circle cx="342" cy="106" r="6" fill="#ffc438"/>${face(338,158,true)}<path d="M306 196q34 14 70-4l-2 12q-32 14-64 2z" fill="#d92b57"/>`,
dust:h=>`<path d="M286 214q-22-12-10-34q-14-26 14-38q2-34 38-34q26-18 48 6q32 2 30 36q20 20 2 42q2 30-30 32q-22 16-46 4q-34 8-46-14z" fill="${h?'#cfc3b4':'#8f7d6c'}"/><path d="M376 114q32 2 30 36q20 20 2 42q2 30-30 32q-22 16-46 4q74-20 44-114z" fill="${h?'#b8a997':'#6b5a4c'}"/><g fill="${h?'#ded3c5':'#a08d7a'}"><circle cx="298" cy="136" r="17"/><circle cx="322" cy="116" r="19"/><circle cx="352" cy="112" r="18"/><circle cx="380" cy="126" r="16"/><circle cx="396" cy="156" r="15"/><circle cx="284" cy="166" r="16"/><circle cx="288" cy="200" r="17"/><circle cx="398" cy="196" r="16"/></g><g fill="${h?'#e6ddd0':'#b09c89'}"><circle cx="304" cy="150" r="7"/><circle cx="372" cy="140" r="5"/><circle cx="312" cy="206" r="6"/><circle cx="374" cy="204" r="8"/></g>${face(340,162,h)}${h?'':'<path d="M322 150l14 6M358 150l-14 6" stroke="#3a2f27" stroke-width="4" stroke-linecap="round"/>'}`,
drop:h=>`<path d="M338 100q48 56 48 88q-2 42-48 44q-46-2-48-44q0-32 48-88z" fill="#d9304f"/><path d="M338 100q48 56 48 88q-2 42-48 44q44-30 0-132z" fill="#a81d42"/><path d="M306 176q0-14 8-26" fill="none" stroke="#ff9db2" stroke-width="7" stroke-linecap="round"/><path d="M314 124q24-16 48 0l2 10q-26-12-52 0z" fill="#1d5f9e"/><path d="M316 124q-4-22 22-24q26 2 22 24q-22-12-44 0z" fill="#fff"/><path d="M352 108q10 6 8 16l-10-5z" fill="#d6e2e6"/>${face(338,176,true)}`,
crook:h=>{const c=h?'#a9c6dd':'#3f6fa8',d=h?'#86a9c6':'#2c4f80';return`<path d="M284 204q-10-60 38-76q50-12 72 30q14 44-22 66q-54 22-88-20z" fill="${c}"/><path d="M394 158q14 44-22 66q-32 12-58 4q70-10 80-70z" fill="${d}"/><path d="M300 134q-26-18-12-44M288 90l-13 13M288 90l13 11M376 134q26-18 12-44M388 90l-13 11M388 90l13 13" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/><path d="M302 200q34 24 74-6M296 180q-4-24 18-36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"/>${face(338,164,h)}${h?'':'<path d="M320 151l14 6M356 151l-14 6" stroke="#15223a" stroke-width="4" stroke-linecap="round"/>'}`}});
let th=0,view={who:'fox',happy:false,org:''};
const put=h=>{const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',h)};
const add=(h,ms)=>{const d=document.createElement('div');d.className='fx';d.innerHTML=h;$('scene').append(d);later(()=>d.remove(),ms)};
const party=n=>add(Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join(''),2200);
const DOT3={nos:[200,60],glt:[200,72],gor:[200,80],tra:[200,92],bro:[200,106],alv:[216,128],leg:[200,70],prav:[194,116],lev:[208,116],kap:[200,166],art:[222,142],ven:[178,142]};
const DOT={rot:[200,60],glo:[200,78],pis:[200,98],zel:[214,120],ton:[200,152],tol:[180,152]};
/* в середине: тарелка с едой (урок 1) или экран с путём Крошки (урок 2) */
const middle=()=>{if(th==4)return`<path d="M190 188h20v40h-20z" fill="#2b3338"/><path d="M158 226h84v8h-84z" fill="#48545a"/><circle cx="200" cy="128" r="68" fill="#2b3338"/><circle cx="200" cy="128" r="59" fill="#d8efe6"/><g transform="translate(200 128)"><g class="lens"><g transform="scale(1.300)">${MIC[view.org in MIC?view.org:'vir'][1]}</g></g></g><path d="M156 108q8-22 28-28" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/>`;if(th==0)return`<ellipse cx="200" cy="222" rx="62" ry="13" fill="#c9d8dc"/><ellipse cx="200" cy="218" rx="62" ry="12" fill="#fff"/><ellipse cx="200" cy="218" rx="46" ry="7" fill="#e3ecee"/>${['lep','yab','yai'].map((k,i)=>`<g transform="translate(${142+i*36} ${[176,170,178][i]})">${F[k][2]}</g>`).join('')}`;
const d=(th>1?DOT3:DOT)[view.org];return`<path d="M184 196h32v34h-32z" fill="#2b3338"/><path d="M164 226h72v8h-72z" fill="#48545a"/><rect x="142" y="36" width="116" height="164" rx="18" fill="#2b3338"/><rect x="150" y="44" width="100" height="148" rx="12" fill="#0f4550"/><g fill="#5cc3cd" opacity=".55"><circle cx="200" cy="64" r="14"/><path d="M192 74h16v10q24 2 28 16v84h-72v-84q4-14 28-16z"/></g>${th>1?th==2?`<path d="M200 70v32M200 102l-12 10M200 102l12 10" fill="none" stroke="#cfeef6" stroke-width="5" stroke-linecap="round"/><g class="scl" fill="#ff9d9d"><path d="M195 100q-20 0-22 34q0 16 4 18q14 0 18-8zM205 100q20 0 22 34q0 16-4 18q-14 0-18-8z"/></g>`:`<g fill="none" stroke-width="5"><path d="M194 112q-26-14-4-38" stroke="#6ea8e6"/><path d="M206 112q26-14 4-38" stroke="#ff6b84"/><path d="M208 122q24 16 0 40" stroke="#ff6b84"/><path d="M192 122q-24 16 0 40" stroke="#6ea8e6"/></g><path class="scb" d="M200 134q-22-14-16-26q9-8 16 3q7-11 16-3q6 12-16 26z" fill="#ff3d5f"/>`:`<g fill="none" stroke="#ffb09b" stroke-width="4" stroke-linecap="round"><path d="M200 66v40q4 4 10 2q12 0 8 14q-6 10-16 8v8"/><path d="M190 144h20q5 4 0 8h-20q-5 4 0 8h20"/><path d="M180 172v-38h42v34l-22 10"/></g>`}${d?`<circle cx="${d[0]}" cy="${d[1]}" r="12" fill="#ffc438" opacity=".35" class="pulse"/><circle cx="${d[0]}" cy="${d[1]}" r="6" fill="#ffc438"/>`:''}`};
/* урок 3: станция ветров на горе. Урок 4: пристань у красной реки */
const HILL=`<path d="M-600-600h1600v600h-1600z" fill="#4fb0dc"/><path d="M-600 0h1600v240h-1600z" fill="url(#sh)"/><path d="M-600 214l120-70 90 50 130-110 120 90 110-80 100 70 90-96 130 110 120-70 130 86 120-60 160 90v60h-1600z" fill="#8fc3cf"/><path d="M190 164l70-66 40 38 24-14 46 40-40-10-28 18-30-22-34 24z" fill="#fff" opacity=".75"/><path d="M-600 222q180-60 400-20q200-50 420 0q230-46 780 10v60h-1600z" fill="#5da56b"/><path d="M-600 232q300-34 700-10q300-20 900 6v40h-1600z" fill="#3f8450"/>
<path d="M22 228v-172h7v172z" fill="#7a4326"/><g class="sock"><path d="M29 56l62 8v24l-62 10z" fill="#d92b57"/><path d="M45 58l14 2v32l-14 2zM74 62l17 2v24l-17 3z" fill="#fff"/></g>
<path d="M383 228l-5-128h8l5 128z" fill="#fffaf1"/><g class="vane"><path d="M378 100q-10-26 4-46q10 24-4 46zM378 100q28 4 38 26q-26 0-38-26zM378 100q-18 22-42 20q14-22 42-20z" fill="#fffaf1" transform="translate(4 0)"/><circle cx="382" cy="100" r="6" fill="#ffc438"/></g>`;
/* ---------- урок 5: возбудители. Рисунки вокруг нуля, примерно ±26 ---------- */
const MIC={
bac:['Бактерии','<path d="M-22 6q-12 10-18 2M-20 12q-8 14-16 10M24-8q12-10 18-2" fill="none" stroke="#3f8a42" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-20)"><rect x="-26" y="-12" width="52" height="24" rx="12" fill="#6fc26a"/><path d="M-14 12h28a12 12 0 0 0 0-24q8 12-28 24z" fill="#3f8a42" opacity=".45"/><path d="M-16-5h16" stroke="#d8f5c8" stroke-width="4" stroke-linecap="round"/><circle cx="8" cy="3" r="3" fill="#2f6f35"/><circle cx="-6" cy="4" r="2.500" fill="#2f6f35"/></g>','Это крошечные живые организмы из одной клетки, похожие на палочки или шарики. Одни помогают делать кефир, другие вызывают холеру и брюшной тиф.'],
vir:['Вирусы','<g stroke="#a81d42" stroke-width="4" stroke-linecap="round"><path d="M0-26v52M-26 0h52M-18-18l36 36M18-18l-36 36"/></g><g fill="#d92b57"><circle cx="0" cy="-26" r="4"/><circle cx="0" cy="26" r="4"/><circle cx="26" cy="0" r="4"/><circle cx="-26" cy="0" r="4"/><circle cx="18" cy="-18" r="4"/><circle cx="-18" cy="18" r="4"/><circle cx="18" cy="18" r="4"/><circle cx="-18" cy="-18" r="4"/></g><circle r="17" fill="#ef5179"/><path d="M12-12a17 17 0 0 1-24 24q22-4 24-24z" fill="#a81d42" opacity=".5"/><circle cx="-6" cy="-6" r="4" fill="#ffc3d1"/>','Это частицы, которые размножаются только внутри чужой клетки. Они мельче бактерий и вызывают грипп и ветряную оспу.'],
gri:['Грибки','<path d="M-24 24q8-18 20-22t14-22M-4 2q14 2 24 14M-12 12q-14-6-14-20M8-14q12-2 18-12" fill="none" stroke="#c9b28a" stroke-width="7" stroke-linecap="round"/><g fill="#7a6a9e"><circle cx="10" cy="-24" r="6"/><circle cx="22" cy="18" r="6"/><circle cx="-26" cy="-12" r="6"/><circle cx="27" cy="-10" r="5"/></g>','К грибам относятся и шампиньоны, и плесень на хлебе. Некоторые мелкие грибки вызывают болезни кожи и ногтей.'],
pro:['Протоктисты','<path d="M-24 4q-6-20 10-22q8-10 18-2q20-4 20 12q8 14-8 20q-8 14-20 6q-18 4-20-14z" fill="#9b7fd0"/><path d="M24-8q8 14-8 20q-8 14-20 6q24-4 28-26z" fill="#6a4fa3" opacity=".6"/><circle cx="-2" cy="0" r="8" fill="#5b3f92"/><circle cx="-5" cy="-3" r="2.500" fill="#cbb8ee"/><circle cx="14" cy="-6" r="3" fill="#cbb8ee"/><circle cx="-14" cy="8" r="3" fill="#cbb8ee"/>','Это организмы простого строения, часто из одной клетки, как амёба. Один из них вызывает малярию.'],
ost:['Черви','<path d="M-28 12q8-26 20-8t18-4t18-14" fill="none" stroke="#e8b48f" stroke-width="9" stroke-linecap="round"/><path d="M-26 9q8-20 18-4" fill="none" stroke="#fff1e2" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="-14" r="2" fill="#15323a"/>','Это уже животные. Некоторые мелкие черви, например острица, живут в кишечнике и питаются за чужой счёт.']};
const mic=(k,s=1,c='')=>`<g transform="scale(${s})" class="${c}">${MIC[k][1]}</g>`;
const mbs=(a,c)=>a.map(([x,y,k,z],i)=>`<g transform="translate(${x} ${y})" opacity=".5"><g class="mb ${i%2?'l2':''}">${mic(k,z)}</g></g>`).join('');
/* урок 5: мир под микроскопом */
const MICRO=()=>`<path d="M-600-600h1600v600h-1600z" fill="#2d2a5c"/><path d="M-600 0h1600v240h-1600z" fill="url(#sm)"/><path d="M-600 190q160-60 330-10q150-60 300 6q150-66 330-10q160-50 640 14v50h-1600z" fill="#3b8f8a"/><path d="M-600 214q200-40 420-4q220-40 420 4q200-34 760 0v30h-1600z" fill="#256e6d"/><circle cx="60" cy="50" r="40" fill="#fff" opacity=".07"/><circle cx="330" cy="40" r="56" fill="#fff" opacity=".07"/>${mbs([[30,60,'vir',.9],[112,30,'bac',.8],[292,34,'gri',.9],[384,56,'pro',1]])}`;
const PIER=`<path d="M-600-600h1600v600h-1600z" fill="#5b4a8c"/><path d="M-600 0h1600v190h-1600z" fill="url(#sp)"/><circle cx="262" cy="120" r="30" fill="#ffe0a0"/><path d="M-600 160q200-50 420-10q160-50 330 0q240-54 420 0q200-40 430 6v40h-1600z" fill="#8a5a86"/><path d="M-600 172h1600v70h-1600z" fill="#c2264d"/><path class="flow wide" d="M-600 186h1600M-600 206h1600" stroke="#ff9db2" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<path d="M12 172l8-120h30l8 120z" fill="#fffaf1"/><path d="M18 82h34l2 24h-38zM14 134h42l2 24h-46z" fill="#d92b57"/><path d="M38 52h12l8 120h-14z" fill="#000" opacity=".12"/><path d="M14 46h42v8h-42z" fill="#2b3338"/><path d="M22 24h26v22h-26z" fill="#ffc438"/><path d="M18 24l17-14 17 14z" fill="#a81d42"/><path class="ray" d="M46 34l170-34v64z" fill="#ffe0a0" opacity=".4"/><path d="M-10 178q44-20 96 0z" fill="#6b4222"/>`;
if(window.Scena?.M){const D=Scena.D||{},f=(k,...a)=>D[k]?D[k](...a):'';Scena.M.stanciya??={v:f('cloud',-300,-10,1,60)+f('cloud',80,-120,1.3,80)+f('cloud',320,-60,.8,50)+f('birds',-10,'#2f6a80',34),sv:'255,250,215',at:'62% 24%',p:'pux'};Scena.M.mikro??={v:mbs([[-60,-40,'pro',1.2],[60,-90,'vir',1.3],[180,-50,'bac',1.2],[300,-110,'gri',1.2],[420,-40,'vir',1],[200,-190,'pro',1.4],[40,-220,'bac',1.3]]),sv:'150,255,225',at:'50% 48%',p:'pux'};Scena.M.pristan??={v:f('cloud',-220,-70,1.1,110)+f('cloud',240,-130,1,90)+f('birds',-20,'#3a2c5c',40),sv:'255,205,140',at:'64% 44%',p:'pyl'}}
function scene(o={}){Object.assign(view,o);
const jar=(x,c,s)=>`<g transform="translate(${x} 0)"><rect x="5" y="24" width="22" height="6" rx="2" fill="#7a4326"/><rect x="2" y="30" width="28" height="36" rx="6" fill="#dff3f6"/><path d="M2 46h28v14q0 6-6 6h-16q-6 0-6-6z" fill="${c}"/><path d="M21 46h9v14q0 6-6 6h-6q4-8 3-20z" fill="${s}"/></g>`;
const LAB=()=>`<path d="M-600-600h1600v900h-1600z" fill="#1f8a78"/><path d="M-600 200h1600v100h-1600z" fill="#156357"/>
<rect x="22" y="14" width="96" height="84" rx="12" fill="#fffaf1"/><rect x="29" y="21" width="82" height="70" rx="7" fill="url(#sg)"/><path d="M29 78q20-18 40-6q20-16 42 0v12q0 7-7 7h-68q-7 0-7-7z" fill="#6bb26a"/><path d="M68 21h5v70h-5z" fill="#fffaf1"/>
<path d="M276 66h116v7h-116z" fill="#c07a4a"/>${jar(282,'#ffc438','#d79a2c')}${jar(318,'#d92b57','#a81d42')}${jar(354,'#7ad4ee','#4fa9c6')}`;
put(`<svg data-m="${['lab','lab','stanciya','pristan','mikro'][th]}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="sg" x2="0" y2="1"><stop stop-color="#bfe9f2"/><stop offset="1" stop-color="#eaf7e0"/></linearGradient><linearGradient id="sh" x2="0" y2="1"><stop stop-color="#4fb0dc"/><stop offset="1" stop-color="#d9f1ee"/></linearGradient><linearGradient id="sm" x2="0" y2="1"><stop stop-color="#2d2a5c"/><stop offset="1" stop-color="#3f9fa0"/></linearGradient><linearGradient id="sp" x2="0" y2="1"><stop stop-color="#5b4a8c"/><stop offset=".55" stop-color="#e8839a"/><stop offset="1" stop-color="#ffc98f"/></linearGradient></defs>
${th==2?HILL:th==3?PIER:th==4?MICRO():LAB()}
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
const AC={
nos:['Волоски и слизь задерживают пыль','Холодный воздух согревается сразу после входа'],
glt:['Нос позади, гортань ещё впереди'],
gor:['Здесь рождается голос','Глотка позади, впереди трахея'],
tra:['Трубка разделяется на два бронха'],
bro:['Дыхательные пути ветвятся, как дерево'],
alv:['Кислород переходит в кровь','Мешочки похожи на гроздь винограда','Углекислый газ выходит из крови']};
const aclue=ks=>ks.map(k=>[k,R(AC[k])]);
const DO=[['s','Сидит',''],['w','Шагает',''],['r','Бежит','']];
const three=(sk,v,unit,who,h,x,why)=>({sk,t:'sort',items:mixUp(v.map((n,i)=>({n:`${n} ${unit}`,k:DO[i][0],w:i==0?'Это самое маленькое число. В покое телу нужно меньше всего кислорода.':i==1?'Это число посередине. При ходьбе мышцам нужно больше кислорода, чем в покое, но меньше, чем на бегу.':'Это самое большое число. На бегу мышцам нужно больше всего кислорода.'}))),bins:DO.map((d,i)=>({k:d[0],n:d[1],s:'',c:['#1d7f9f','#a8690a','#c2264d'][i]})),who,h,x,why});
const HAVE={ptica:[1,1,1,0],yasch:[1,1,1,0],kot:[1,1,1,1]},PART=['Ноздри','Трахея','Лёгкие','Диафрагма'],ANI={ptica:'Птица',yasch:'Ящерица',kot:'Кот'};
const G3={
organ(){return{sk:'airorg',t:'body',sys:'air',q:aclue(some(Object.keys(AIR),2)),who:'wind',h:'Где летит Ветерок?',x:'Датчики поймали сигнал. Нажми на нужное место.'}},
log(){return{sk:'airorg',t:'body',sys:'air',q:aclue(some(Object.keys(AIR),3)),who:'dust',h:'Три сигнала в пыли',x:'Пыльник закрыл обзор. Определи место по каждому сигналу.'}},
way(){return{sk:'airway',t:'path',sys:'air',way:Object.keys(AIR),odd:R(Object.keys(ODD2)),who:'wind',h:'Маршрут почты',x:'Нажимай по порядку: где воздух пролетает сначала, а где потом. Одна остановка лишняя.',hero:'Ветерок',start:'Воздух входит в тело через нос.'}},
gas(){const o=Math.random()<.5;return{sk:'gas',t:'path',sys:'gas',way:(o?GO2:GCO).map(x=>x[0]),note:Object.fromEntries(o?GO2:GCO),odd:R(Object.keys(ODD2)),who:'wind',h:o?'Посылка: кислород':'Обратная посылка',x:o?'Доставь <b>кислород</b> снаружи до мышцы. Одна остановка лишняя.':'Отправь <b>углекислый газ</b> из мышцы наружу. Одна остановка лишняя.',hero:'Посылка',start:o?'Кислород приходит с воздухом. Где он входит в тело?':'Углекислый газ образуется там, где тело получает энергию из питательных веществ: в клетке.'}},
nose(){return{sk:'nose',t:'filter',d:N(4,5),a:N(3,4),who:'wind',org:'nos',h:'Пост в носу',x:'Поймай все соринки: нажимай на них. Воздух пропускай.'}},
chest(){const g=R([['in','Лисёнок сейчас нырнёт. Помоги ему <b>набрать воздух</b>.'],['in','Лисёнок хочет понюхать цветок. Помоги ему <b>втянуть воздух</b>.'],['out','Лисёнок задувает свечи. Помоги ему <b>выдохнуть</b>.'],['out','Лисёнок дует на горячий чай. Помоги ему <b>выдохнуть</b>.']]);return{sk:'chest',t:'chest',goal:[g[0]],who:'fox',h:'Управляй дыханием',x:g[1]}},
rate(){const a=N(17,21),b=a+N(5,9),c=b+N(9,14);return three('rate',[a,b,c],'в минуту','fox','Три записи без подписи','Датчик посчитал вдохи лисёнка. Когда он сидел, когда шагал, а когда бежал?','Чем больше работают мышцы, тем больше им нужно кислорода и тем чаще дыхание.')},
again(){const b=N(18,22),v=mixUp([b,b+1,b-1,b,b+N(17,22)]);return{sk:'rate',t:'odd',v,who:'dust',h:'Странное измерение',x:'Лисёнок сидел спокойно, вдохи считали пять раз. Пыльник испортил одну запись. Какую нужно <b>измерить заново</b>?'}},
beast(){const e=mixUp([[R(['ptica','yasch']),3],[R(Object.keys(ANI)),N(0,2)]]);const m=Object.fromEntries(Object.entries(HAVE).map(([k,a])=>[k,[...a]]));e.forEach(([k,i])=>m[k][i]=1-m[k][i]);return{sk:'beast',t:'table',m,who:'dust',h:'Пыльник испортил таблицу',x:'Два знака неверны. Нажми на них, чтобы исправить. Подсказка: диафрагма бывает только у млекопитающих.'}}};
const VE=[it('Несёт кровь от сердца','a','От сердца кровь уходит по артериям.'),it('Самая толстая стенка','a','Сердце толкает кровь в артерии с силой, поэтому стенки у них толстые.'),
it('Несёт кровь к сердцу','v','К сердцу кровь возвращается по венам.'),it('Видна под кожей синеватой линией','v','Под кожей видны вены: они проходят близко к поверхности.'),
it('Стенка из одного слоя клеток','k','Самая тонкая стенка у капилляра. Сквозь неё проходят вещества.'),it('Соединяет артерию и вену','k','Между артериями и венами лежит сеть капилляров.')];
const STOP=()=>({
L:{n:'Лёгкие',c:'#f0a3a8',g:{o2:[0,1],co:[1,0]},w:{o2:'В лёгких много кислорода. Капельке пора взять его на борт.',co:'Углекислый газ нужно отдать: лёгкие выдохнут его наружу.'}},
G:{n:'Тонкий кишечник',c:'#f3b59f',g:{ed:[0,1],vo:[0,0]},w:{ed:'Здесь в кровь уходят питательные вещества. Забери их.',vo:'Волокна не проходят через стенку кишечника. Оставь их на берегу.'}},
C:{n:R(['Мышца ноги','Мозг','Кожа']),c:'#e9b48a',g:{o2:[1,0],ed:[1,0],co:[0,1]},w:{o2:'Клеткам нужен кислород. Отдай его.',ed:'Клеткам нужны питательные вещества. Отдай их.',co:'Клетки избавляются от углекислого газа. Забери его.'}}});
const stops=a=>{const s=STOP();return a.map(k=>s[k])};
const LOOP=Object.keys(RIV),turnTo=k=>{const i=LOOP.indexOf(k);return[...LOOP.slice(i),...LOOP.slice(0,i)]};
const G4={
vessel(){return{sk:'vessel',t:'sort',items:mixUp([0,2,4].flatMap(i=>[VE[i],VE[i+1]])).slice(0,5),bins:[{k:'a',n:'Артерия',s:'',c:'#c2264d'},{k:'v',n:'Вена',s:'',c:'#2d5f9e'},{k:'k',n:'Капилляр',s:'',c:'#7a4f9e'}],who:'drop',h:'Чей это портрет?',x:'Прочитай примету и выбери сосуд.',why:'Артерии от сердца, вены к сердцу, капилляры между ними.'}},
cargo(){return{sk:'cargo',t:'cargo',st:stops(R([['G','C'],['L','C'],['C','L']])),who:'drop',h:'Груз для клеток',x:'На каждой остановке реши, что взять на борт, а что отдать.'}},
cargo3(){return{sk:'cargo',t:'cargo',st:stops(['C','L','G']),who:'crook',h:'Кривоток перепутал груз',x:'Три остановки. Проверь груз на каждой.'}},
loop(){const w=turnTo(R(['prav','lev']));return{sk:'loop',t:'path',sys:'riv',way:w,odd:R(Object.keys(ODD3)),who:'drop',h:'Круг Капельки',x:`Старт: <b>${RIV[w[0]][0].toLowerCase()}</b>. Нажимай по порядку, куда плывёт кровь. Одна остановка лишняя.`,hero:'Капелька',start:'Начни с того места, которое названо в задании.'}},
swap(){let i,j;do{i=N(1,5);j=N(1,5)}while(i>=j);const w=turnTo(R(['prav','lev'])),o=[...w];[o[i],o[j]]=[o[j],o[i]];return{sk:'loop',t:'swap',sys:'riv',way:w,o,who:'crook',h:'Кривоток поменял две остановки',x:'Первая остановка верная. Найди две другие, которые стоят не на своих местах, и поменяй их.'}},
color(){return{sk:'color',t:'paint',who:'drop',h:'Раскрась реку',x:'Нажимай на сосуды. <b>Красный</b>: в крови много кислорода. <b>Синий</b>: в крови много углекислого газа.'}},
arrows(){let d;do{d={};for(const k in VES)d[k]=R([0,1])}while(Object.values(d).filter(x=>!x).length!=2);return{sk:'loop',t:'turn',d,who:'crook',h:'Кривоток развернул стрелки',x:'Два потока идут не туда. Нажми на них, чтобы повернуть.'}},
dots(){const nm=some(['Лис','Ёж','Бобёр','Козлик','Кот','Дракон'],5);let v;do{v=nm.map(()=>75+5*N(0,5))}while(new Set(v).size<4);return{sk:'dots',t:'dots',nm,v,who:'fox',h:'Пульс друзей',x:'Все посидели спокойно и посчитали удары сердца за минуту. Поставь точку для каждого.'}},
pulse(){const a=N(78,90),b=a+N(14,22),c=b+N(25,40);return three('pulse',[a,b,c],'ударов в минуту','fox','Сердце лисёнка','Перед нами три записи пульса. Когда лисёнок сидел, когда шагал, а когда бежал?','На бегу клеткам нужно больше кислорода и питательных веществ, поэтому сердце качает кровь быстрее.')}};
const LESSON3=[
()=>({t:'say',who:'wind',org:'nos',h:'Срочная доставка',x:'Ветерок работает почтальоном. Он несёт кислород каждой клетке тела, но пока не знает дороги. Покажем?',btn:'Полетели'}),
()=>({t:'bottle',who:'wind',h:'Лёгкие из бутылки',x:'Маленький шарик играет роль лёгких, а плёнка внизу: мышцы под ними. Тяни ползунок вниз и отпускай. Сделай два полных вдоха.'}),
()=>({t:'chest',goal:['in','out'],who:'wind',org:'alv',h:'А теперь по-настоящему',x:'Под лёгкими лежит мышца, диафрагма. Она и рёбра меняют место в груди.'}),
()=>({t:'gas',o:N(3,4),c:N(3,4),who:'wind',org:'alv',h:'Обмен посылками',x:'Это альвеола и кровь рядом с ней. Нажимай: кислород отправляй в кровь, а углекислый газ забирай из неё.'}),
()=>({t:'rule3',org:'nos',who:'wind'}),
G3.organ,G3.way,G3.nose,G3.chest,G3.gas,G3.rate,
()=>({t:'say',who:'dust',h:'Налетел Пыльник!',x:'Он закрыл датчики и испортил записи. Три верных ответа, и воздух снова чистый.',btn:'Разогнать пыль'}),
boss(G3.beast,3),boss(G3.log,2),boss(G3.again,1),
()=>({t:'end',who:'dust'})];
const LESSON4=[
()=>({t:'say',who:'drop',org:'prav',h:'Капелька выходит в плавание',x:'Капелька крови возит грузы по всему телу. Её толкает мотор, который не выключается даже ночью. Знаешь какой?',btn:'Показать мотор'}),
()=>({t:'heart',n:N(3,4),who:'drop',org:'lev',h:'Мотор: сердце',x:'Сердце работает как насос. Сжимай и расслабляй его по очереди.'}),
()=>({t:'look',who:'drop',h:'Три вида сосудов',x:'Нажми на каждый и посмотри, чем он отличается.'}),
()=>({t:'cargo',st:stops(['L','G','C']),who:'drop',h:'Первый рейс',x:'Нажимай на груз, чтобы взять его на борт или отдать.'}),
()=>({t:'rule4',who:'drop'}),
G4.vessel,G4.cargo,G4.loop,G4.color,G4.dots,G4.pulse,
()=>({t:'say',who:'crook',h:'Появился Кривоток!',x:'Он крутит стрелки и путает грузы. Три верных ответа, и река потечёт как надо.',btn:'Выпрямить реку'}),
boss(G4.swap,3),boss(G4.cargo3,2),boss(G4.arrows,1),
()=>({t:'end',who:'crook'})];
/* мордочка друга: spot — отметка краски или болезни */
const EAR={
l:c=>`<path d="M-20-6l-2-18 15 9zM20-6l2-18-15 9z" fill="${c}"/>`,
e:c=>`<path d="M-23 6l-3-9 5-1-3-9 7 1-1-9 7 3 2-8 6 5 3-7 3 7 6-5 2 8 7-3-1 9 7-1-3 9 5 1-3 9z" fill="#5f4634"/>`,
b:c=>`<circle cx="-16" cy="-13" r="6" fill="${c}"/><circle cx="16" cy="-13" r="6" fill="${c}"/><circle cx="-16" cy="-13" r="3" fill="#e0a57c"/><circle cx="16" cy="-13" r="3" fill="#e0a57c"/>`,
z:c=>`<path d="M-9-12q-3-10-11-12q0 10 4 15zM9-12q3-10 11-12q0 10-4 15z" fill="#7a5a34"/><path d="M-19-3l-5 7 7-1zM19-3l5 7-7-1z" fill="${c}"/>`,
k:c=>`<path d="M-19-3l1-19 13 7zM19-3l-1-19-13 7z" fill="${c}"/><path d="M-16-9l1-7 5 3zM16-9l-1-7-5 3z" fill="#f2a7b5"/>`,
s:c=>`<circle cx="-15" cy="-13" r="5" fill="#2b3338"/><circle cx="15" cy="-13" r="5" fill="#2b3338"/>`,
d:c=>`<path d="M-15-11l-3-11 9 6zM15-11l3-11-9 6z" fill="#ffc438"/><path d="M-6-14l6-11 6 11z" fill="#3f8a42"/>`};
const SNOUT={l:'<path d="M-21 4q14-4 21 8q7-12 21-8q-2 16-21 16t-21-16z" fill="#fff4e6"/>',e:'<ellipse cy="7" rx="15" ry="12" fill="#f3d9b8"/>',b:'<ellipse cy="10" rx="12" ry="8" fill="#e0b58c"/><path d="M-4 14h8v6h-8z" fill="#fff"/><path d="M0 14v6" stroke="#9a5a34"/>',z:'<ellipse cy="10" rx="10" ry="8" fill="#fff4e6"/><path d="M-3 18h6l-3 7z" fill="#fff4e6"/>',k:'<ellipse cy="11" rx="8" ry="5" fill="#cfcbdc"/><path d="M-10 10l-10-2M-10 13l-10 2M10 10l10-2M10 13l10 2" stroke="#fff"/>',s:'<path d="M-13-13l6 0 2 24h-10q-5-12 2-24zM13-13l-6 0-2 24h10q5-12-2-24z" fill="#2b3338"/><path d="M-5-15h10l3 26q-8 8-16 0z" fill="#fff"/><g fill="#fff"><circle cx="-8" cy="-1" r="4"/><circle cx="8" cy="-1" r="4"/></g>',d:'<ellipse cy="11" rx="12" ry="7" fill="#c8ec9f"/>'};
const KIN={'#f08a3b':'l','#a07a5c':'e','#9a5a34':'b','#cfc6b4':'z','#6a6580':'k','#8b949a':'s','#68b851':'d'};
const pal=(st='',c='#f08a3b',s=44)=>{const k=KIN[c];return`<svg class="pal ${st}" viewBox="-27 -28 54 55" width="${s}" height="${s}" aria-hidden="true">${EAR[k](c)}<ellipse cy="2" rx="${k=='e'?18:20}" ry="18" fill="${k=='e'?'#e3bd92':c}"/>${SNOUT[k]}<circle cx="-8" cy="-1" r="2.600" fill="#15323a"/><circle cx="8" cy="-1" r="2.600" fill="#15323a"/>${k=='d'?'<g fill="#15323a"><circle cx="-4" cy="10" r="1.500"/><circle cx="4" cy="10" r="1.500"/></g>':`<circle cy="9" r="${k=='k'?2:3}" fill="#15323a"/>`}${st?'<g fill="#d92b57"><circle cx="-14" cy="8" r="3.500"/><circle cx="14" cy="8" r="3.500"/><circle cy="-9" r="3.500"/></g>':''}</svg>`};
const ROUTE=[
['Близкий контакт','Рукопожатие, чужое полотенце или платок. Так передаётся, например, ветряная оспа.','<path d="M-34 4q14-14 28-6l10 6q8 6 2 10l-18 8q-14 0-22-8z" fill="#f3cfae"/><path d="M34 4q-14-14-28-6l-12 8q-6 8 4 9l16 7q12 0 20-8z" fill="#c98f62"/><circle cx="0" cy="4" r="5" fill="#d92b57"/>'],
['Воздух','При кашле и чихании вылетают мельчайшие капли. Так передаются грипп и туберкулёз.','<g fill="#7ad4ee"><circle cx="-26" cy="0" r="8"/><circle cx="-6" cy="-14" r="6"/><circle cx="-4" cy="10" r="7"/><circle cx="16" cy="-4" r="6"/><circle cx="30" cy="10" r="4"/><circle cx="28" cy="-16" r="4"/></g><g fill="#d92b57"><circle cx="-26" cy="0" r="3"/><circle cx="-4" cy="10" r="3"/><circle cx="16" cy="-4" r="2.500"/></g>'],
['Пища и вода','Мухи приносят бактерии на лапках, они есть и в грязной воде. Так передаются холера и брюшной тиф.','<path d="M-4-8q-16-7-18 9q2 18 14 17q4-2 8 0q12 1 14-17q-2-16-18-9z" fill="#d92b57"/><path d="M-4-8v-8" stroke="#7a4326" stroke-width="3"/><g transform="translate(16 -16)"><ellipse rx="9" ry="6" fill="#3a4047"/><g class="wing" fill="#cfe6ee" opacity=".9"><ellipse cx="-3" cy="-8" rx="4" ry="8" transform="rotate(-24)"/><ellipse cx="5" cy="-8" rx="4" ry="8" transform="rotate(24)"/></g><circle cx="10" cy="-1" r="4" fill="#a81d42"/></g>'],
['Насекомые','Малярийный комар кусает больного, а потом здорового и переносит паразита.','<ellipse cx="2" cy="2" rx="17" ry="6" fill="#5b4a3c"/><circle cx="-18" cy="0" r="7" fill="#3a3028"/><path d="M-24 3l-14 12" stroke="#3a3028" stroke-width="3" stroke-linecap="round"/><g class="wing" fill="#cfe6ee" opacity=".9"><ellipse cx="0" cy="-13" rx="7" ry="14" transform="rotate(24)"/><ellipse cx="4" cy="-12" rx="6" ry="13" transform="rotate(52)"/></g><path d="M-6 7l-8 16M2 8l0 18M10 7l10 15" fill="none" stroke="#3a3028" stroke-width="2.500" stroke-linecap="round"/><path d="M4-2v8M11-2v8" stroke="#d9c3a5" stroke-width="3"/>']];
const KB=k=>({k,n:MIC[k][0],s:'',c:{bac:'#2f7d3b',vir:'#c2264d',gri:'#7a5a24',pro:'#6a4fa3'}[k]});
const KI={
bac:[it('Помогает делать кефир и йогурт','bac','Кефир делают молочнокислые бактерии.'),it('Виновник холеры','bac','Холеру вызывают бактерии.')],
vir:[it('Размножается только внутри чужой клетки','vir','Без чужой клетки размножаться не могут вирусы.'),it('Виновник гриппа','vir','Грипп вызывает вирус.'),it('Виновник ветряной оспы','vir','Ветряную оспу вызывает вирус.')],
gri:[it('Плесень на хлебе','gri','Плесень относится к грибам.'),it('Виновник болезни ногтей','gri','Кожу и ногти чаще поражают грибки.')],
pro:[it('Родственник амёбы','pro','Амёба из протоктистов.'),it('Виновник малярии','pro','Малярию вызывает паразит из протоктистов.')]};
const HELP=[it('Бактерии в кефире','h','Они превращают молоко в кефир.'),it('Шампиньон','h','Это съедобный гриб, он идёт в пищу.'),it('Зелёная водоросль','h','Она питается сама с помощью света и никому не вредит.')],
HARM=[it('Плесень на хлебе','x','Некоторые виды плесени вредят дыханию и пищеварению. Такой хлеб не едят.'),it('Грибок на ногтях','x','Он питается за счёт хозяина и вредит ему.'),it('Бактерия холеры','x','Она вызывает опасную болезнь кишечника.'),it('Острица','x','Это паразит: живёт в кишечнике за чужой счёт.')];
const HOW={
k:[it('Вытерся чужим полотенцем','k','Возбудители остаются на личных вещах. Это близкий контакт.'),it('Взял чужой носовой платок','k','Платок личная вещь больного. Это близкий контакт.')],
a:[it('Сосед чихнул и не прикрылся','a','При чихании капли летят по воздуху.'),it('Рядом долго кашляли','a','С кашлем вылетают мелкие капли. Их путь через воздух.')],
f:[it('Муха посидела на пирожке','f','Муха принесла бактерии на лапках, и они попали в пищу.'),it('Выпил воды из канала','f','В такой воде могут быть бактерии. Это путь через воду.')],
i:[it('Укусил малярийный комар','i','Паразита перенесло насекомое.')]};
const PAL=[['Лис','Лиса','Лисом','#f08a3b'],['Ёж','Ежа','Ежом','#a07a5c'],['Бобёр','Бобра','Бобром','#9a5a34'],['Козлик','Козлика','Козликом','#cfc6b4'],['Кот','Кота','Котом','#6a6580'],['Барсук','Барсука','Барсуком','#8b949a'],['Дракон','Дракона','Драконом','#68b851']];
const G5={
kind(){return{sk:'kind',t:'sort',items:mixUp([R(KI.bac),R(KI.vir),R(KI.gri),R(KI.pro),KI.vir[0]].filter((x,i,a)=>a.indexOf(x)==i)),bins:['bac','vir','gri','pro'].map(KB),who:'lupa',h:'Картотека Лупы',x:'Прочитай запись и отправь её в нужную папку.',why:'Виновники у болезней разные. Поэтому и лечат их по-разному, а чем лечить, решает врач.'}},
good(){return{sk:'good',t:'sort',items:mixUp([...some(HELP,2),...some(HARM,3)]),bins:[{k:'h',n:'Не вредит',s:'или даже помогает',c:'#2f7d3b'},{k:'x',n:'Вредит',s:'здоровью',c:'#c2264d'}],who:'lupa',org:'bac',h:'Все ли виноваты?',x:'Среди крошечных организмов и их родни есть и полезные. Не обвини невиновных!',why:'Паразит живёт за счёт хозяина и вредит ему. А большинство мелких организмов людям не враги.'}},
way(){return{sk:'way',t:'sort',items:mixUp([...mixUp([R(HOW.k),R(HOW.a),R(HOW.f)]),R([...HOW.k,...HOW.a,...HOW.f]),HOW.i[0]].filter((x,i,a)=>a.indexOf(x)==i)),bins:[{k:'k',n:'Контакт',s:'',c:'#a8690a'},{k:'a',n:'Воздух',s:'',c:'#1d7f9f'},{k:'f',n:'Пища и вода',s:'',c:'#2f7d3b'},{k:'i',n:'Насекомые',s:'',c:'#6a4fa3'}],who:'lupa',h:'Как он сюда попал?',x:'Определи, каким путём пришёл возбудитель.',why:'Путей четыре. Если знаешь путь, его можно перекрыть.'}},
hunt(){const g=R(['bac','vir','gri']);return{sk:'spot',t:'hunt',g,k:mixUp([...Array(4).fill(g),...some(['bac','vir','gri','pro'].filter(x=>x!=g).flatMap(x=>[x,x]),5)]),who:'lupa',org:g,h:'Под микроскопом',x:`Поймай все <b>${MIC[g][0].toLowerCase()}</b>. Остальных не трогай.`}},
chain(){const [s,m,r]=R([[1,1,3],[2,1,2],[2,1,3],[1,2,2],[1,1,4]]);return{sk:'chain',t:'chain',s,m,r,who:'lupa',h:'Сколько станет завтра?',x:`${s==1?'Сегодня болеет <b>один</b> друг':'Сегодня болеют <b>двое</b> друзей'}. Каждый больной за день заражает ${m==1?'<b>одного</b> нового':'<b>двух</b> новых'}. Сколько всего заболеет через <b>${pl(r,'день','дня','дней')}</b>?`}},
case_(n=3){const p=some(PAL,n+2),c=p.slice(0,n+1),cl=c.slice(1).map((x,i)=>{const b=c[i];return R([`${x[0]} допил сок за ${b[2]} и потом заболел.`,`${x[0]} сидел рядом, когда чихал ${b[0]}. Потом заболел и сам.`,`${x[0]} вытерся полотенцем ${b[1]} и потом заболел.`])});return{sk:'case',t:'case',p:mixUp(p),way:c.map(x=>x[0]),clues:mixUp([`${c[0][0]} вернулся из поездки уже с насморком.`,...cl,`${p[n+1][0]} всю неделю был дома один и здоров.`])}},
case3(){return{...G5.case_(3),who:'lupa',h:'Дело о насморке',x:'Прочитай показания и нажимай на друзей по порядку: кто заболел первым, кто за ним. Один здесь ни при чём.'}},
case4(){return{...G5.case_(4),who:'chih',h:'Апчхи запутал следы',x:'Показания перемешаны. Восстанови всю цепочку, от первого заболевшего до последнего.'}},
proof(){return{sk:'proof',t:'proof',who:'chih',h:'Дело о малярии',x:'Раньше думали, что малярия бывает от <b>плохого воздуха</b>. Настрой два домика и докажи, кто виноват на самом деле.'}}};
const LESSON5=[
()=>({t:'say',who:'lupa',org:'vir',h:'Куда пропали друзья?',x:'Полкласса болеет. Кто-то невидимый ходит от одного к другому. Детектив Лупа берётся за дело, ей нужен помощник.',btn:'Начать расследование'}),
()=>({t:'zoom',who:'lupa',org:'bac',h:'Чистая ли лапа?',x:'На вид да. Тяни ползунок и увеличивай.'}),
()=>({t:'spread',who:'lupa',h:'Опыт с краской',x:'У одного из друзей на лапе краска. В каждом круге все, у кого есть краска, жмут лапу одному новому другу. Нажимай на тех, кому пожали.'}),
()=>({t:'kinds',who:'lupa',h:'Подозреваемые',x:'Нажми на каждого и рассмотри в микроскоп.'}),
()=>({t:'rule5',who:'lupa'}),
G5.kind,G5.good,G5.way,G5.hunt,G5.chain,G5.case3,
()=>({t:'say',who:'chih',h:'Ворвался Апчхи!',x:'Он чихает на улики и путает следы. Три верных ответа, и дело раскрыто.',btn:'Раскрыть дело'}),
boss(G5.proof,3),boss(()=>({...G5.way(),who:'chih'}),2),boss(G5.case4,1),
()=>({t:'end',who:'chih'})];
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
organ:'Узнавать орган по работе',path:'Помнить путь пищи',gate:'Различать путь воздуха и пищи',blood:'Понимать, что уходит в кровь',model:'Понимать модель',zoo:'Сравнивать животных',
airorg:'Узнавать органы дыхания',airway:'Помнить путь воздуха',gas:'Понимать обмен газов',nose:'Понимать работу носа',chest:'Управлять вдохом и выдохом',rate:'Читать частоту дыхания',beast:'Сравнивать дыхание животных',
vessel:'Различать сосуды',cargo:'Понимать, что возит кровь',loop:'Помнить круг крови',color:'Различать кровь по газам',dots:'Строить точечную диаграмму',pulse:'Понимать пульс',
kind:'Различать возбудителей',good:'Отличать вредных от полезных',way:'Узнавать путь заражения',spot:'Узнавать под микроскопом',chain:'Предсказывать распространение',case:'Находить источник болезни',proof:'Ставить честный опыт'};
const POOL={group:[G1.sort],job:[()=>G1.job('c'),()=>G1.job('b'),()=>G1.job('v')],plate:[G1.gap,G1.plate,G1.plate2],water:[G1.water],chart:[G1.chart],label:[G1.label],organ:[G2.organ,G2.log],path:[G2.path,G2.swap],gate:[G2.gate],blood:[G2.blood],model:[G2.model],zoo:[G2.zoo],airorg:[G3.organ,G3.log],airway:[G3.way],gas:[G3.gas],nose:[G3.nose],chest:[G3.chest],rate:[G3.rate,G3.again],beast:[G3.beast],vessel:[G4.vessel],cargo:[G4.cargo,G4.cargo3],loop:[G4.loop,G4.swap,G4.arrows],color:[G4.color],dots:[G4.dots],pulse:[G4.pulse],kind:[G5.kind],good:[G5.good],way:[G5.way],spot:[G5.hunt],chain:[G5.chain],case:[G5.case3,G5.case4],proof:[G5.proof]};
const L=[
{n:INFO.les[0],d:'Рациональное питание',st:LESSON1,sk:INFO.sk[0],hp:n=>'Вихрь кружит, осталось: '+pl(n,'ответ','ответа','ответов'),end:['Вихрь утих!','Лисёнок с хорошей тарелкой доиграл матч до конца.']},
{n:INFO.les[1],d:'Пищеварительная система',st:LESSON2,sk:INFO.sk[1],hp:n=>'Кавардак держится: '+pl(n,'ответ','ответа','ответов'),end:['Маршрут открыт!','Кавардак распутался, а завтрак стал силой для нового дня.']},
{n:INFO.les[2],d:'Дыхательная система',st:LESSON3,sk:INFO.sk[2],hp:n=>'Пыль ещё летает: '+pl(n,'ответ','ответа','ответов'),end:['Воздух чистый!','Пыльник осел на полку, а Ветерок доставил кислород каждой клетке.']},
{n:INFO.les[3],d:'Кровеносная система',st:LESSON4,sk:INFO.sk[3],hp:n=>'Кривоток ещё крутит: '+pl(n,'ответ','ответа','ответов'),end:['Река течёт!','Кривоток распрямился, а Капелька пошла на новый круг.']},
{n:INFO.les[4],d:'Инфекционные заболевания',st:LESSON5,sk:INFO.sk[4],hp:n=>'Апчхи ещё чихает: '+pl(n,'ответ','ответа','ответов'),end:['Дело раскрыто!','Апчхи достал платок, а Лупа записала в картотеку всех невидимых гостей.']}];
const SOON=[['Крепкий щит','Как остановить болезнь'],['Внутренняя охрана','Как организм борется с болезнями']];

/* ---------- состояние ---------- */
const KEY='atlas-sci';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T,train=null,first=true,ti=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON, idx=()=>train?ti:S.i;
const open=c=>{train=null;A.c=c;if(c<0){save();return home()}th=c;S=A.L[c];LESSON=L[c].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;save();show()};
function home(){th=0;view.org='';$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'fox',happy:true,org:''});$('panel').scrollTop=0;
$('in').innerHTML=L.map((l,i)=>{const p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return({0:'<h2>Пищеварительная система</h2>',2:'<h2 class="ch">Дыхание и кровь</h2>',4:'<h2 class="ch">Заболевания</h2>'}[i]||'')+`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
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

/* круг крови: нажатие меняет сосуд, проверка возвращает текст победы */
const river=(pic,tap,check,fin,name)=>{const draw=()=>{$('w').innerHTML=pic();all('[data-v]',e=>{e.onclick=()=>{tap(e.dataset.v);clear();draw()};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}});$('w').append(btn(name,()=>{const t=check();if(t){$('w').innerHTML=fin();win(t)}}))};draw()};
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

body(){let n=0;const ok=[];const draw=()=>{const q=T.q[n];$('w').innerHTML=(q?`<div class="sig"><small>Сигнал ${n+1} из ${T.q.length}</small>${q[1]}</div>`:'')+man('',!!q,ok,T.sys);
all('[data-g]',e=>{e.onclick=()=>{const g=e.dataset.g;if(g!=q[0])return lose(`Это ${sysOf()[g][0].toLowerCase()}`,`${up(sysOf()[g][1])}. Сигнал про другое место.`);
ok.push(g);n++;clear();draw();scene({org:g});if(n==T.q.length)return win(T.q.map(x=>`${sysOf()[x[0]][0]}: ${sysOf()[x[0]][1]}.`).join('<br>'));beep(520)};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}})};draw()},

path(){let n=0;const P=sysOf(),W=T.way||WAY,X=T.sys=='riv'?ODD3:T.sys?ODD2:ODD,c=mixUp([...W,T.odd]),name=k=>(P[k]||X[k])[0],say=k=>T.note?T.note[k]:P[k][1];const draw=()=>{$('w').innerHTML=`<ol class="way">${W.map((k,i)=>`<li class="${i<n?'on':''}">${i<n?P[k][0]:i+1}</li>`).join('')}</ol><div class="opts">${c.map(k=>`<button class="tl" data-r="${k}" ${W.indexOf(k)>-1&&W.indexOf(k)<n||n>5?'disabled':''}>${name(k)}</button>`).join('')}</div>`;
all('[data-r]',e=>e.onclick=()=>{const k=e.dataset.r;if(k!=W[n])return lose(X[k]?`${name(k)}: лишняя остановка`:`${name(k)}: ещё рано`,X[k]?up(X[k][1])+'.':n?`${T.hero||'Крошка'} сейчас здесь: ${P[W[n-1]][0].toLowerCase()}. Вспомни: ${say(W[n-1])}.`:T.start||'Пища начинает путь там, где её жуют.');
scene({org:k});n++;beep(340+50*n);clear();draw();if(n==6)win(`Маршрут открыт. ${name(T.odd)} не участвует: ${X[T.odd][1]}.`)})};draw()},

swap(){let p=-1;const P=sysOf(),W=T.way||WAY,o=[...T.o];const draw=d=>{$('w').innerHTML=`<div class="opts one">${o.map((k,i)=>`<button data-r="${i}" class="${p==i?'sel':''}" ${d?'disabled':''}><b>${i+1}</b> ${P[k][0]}</button>`).join('')}</div>`;
all('[data-r]',e=>e.onclick=()=>{const i=+e.dataset.r;clear();if(p<0)p=i;else{[o[p],o[i]]=[o[i],o[p]];p=-1}beep(440);draw()});
if(!d)$('w').append(btn('Проверить маршрут',()=>{const i=o.findIndex((k,i)=>k!=W[i]);if(i<0){p=-1;draw(1);return win(W.map(k=>P[k][0]).join(', ')+'.')}
lose(`Проверь место ${i+1}`,i?`Перед ним ${P[o[i-1]][0].toLowerCase()}: ${P[o[i-1]][1]}. Что должно быть следующим?`:T.sys?`Круг начинается здесь: ${P[W[0]][0].toLowerCase()}.`:'Путь начинается там, где пищу жуют.')}))};draw()},

/* ---------- уроки 3 и 4: дыхание ---------- */
/* модель из бутылки: тянешь плёнку вниз, шарик внутри надувается */
bottle(){let n=0,down=false,ok=false;$('w').innerHTML=`<svg class="pic mod" viewBox="0 0 320 216" aria-hidden="true"><g class="air" fill="none" stroke="#2f9fc4" stroke-width="4" stroke-linecap="round"><path d="M136 14q-14 6-26 2M184 14q14 6 26 2M160 4v10"/></g><path d="M146 22h28v22q36 14 36 48v80h-100v-80q0-34 36-48z" fill="#bfe6f2" opacity=".75"/><path d="M194 60q12 14 12 34v78h-18z" fill="#fff" opacity=".45"/><path d="M143 18h34v12h-34z" fill="#1d7f9f"/><path d="M156 30h8v22h-8z" fill="#a81d42"/><g id="bal" style="transform-origin:160px 50px"><path d="M160 48q24 6 24 32t-24 34q-24-8-24-34t24-32z" fill="#d92b57"/><path d="M148 66q4-8 10-9" stroke="#ff9db2" stroke-width="5" stroke-linecap="round" fill="none"/></g><path id="mem" fill="#ffc438" stroke="#c98a14" stroke-width="3"/></svg><label class="rng"><span>Потяни плёнку</span><input type="range" min="0" max="100" value="0" aria-label="Потянуть плёнку вниз"></label><p id="ru" class="cap">Плёнка на месте.</p>`;
const i=$('w').querySelector('input'),set=v=>{$('bal').style.transform=`scale(${(.62+v*.0085).toFixed(3)},${(.6+v*.0068).toFixed(3)})`;$('mem').setAttribute('d',`M108 168q52 ${-22+v*.86} 104 0v8q-52 ${-14+v*.92}-104 0z`);$('w').querySelector('.air').style.transform=`translateY(${v*.1}px)`};set(0);
i.oninput=()=>{const v=+i.value;set(v);if(v>92&&!down){down=true;Zvuk.sail();$('ru').innerHTML='Внутри стало просторнее, воздух <b>вошёл</b> в шарик. Это вдох. Теперь отпускай.'}
if(v<8&&down){down=false;n++;beep(420+80*n);$('ru').innerHTML='Места стало меньше, воздух <b>вышел</b>. Это выдох.'+(n<2?' Ещё разок!':'');if(n>1&&!ok){ok=true;win('Лёгкие сами не надуваются. Сначала вокруг них становится больше места, потом входит воздух.')}}}},

chest(){let n=0,d=T.goal[0]=='in'?0:1,r=d;const nm={in:'вдох',out:'выдох'};
$('w').innerHTML=`<div class="sig" id="gl"></div><svg class="pic chest" viewBox="0 0 320 216" aria-hidden="true"><path d="M136 0h48v22q74 6 92 54v140h-232v-140q18-48 92-54z" fill="#f3cfae"/><path d="M196 24q64 10 80 52v140h-30v-130q-10-46-50-62z" fill="#e3b48d"/><path d="M155 0h10v52h-10z" fill="#fff" stroke="#c96a76" stroke-width="2"/><g class="lg" fill="#ec8f98" stroke="#b9586a" stroke-width="2"><path d="M152 46q-46-6-54 60q-4 40 4 48q34 0 50-14q4-54 0-94z"/><path d="M168 46q46-6 54 60q4 40-4 48q-34 0-50-14q-4-54 0-94z"/></g><g class="rb" fill="none" stroke="#fffaf1" stroke-width="6" stroke-linecap="round">${[0,1,2,3].map(i=>`<path d="M150 ${58+i*24}q-52-8-70 ${22+i*2}M170 ${58+i*24}q52-8 70 ${22+i*2}"/>`).join('')}</g><path class="df" d="M66 190q94-72 188 0" fill="none" stroke="#a8432f" stroke-width="11" stroke-linecap="round"/><g class="ar" fill="none" stroke="#2f9fc4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M110 6v32M100 28l10 12 10-12M210 6v32M200 28l10 12 10-12"/></g></svg><div class="opts" style="margin-top:10px"><button class="tl" data-a="d"></button><button class="tl" data-a="r"></button></div>`;
const c=$('w').querySelector('.chest'),paint=()=>{c.setAttribute('class',`pic chest ${d?'dn':''} ${r?'up':''}`);$('gl').innerHTML=n<T.goal.length?`<small>Задача${T.goal.length>1?` ${n+1} из ${T.goal.length}`:''}</small>Сделай ${nm[T.goal[n]]}`:'Дыхание налажено';$('w').querySelector('[data-a=d]').textContent=d?'Диафрагму вверх':'Диафрагму вниз';$('w').querySelector('[data-a=r]').textContent=r?'Опустить рёбра':'Поднять рёбра'};paint();
all('[data-a]',e=>e.onclick=()=>{e.dataset.a=='d'?d=1-d:r=1-r;beep(d+r?360+70*(d+r):320);clear();paint()});
const g=btn('Готово',()=>{const w=T.goal[n]=='in'?1:0;if(d!=w)return lose('Диафрагма не там',w?'Для вдоха она опускается: так лёгким становится просторнее.':'Для выдоха она поднимается и выталкивает воздух.');
if(r!=w)return lose('Проверь рёбра',w?'При вдохе рёбра идут вверх и в стороны. Так в груди больше места.':'При выдохе рёбра опускаются, места становится меньше.');
Zvuk.sail();c.classList.add(w?'in':'out');n++;if(n<T.goal.length){clear();paint();c.classList.add(w?'in':'out');$('fb').innerHTML='<div class="fb ok"><b>Воздух вошёл!</b>Теперь наоборот.</div>';seen();return}
g.remove();all('button',b=>b.disabled=true);paint();c.classList.add(w?'in':'out');win(T.goal.length>1?'Вдох: диафрагма вниз, рёбра вверх, места больше. Выдох: всё возвращается, места меньше.':w?'Диафрагма вниз, рёбра вверх и в стороны: места больше, воздух входит.':'Диафрагма вверх, рёбра вниз: места меньше, воздух выходит.')});$('w').append(g)},

/* газообмен: кислород вниз в кровь, углекислый газ вверх в альвеолу */
gas(){const U=[...Array.from({length:T.o},(_,i)=>({k:'o',x:160+(i-(T.o-1)/2)*44,y:44+(i%2)*26})),...Array.from({length:T.c},(_,i)=>({k:'c',x:44+i*42,y:181}))];let left=U.length;
$('w').innerHTML=`<svg class="cav" viewBox="0 0 320 220" role="group" aria-label="Альвеола и кровь"><rect width="320" height="220" rx="18" fill="#f3b59f"/><path d="M24 0q-14 128 136 132q150-4 136-132z" fill="#d8f1f8" stroke="#d9776a" stroke-width="7"/><rect id="rv" y="152" width="320" height="58" fill="#2d5f9e"/><path d="M0 181h320" stroke="#fff" stroke-width="5" stroke-linecap="round" class="flow" opacity=".3"/><path d="M0 150h320M0 212h320" stroke="#d9776a" stroke-width="6"/><text x="12" y="204" class="lb">кровь</text><text x="250" y="24" class="lb" style="fill:#15323a;text-anchor:middle">альвеола</text>
${U.map((u,i)=>`<g data-u="${i}" role="button" tabindex="0" aria-label="${u.k=='o'?'Кислород':'Углекислый газ'}" class="mv" style="transform:translate(${u.x}px,${u.y}px)"><circle r="21" fill="transparent"/><circle r="14" fill="${u.k=='o'?'#ff5a6e':'#6d7f8c'}" stroke="#fff" stroke-width="3"/><circle cx="-4" cy="-5" r="3.500" fill="#fff" opacity=".7"/></g>`).join('')}</svg><p class="key"><i style="background:#ff5a6e"></i>кислород <i style="background:#6d7f8c"></i>углекислый газ</p>`;
all('[data-u]',e=>{e.onclick=()=>{const i=+e.dataset.u,u=U[i];if(u.go)return;u.go=1;left--;const j=U.filter(x=>x.k==u.k&&x.go).length-1;e.style.transform=u.k=='o'?`translate(${300-j*34}px,${170+j%2*18}px)`:`translate(${100+j*38}px,${88-(j%2)*18}px)`;beep(u.k=='o'?520+40*j:330-20*j);if(U.filter(x=>x.k=='o').every(x=>x.go))$('rv').style.fill='#c2264d';
if(!left)win('Кровь отдала углекислый газ и набрала кислород. Стенки у альвеол и мелких сосудов очень тонкие, поэтому газы проходят сквозь них.')};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}})},

rule3(){let n=0;const W=Object.keys(AIR);$('w').innerHTML='<h2>Секрет дыхания</h2><p>Воздух доставляет <b>кислород в кровь</b>, а обратно уносит <b>углекислый газ</b>.</p><div id="ru"></div>';
const d=()=>{const k=W[n];scene({org:k});$('ru').innerHTML=man(k,false,W.slice(0,n),'air')+`<p style="min-height:78px"><b>${n+1}. ${AIR[k][0]}</b><br>${up(AIR[k][1])}.</p>`};d();
$('w').append(btn('Лететь дальше',()=>{n=(n+1)%6;beep(360+50*n);d()},'alt'),btn('Понятно, за работу',next))},

/* пост в носу: соринки плавают вместе с воздухом */
filter(){const K=mixUp([...Array(T.d).fill('d'),...Array(T.a).fill('a')]),at=K.map((k,i)=>({k,x:40+(i%5)*60+N(-6,6),y:42+(i/5|0)*62+N(-8,8),c:N(0,2)}));let left=T.d,got=0;
$('w').innerHTML=`<svg class="cav" viewBox="0 0 320 210" role="group" aria-label="Носовая полость"><rect width="320" height="210" rx="18" fill="#f3b59f"/><path d="M0 0h320v12q-40 14-80 0t-80 0t-80 0t-80 0z" fill="#e08a7c"/><g stroke="#7a4326" stroke-width="3" stroke-linecap="round" fill="none">${Array.from({length:15},(_,i)=>`<path class="hair" style="animation-delay:${-i*.23}s" d="M${14+i*21} 184q${i%2?6:-6}-16 ${i%2?-2:2}-30"/>`).join('')}</g><path d="M0 176q40-10 80 0t80 0t80 0t80 0v16q0 18-18 18h-284q-18 0-18-18z" fill="#bfe3b0"/>
${at.map((p,i)=>`<g data-u="${i}" data-k="${p.k}" role="button" tabindex="0" aria-label="${p.k=='d'?'Соринка':'Воздух'}" class="mv" style="transform:translate(${p.x}px,${p.y}px)"><g class="drift" style="animation-delay:${-i*.7}s"><circle r="25" fill="transparent"/>${p.k=='a'?'<circle r="15" fill="#e6fbff" stroke="#7ad4ee" stroke-width="3"/><path d="M-7-3q4-6 9-5" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/>':['<path d="M-13 2l5-12 8 4 10-3 3 12-7 9-13 1z" fill="#6b5a4c"/><circle cx="-3" cy="0" r="3" fill="#978373"/>','<circle r="11" fill="#e0a21c"/><g stroke="#a8690a" stroke-width="3" stroke-linecap="round"><path d="M0-15v5M0 10v5M-15 0h5M10 0h5M-10-10l3 3M10 10l-3-3M10-10l-3 3M-10 10l3-3"/></g>','<path d="M-12 6q-4-12 6-14q8-8 14 2q8 6 2 14q-10 8-22-2z" fill="#3a4047"/><circle cx="3" cy="-3" r="3" fill="#6d7780"/>'][p.c]}</g></g>`).join('')}</svg><p class="key"><i style="background:#7ad4ee"></i>воздух <i style="background:#6b5a4c"></i>пыль <i style="background:#e0a21c"></i>пыльца <i style="background:#3a4047"></i>сажа</p>`;
all('[data-u]',e=>{e.onclick=()=>{const i=+e.dataset.u,p=at[i];if(p.go)return;if(p.k=='a')return lose('Это воздух','Чистый воздух пропускаем в глотку. Ловим только пыль, пыльцу и сажу.');p.go=1;left--;e.classList.add('stuck');e.style.transform=`translate(${40+got++*56}px,190px) scale(.8)`;beep(360+45*got);clear();
if(!left){at.forEach((q,j)=>{if(q.k=='a')$('w').querySelector(`[data-u="${j}"]`).style.transform=`translate(360px,${q.y}px)`});win('Волоски и слизь задержали соринки, а воздух согрелся и полетел дальше. Поэтому дышать носом лучше, чем ртом.')}};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}})},

odd(){const m=Math.max(...T.v),i0=T.v.indexOf(m);$('w').innerHTML=`<div class="bars5">${T.v.map((n,i)=>`<button data-o="${i}" aria-label="Измерение ${i+1}: ${n}"><span><i style="height:${n/45*100}%"></i></span><b>${n}</b></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const i=+e.dataset.o;if(i!=i0)return lose('Эта запись похожа на другие',`Здесь ${T.v[i]}, а соседние почти такие же. Ищи столбик, который резко отличается.`);all('button',b=>b.disabled=true);e.classList.add('sel');win(`${m} сильно отличается от остальных. Такой результат не выбрасывают молча, а измеряют ещё раз.`)})},

table(){const m=JSON.parse(JSON.stringify(T.m)),draw=d=>{$('w').innerHTML=`<div class="tbl"><span></span>${Object.values(ANI).map(p=>`<b>${p}</b>`).join('')}${PART.map((p,i)=>`<b class="an">${p}</b>${Object.keys(ANI).map(k=>{const v=m[k][i];return`<button data-c="${k},${i}" class="${v?'yes':'no'}" aria-label="${ANI[k]}, ${p.toLowerCase()}: ${v?'есть':'нет'}" ${d?'disabled':''}>${v?'+':'−'}</button>`}).join('')}`).join('')}</div>`;
all('[data-c]',e=>e.onclick=()=>{const [k,i]=e.dataset.c.split(',');m[k][i]=1-m[k][i];beep(m[k][i]?560:380);clear();draw()});
if(!d)$('w').append(btn('Таблица верна',()=>{for(const k in HAVE)for(let i=0;i<4;i++)if(m[k][i]!=HAVE[k][i])return lose(`Проверь столбик «${ANI[k]}»`,i==3?k=='kot'?'Кот млекопитающее, значит, диафрагма у него есть.':`${ANI[k]} не относится к млекопитающим. Диафрагмы, как у нас, здесь нет.`:`Воздух у этих животных идёт так же, как у нас: через ноздри, по трахее, в лёгкие. Всё это есть у всех троих.`);
draw(1);win('Ноздри, трахея и лёгкие есть у всех троих. Диафрагма только у кота. Дыхание у позвоночных устроено похоже, но не одинаково.')}))};draw()},

/* ---------- кровь ---------- */
heart(){let full=1,n=0;$('w').innerHTML=`<svg class="pic hrt full" viewBox="0 0 320 210" aria-hidden="true"><path d="M0 58h112v34h-112z" fill="#2d5f9e"/><path d="M208 58h112v34h-112z" fill="#c2264d"/><path class="flow fv" d="M6 75h110" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path class="flow fa" d="M206 75h110" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g class="pump"><path d="M160 200C70 150 68 58 114 50Q146 48 160 78Q174 48 206 50C252 58 250 150 160 200Z" fill="#d9485f"/><path d="M206 50C252 58 250 150 160 200Q214 130 206 50Z" fill="#a81d42" opacity=".5"/><path class="fill" d="M160 182C92 142 92 74 118 68Q146 68 160 98Q174 68 202 68C228 74 228 142 160 182Z" fill="#8c1230"/><path d="M104 70q-14 8-12 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/></g><text x="52" y="48" class="vt">вена</text><text x="268" y="48" class="vt">артерия</text></svg><p class="cap" id="ru">Сердце полное. Что дальше?</p><div class="opts"><button class="tl" data-a="1">Сжать</button><button class="tl" data-a="0">Расслабить</button></div>`;
const s=$('w').querySelector('svg');all('[data-a]',e=>e.onclick=()=>{const q=+e.dataset.a;if(q&&!full)return hint('Сердце пустое','Дай ему расслабиться: тогда из вен придёт новая кровь.');if(!q&&full)return hint('Сердце уже полное','Теперь его нужно сжать, чтобы вытолкнуть кровь.');clear();full=1-full;s.setAttribute('class','pic hrt '+(full?'full':'sq'));
if(q){n++;Zvuk.knock();$('ru').innerHTML=`Сжалось: кровь ушла в <b>артерию</b>. Ударов: ${n} из ${T.n}.`;if(n==T.n){all('button',b=>b.disabled=true);win('Сжалось: кровь ушла в артерии. Расслабилось: кровь пришла из вен. Это и есть удар сердца, и он повторяется всю жизнь, даже во сне.')}}else{Zvuk.pour(2);$('ru').innerHTML='Расслабилось: из <b>вены</b> пришла новая кровь.'}})},

look(){const C=[['a','Артерия','Несёт кровь <b>от сердца</b>. Стенка толстая: сердце толкает кровь с силой.','#c2264d',13],['v','Вена','Несёт кровь <b>к сердцу</b>. Стенка тоньше, чем у артерии.','#2d5f9e',6],['k','Капилляр','Соединяет артерии и вены. Стенка в <b>один слой клеток</b>, поэтому вещества проходят сквозь неё.','#7a4f9e',2]],got=new Set();
$('w').innerHTML=`<div class="tubes">${C.map(([k,n,,c,w])=>`<button data-o="${k}"><svg viewBox="0 0 96 96" aria-hidden="true"><path d="M${k=='k'?38:18} 30v66h${k=='k'?20:60}v-66z" fill="${c}"/><path d="M${k=='k'?48:52} 30v66h${k=='k'?10:26}v-66z" fill="#000" opacity=".18"/><ellipse cx="48" cy="30" rx="${k=='k'?10:30}" ry="${k=='k'?6:15}" fill="${c}" stroke="#fff" stroke-width="1.500"/><ellipse cx="48" cy="30" rx="${(k=='k'?10:30)-w}" ry="${Math.max(3,(k=='k'?6:15)-w*.6)}" fill="#5d0f24"/><path d="M48 90v-44" stroke="#fff" stroke-width="5" stroke-linecap="round" class="flow ${k=='v'?'back':''}"/></svg><b>${n}</b></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const x=C.find(y=>y[0]==e.dataset.o);got.add(x[0]);e.classList.add('sel');beep(420+70*got.size);$('fb').innerHTML=`<div class="fb ok"><b>${x[1]}</b><span>${x[2]}</span></div>`;if(got.size==3)$('fb').append(btn('Дальше',next));seen()})},

cargo(){const NM={o2:'Кислород',co:'Углекислый газ',ed:'Питательные вещества',vo:'Волокна'},CL={o2:'#ff5a6e',co:'#6d7f8c',ed:'#ffc438',vo:'#3f8a42'};let n=0;
const stop=()=>{const s=T.st[n],ks=Object.keys(s.g),on=Object.fromEntries(ks.map(k=>[k,s.g[k][0]])),pos=(k,i)=>on[k]?`translate(${118+i*36}px,150px)`:`translate(${92+i*66}px,50px)`;
$('w').innerHTML=`<div class="sig"><small>Остановка ${n+1} из ${T.st.length}</small>${s.n}</div><svg class="cav" viewBox="0 0 320 196" aria-hidden="true"><rect width="320" height="196" rx="18" fill="#c2264d"/><path d="M0 0h320v80q-40 14-80 0t-80 0t-80 0t-80 0z" fill="${s.c}"/><path d="M0 80q40 14 80 0t80 0t80 0t80 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M0 178h320M0 116h320" stroke="#fff" stroke-width="5" stroke-linecap="round" class="flow" opacity=".3"/><g class="boat"><path d="M66 128h188q-6 52-44 52h-100q-38 0-44-52z" fill="#8c1230"/><path d="M66 128h188l-3 12h-182z" fill="#ff8fa3"/><circle cx="88" cy="152" r="5" fill="#fff"/><circle cx="88" cy="153" r="2.500" fill="#15323a"/><path d="M80 164q8 6 16 0" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></g>${ks.map((k,i)=>`<g class="mv" data-g="${k}" style="transform:${pos(k,i)}"><circle r="15" fill="${CL[k]}" stroke="#fff" stroke-width="3"/><circle cx="-4" cy="-5" r="3.500" fill="#fff" opacity=".7"/></g>`).join('')}</svg><div class="crg">${ks.map(k=>`<button data-a="${k}"></button>`).join('')}</div>`;
const lab=()=>all('[data-a]',e=>{const k=e.dataset.a;e.innerHTML=`<i style="background:${CL[k]}"></i><b>${NM[k]}</b><span>${on[k]?'на борту':'на берегу'}</span>`;e.classList.toggle('sel',!!on[k])});lab();
all('[data-a]',e=>e.onclick=()=>{const k=e.dataset.a;on[k]=1-on[k];$('w').querySelector(`[data-g=${k}]`).style.transform=pos(k,ks.indexOf(k));beep(on[k]?560:400);clear();lab()});
const g=btn(n<T.st.length-1?'Плыть дальше':'Груз готов',()=>{const b=ks.find(k=>on[k]!=s.g[k][1]);if(b)return lose(`${NM[b]}: проверь`,s.w[b]);n++;if(n<T.st.length){clear();Zvuk.sail();$('w').classList.remove('sail');return stop()}
g.remove();all('button',x=>x.disabled=true);win('В кишечнике кровь берёт питательные вещества, в лёгких кислород. Клеткам она отдаёт и то и другое, а уносит углекислый газ.')});$('w').append(g)};stop()},

rule4(){let n=0;const S=[['Правая часть сердца','Сюда приходит кровь от органов. В ней много углекислого газа. Сердце толкает её в лёгкие.',152,150],['Лёгкие','Кровь отдаёт углекислый газ и набирает кислород.',170,50],['Левая часть сердца','Кровь с кислородом вернулась. Сердце толкает её ко всем органам.',188,150],['Органы','Клетки берут кислород и питательные вещества. Кровь уносит углекислый газ, и круг начинается снова.',170,268]];
$('w').innerHTML='<h2>Секрет красной реки</h2><p>Кровь бежит <b>по кругу</b> и дважды проходит через сердце: сначала в лёгкие, потом к органам. Синим рисуют кровь с углекислым газом, на самом деле она тёмно-красная.</p><div id="ru"></div>';
const d=()=>{const s=S[n];$('ru').innerHTML=ring(COLR,TRUE,false,[s[2],s[3]])+`<p style="min-height:78px"><b>${n+1}. ${s[0]}</b><br>${s[1]}</p>`;scene({org:['prav','leg','lev','kap'][n]})};d();
$('w').append(btn('Плыть дальше',()=>{n=(n+1)%4;beep(360+60*n);d()},'alt'),btn('Понятно, за работу',next))},

paint(){const c={};river(()=>ring(c,TRUE,true),k=>{c[k]=c[k]=='r'?'b':'r';beep(c[k]=='r'?560:400)},()=>{const e=Object.keys(VES).find(k=>!c[k]);if(e)return hint('Есть серые сосуды','Раскрась все четыре.');const b=Object.keys(VES).find(k=>c[k]!=COLR[k]);if(b)return lose(b=='a'||b=='c'?'Проверь артерию':'Проверь вену',VES[b][8]+` Значит, цвет ${COLR[b]=='r'?'красный':'синий'}.`);return'Из лёгких и до органов кровь богата кислородом. От органов и до лёгких в ней много углекислого газа. Артерия к лёгким здесь синяя: важно не название сосуда, а что несёт кровь.'},()=>ring(c,TRUE,false),'Река готова')},
turn(){const d={...T.d};river(()=>ring(COLR,d,true),k=>{d[k]=1-d[k];beep(440)},()=>{const b=Object.keys(VES).find(k=>!d[k]);if(b)return lose(b=='a'||b=='c'?'Артерия течёт не туда':'Вена течёт не туда',b=='a'||b=='c'?'По артериям кровь уходит от сердца.':'По венам кровь возвращается к сердцу.');return'Артерии несут кровь от сердца, вены к сердцу. Круг замкнулся.'},()=>ring(COLR,TRUE,false),'Река течёт верно')},

/* точечная диаграмма: по точке на каждого */
dots(){const Y=[100,95,90,85,80,75],p=T.v.map(()=>0);const draw=d=>{$('w').innerHTML=`<div class="tb5">${T.nm.map((n,i)=>`<div><span>${n}</span><b>${T.v[i]}</b></div>`).join('')}</div><div class="grid5">${Y.map(y=>`<span>${y}</span>${T.nm.map((n,i)=>`<button data-p="${i},${y}" class="${p[i]==y?'on':''}" aria-label="${n}: ${y}" ${d?'disabled':''}><i></i></button>`).join('')}`).join('')}<span></span>${T.nm.map(n=>`<em>${n}</em>`).join('')}</div>`;
all('[data-p]',e=>e.onclick=()=>{const [i,y]=e.dataset.p.split(',').map(Number);p[i]=p[i]==y?0:y;beep(300+y*3);clear();draw()});
if(!d)$('w').append(btn('Диаграмма готова',()=>{const e=p.indexOf(0);if(e>-1)return hint('Не хватает точки',`Поставь точку для: ${T.nm[e]}.`);const i=p.findIndex((x,i)=>x!=T.v[i]);if(i>-1)return lose(`Проверь точку: ${T.nm[i]}`,`Она стоит на уровне ${p[i]}, а в таблице ${T.v[i]}. Число слева должно совпасть.`);
draw(1);win(`От ${Math.min(...T.v)} до ${Math.max(...T.v)} ударов. Даже в покое пульс у всех разный, это обычное дело.`)}))};draw()},

/* ---------- урок 5 ---------- */
zoom(){let ok=false,lv=-1;const TX=[['×1','Просто смотрим глазами. Лапа чистая.'],['×40','Видны складки и клетки кожи.'],['×1000','Вот они! На коже живут <b>бактерии</b>. Многие безвредны, но не все.'],['×100 000','Теперь видны <b>вирусы</b>. Они ещё мельче, для них нужен особый, электронный микроскоп.']];
$('w').innerHTML=`<svg class="pic" viewBox="0 0 320 216" aria-hidden="true"><defs><clipPath id="okno"><circle cx="160" cy="108" r="98"/></clipPath></defs><circle cx="160" cy="108" r="106" fill="#2b3338"/><g clip-path="url(#okno)"><rect x="60" y="8" width="200" height="200" fill="#ffe3c4"/>
<g class="zz" data-z="0"><rect x="60" y="8" width="200" height="200" fill="#bfe6f2"/><path d="M112 214v-54q-22-22-22-46q2-10 12-6l16 20v-66q1-11 11-11t11 11v40l3-54q1-10 11-10t11 10v54l5-46q2-10 12-9t10 11v52l8-32q3-8 11-6t8 11l-10 66q-6 20-16 28v37z" fill="#f08a3b"/><path d="M176 128q14 24-8 40q-26 14-44-6q-6-22 14-32q22-12 38-2z" fill="#fff4e6"/></g>
<g class="zz" data-z="1"><rect x="60" y="8" width="200" height="200" fill="#f0b98d"/>${Array.from({length:24},(_,i)=>`<path d="M${50+(i%6)*40+(i/6|0)%2*20} ${10+(i/6|0)*52}l20-10 20 10v30l-20 10-20-10z" fill="${i%3?'#f6cba4':'#eebb8e'}" stroke="#c98f62" stroke-width="3"/>`).join('')}</g>
<g class="zz" data-z="2"><rect x="60" y="8" width="200" height="200" fill="#fbe3c9"/><path d="M40 60q120 50 240-10M50 170q110-40 230 20" stroke="#e0b287" stroke-width="9" fill="none"/>${[[110,60],[190,50],[222,118],[150,112],[96,140],[180,170]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*50})"><g class="drift" style="animation-delay:${-i}s">${mic('bac',.8)}</g></g>`).join('')}</g>
<g class="zz" data-z="3"><rect x="60" y="8" width="200" height="200" fill="#c9e7c0"/><path d="M40 190q120-70 250-20v60h-250z" fill="#6fc26a"/>${[[112,64],[196,58],[156,112],[222,118],[100,132]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="drift" style="animation-delay:${-i*.8}s">${mic('vir',.95)}</g></g>`).join('')}</g></g><path d="M92 74q12-30 40-42" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/></svg><label class="rng"><span id="zx"></span><input type="range" min="0" max="100" value="0" aria-label="Увеличение"></label><p id="ru" class="cap"></p>`;
const i=$('w').querySelector('input'),set=()=>{const v=+i.value,l=v<22?0:v<52?1:v<84?2:3,b=[0,22,52,84,101];all('.zz',(e,j)=>{e.style.opacity=j==l?1:0;e.style.transform=`scale(${j==l?1+(v-b[l])/(b[l+1]-b[l])*.7:1})`});if(l!=lv){lv=l;$('zx').textContent='Увеличение '+TX[l][0];$('ru').innerHTML=TX[l][1];if(v)beep(330+90*l)}
if(v>95&&!ok){ok=true;win('Тех, кто вызывает болезнь, называют <b>возбудителями</b>. Без микроскопа их не увидеть, поэтому чистая на вид лапа или рука не всегда чистая.')}};i.oninput=set;set()},

/* опыт с краской: число окрашенных удваивается каждый круг */
spread(){const on=[N(0,7)];let r=1,need=2;const draw=()=>{const f=on.length>7;$('w').innerHTML=`<div class="sig"><small>${f?'Опыт закончен':`Круг ${r}. Краска была у ${need/2}`}</small>${f?'Краска у всех':`Пожми лапу: ещё ${need-on.length}`}</div><div class="pals">${Array.from({length:8},(_,i)=>`<button data-o="${i}" class="${on.includes(i)?'red':''}" aria-label="Друг ${i+1}${on.includes(i)?', с краской':''}" ${f?'disabled':''}>${pal(on.includes(i)?'ill':'',PAL[i%7][3],56)}</button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const i=+e.dataset.o;if(on.includes(i))return hint('Тут уже есть краска','Нажми на того, у кого лапы ещё чистые.');on.push(i);clear();beep(360+35*on.length);if(on.length==need){if(need==8){draw();return win('Был 1, стало 2, потом 4, потом 8. Всего три круга! Представь вместо краски невидимого возбудителя: болезнь расходится так же быстро.')}r++;need*=2;Zvuk.pour(r)}draw()})};draw()},

kinds(){const got=new Set();$('w').innerHTML=`<div class="tubes five">${Object.keys(MIC).map(k=>`<button data-o="${k}"><svg viewBox="-40 -40 80 80" aria-hidden="true"><circle r="38" fill="#e4f5fa"/>${mic(k,.95,'wob')}</svg><b>${MIC[k][0]}</b></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const k=e.dataset.o;got.add(k);all('[data-o]',x=>x.classList.toggle('sel',x==e));e.classList.add('was');beep(400+55*got.size);scene({org:k});$('fb').innerHTML=`<div class="fb ok"><b>${MIC[k][0]}</b>${MIC[k][2]}</div>`;if(got.size==5)$('fb').append(btn('Дальше',next));seen()})},

rule5(){let n=0;$('w').innerHTML='<h2>Секрет заразных болезней</h2><p>Возбудитель болезни переходит <b>от одного хозяина к другому</b>. Путей у него четыре.</p><div id="ru"></div>';
const d=()=>{const s=ROUTE[n];$('ru').innerHTML=`<svg class="pic" viewBox="0 0 320 136" aria-hidden="true"><path d="M78 74h164" stroke="#8a7a62" stroke-width="5" stroke-dasharray="1 13" stroke-linecap="round"/><g transform="translate(20 42)">${pal('ill','#f08a3b',60)}</g><g transform="translate(240 42)">${pal('','#6a6580',60)}</g><g transform="translate(160 70)"><g class="trip">${s[2]}</g></g></svg><p style="min-height:96px;margin-top:10px"><b>${n+1}. ${s[0]}</b><br>${s[1]}</p>`};d();
$('w').append(btn('Другой путь',()=>{n=(n+1)%4;beep(360+60*n);d()},'alt'),btn('Понятно, за работу',next))},

hunt(){const at=T.k.map((k,i)=>({k,x:36+(i%5)*62+N(-5,5),y:44+(i/5|0)*76+(i%2)*14}));let left=T.k.filter(k=>k==T.g).length,got=0;const SH={bac:'Бактерии похожи на палочки с хвостиками.',vir:'Вирус похож на шарик с шипами.',gri:'Грибок похож на веточку с шариками на концах.'};
$('w').innerHTML=`<svg class="cav" viewBox="0 0 320 212" role="group" aria-label="Поле микроскопа"><rect width="320" height="212" rx="18" fill="#d8efe6"/><g fill="#bfe0d3"><circle cx="70" cy="60" r="44"/><circle cx="230" cy="110" r="60"/><circle cx="120" cy="150" r="30"/></g><path d="M0 178h320v16q0 18-18 18h-284q-18 0-18-18z" fill="#2b7d86"/>
${at.map((p,i)=>`<g data-u="${i}" data-k="${p.k}" role="button" tabindex="0" aria-label="Объект ${i+1}" class="mv" style="transform:translate(${p.x}px,${p.y}px)"><g class="drift" style="animation-delay:${-i*.6}s"><circle r="28" fill="transparent"/><g transform="rotate(${i*40%90-45})">${mic(p.k,.78)}</g></g></g>`).join('')}</svg>`;
all('[data-u]',e=>{e.onclick=()=>{const i=+e.dataset.u,p=at[i];if(p.go)return;if(p.k!=T.g)return lose(`Это ${{bac:'бактерия',vir:'вирус',gri:'грибок',pro:'протоктист'}[p.k]}`,SH[T.g]+' Ищи такие.');p.go=1;left--;e.classList.add('stuck');e.style.transform=`translate(${50+got++*66}px,194px) scale(.55)`;beep(360+50*got);clear();if(!left)win(SH[T.g]+' Учёные узнают многих возбудителей по виду под микроскопом.')};e.onkeydown=ev=>{if(ev.key=='Enter'||ev.key==' '){ev.preventDefault();e.onclick()}}})},

/* прогноз, потом показ по дням */
chain(){const {s,m,r}=T,D=[s];for(let i=0;i<r;i++)D.push(D[i]*(1+m));const A=D[r];let v=s,done=false,see=s;
const draw=()=>{$('w').innerHTML=`<div class="pals sm">${Array.from({length:16},(_,i)=>`<span>${pal(i<see?'ill':'',PAL[i%7][3],34)}</span>`).join('')}</div><p class="cap" id="ru">${done?'':'Сегодня: '+s+'. Поставь свой прогноз.'}</p><div class="jar"><b>Всего заболевших</b><div class="pm"><button data-d="-1" aria-label="Меньше" ${done||v<=s?'disabled':''}>−</button><span>${v}</span><button data-d="1" aria-label="Больше" ${done||v>17?'disabled':''}>+</button></div></div>`;
all('[data-d]',e=>e.onclick=()=>{v+=+e.dataset.d;beep(300+25*v);clear();draw()});if(!done)$('w').append(btn('Проверить прогноз',()=>{if(v!=A)return lose(v<A?'Их будет больше':'Их будет меньше',v==s+s*m*r&&r>1?'Ты считаешь, что заражают только первые. Но те, кто заболел вчера, сегодня тоже передают болезнь.':`Считай по дням. Сегодня ${s}. Завтра к ним добавится ${s*m}, станет ${D[1]}. А на следующий день заражают уже все ${D[1]}.`);
done=true;draw();let i=0;const go=()=>{see=D[i];draw();$('ru').innerHTML=i?`День ${i}: всего <b>${D[i]}</b>.`:`Сегодня: <b>${s}</b>.`;beep(330+70*i);if(i++<r)later(go,650);else win(`${D.join(' → ')}. Каждый день больных становится в ${1+m} раза больше. В жизни болезнь идёт медленнее: больные остаются дома и поправляются.`)};go()}))};draw()},

/* цепочка: кто от кого */
case(){let n=0;const W=T.way;const draw=()=>{$('w').innerHTML=`<ul class="clue">${T.clues.map(c=>`<li>${c}</li>`).join('')}</ul><ol class="way link" style="grid-template-columns:repeat(${W.length},minmax(0,1fr))">${W.map((k,i)=>`<li class="${i<n?'on':''}">${i<n?k:i+1}</li>`).join('')}</ol><div class="pals nm">${T.p.map(p=>`<button data-r="${p[0]}" ${W.indexOf(p[0])>-1&&W.indexOf(p[0])<n||n==W.length?'disabled':''}>${pal(W.indexOf(p[0])>-1&&W.indexOf(p[0])<n?'ill':'',p[3],44)}<b>${p[0]}</b></button>`).join('')}</div>`;
all('[data-r]',e=>e.onclick=()=>{const k=e.dataset.r,i=W.indexOf(k);if(k!=W[n])return lose(i<0?`${k} здоров`:n?`${k} заболел позже`:`${k} не первый`,i<0?'Он был дома и ни с кем не встречался. Возбудителю неоткуда взяться.':n?`Последним в цепочке стоит ${W[n-1]}. Найди показание, где назван он, и посмотри, кто был рядом.`:'Первый заболел сам, без встречи с больным другом. Ищи такое показание.');
n++;beep(340+60*n);clear();draw();if(n==W.length)win(`Цепочка: ${W.join(' → ')}. Так врачи находят, откуда пришла болезнь и кого предупредить.`)})};draw()},

/* честный опыт: между домиками должно быть одно отличие */
proof(){const H=[[1,1],[1,1]];let res=false,done=false;const draw=()=>{$('w').innerHTML=`<div class="homes">${H.map(([a,c],i)=>{const ill=res&&c;return`<div><b>Домик ${i+1}</b><svg viewBox="0 0 150 116" aria-hidden="true"><rect width="150" height="116" rx="14" fill="${a?'#cdd9a8':'#cdeaf5'}"/>${a?'<g class="drift" fill="#9aa86a" opacity=".55"><path d="M4 40q20-14 36 0t34 0v12q-18 12-36 0t-34 0zM84 26q16-12 30 0t28 0v10q-16 10-28 0t-30 0z"/></g>':'<circle cx="126" cy="22" r="11" fill="#ffc438"/>'}<path d="M34 56h82v52h-82z" fill="#fff1d6"/><path d="M96 56h20v52h-20z" fill="#e0c79a"/><path d="M24 58l51-34 51 34z" fill="#d92b57"/><path d="M0 108h150v8h-150z" fill="#6bb26a"/><g transform="translate(52 62)">${pal(ill?'ill':'','#f08a3b',44)}</g>${c?`<g transform="translate(24 42) scale(.42)"><g class="drift">${ROUTE[3][2]}</g></g><g transform="translate(124 74) scale(.36)"><g class="drift" style="animation-delay:-2s">${ROUTE[3][2]}</g></g>`:''}</svg><button data-c="${i},0" class="${a?'sel':''}" aria-pressed="${!!a}" ${done?'disabled':''}>Воздух: ${a?'болотный':'свежий'}</button><button data-c="${i},1" class="${c?'sel':''}" aria-pressed="${!!c}" ${done?'disabled':''}>Комары: ${c?'есть':'нет'}</button><p class="${ill?'bad':''}">${res?ill?'Заболел':'Здоров':'&nbsp;'}</p></div>`}).join('')}</div>`;
all('[data-c]',e=>e.onclick=()=>{const [i,j]=e.dataset.c.split(',');H[i][j]=1-H[i][j];res=false;beep(H[i][j]?520:380);clear();draw()});
if(!done)$('w').append(btn('Сравнить домики',()=>{const da=H[0][0]!=H[1][0],dc=H[0][1]!=H[1][1];res=true;if(!da&&dc){done=true;draw();return win('Воздух одинаковый, а заболел только тот, у кого комары. Значит, дело в них: малярийный комар переносит паразита. Одно отличие, один ответ.')}draw();
if(da&&dc)return lose('Отличий сразу два','Непонятно, виноват воздух или комары. Оставь разным только что-то одно.');if(!da)return lose('Домики одинаковые','Сравнивать нечего. Измени в одном домике что-то одно.');
hint('Воздух ни при чём','Воздух разный, а результат одинаковый. Один подозреваемый оправдан! Теперь сделай воздух одинаковым и проверь второго.')}))};draw()},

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
