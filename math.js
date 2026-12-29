/* Мир математики «Приключения в числах». Загружается из index.html при входе на остров.
   Ключи прогресса math6-otnosheniya и lavka-otnosheniya-1 не менять. */
{
/* порядок уроков и умений записан в кодах прогресса: новое только в конец, порядок показа задаёт ORD */
const INFO={les:['Лавка зелий','Мастерская мостов','Почта тайных коробок','Станция Сцепка','Машина превращений','Базарные весы','Пирог на всех','Корабельный канат','Чайхана в горах','Клад дракона'],steps:[16,16,16,16,16,16,16,16,16,16],sk:[['mix','eq','red','part'],['frac','whole','truth','ratio','fbar'],['add','sub','mul','read','div'],['like','one','same','mixed','sign'],['times','order','bar','story','short'],['onest','root','twost','gath','word'],['slice','turn','claim','cutf','dword'],['meas','nflip','grow','nword','ncheck'],['pour','fflip','partial','fword','fcheck'],['allof','remain','strip','chain','ptwo']]};
/* шестерёнка с центром в нуле */
const gear=(r,c,d,n=10)=>`<g fill="${c}">${Array.from({length:n},(_,i)=>`<path d="M${-r*.16} ${-r}h${r*.32}l${r*.05} ${r*.3}h${-r*.42}z" transform="rotate(${i*360/n})"/>`).join('')}<circle r="${r*.8}"/></g><circle r="${r*.56}" fill="${d}"/><path d="M${-r*.09} ${-r*.6}h${r*.18}v${r*1.2}h${-r*.18}zM${-r*.6} ${-r*.09}h${r*1.2}v${r*.18}h${-r*1.2}z" fill="${c}"/><circle r="${r*.2}" fill="${c}"/><circle r="${r*.09}" fill="${d}"/>`;
if(window.Scena){const D=Scena.D;
Scena.M.pochta={v:D?D.beam(-64,'#8a5128','#6b3c1b')+D.bulbs(-48)+D.rope(60,-48,26,'<path d="M-18 0h36v24h-36z" fill="#fffaf1"/><path d="M-18 0l18 14 18-14" fill="none" stroke="#d92b57" stroke-width="3"/>')+D.rope(330,-48,20,'<path d="M-15 0h30v26h-30z" fill="#c67f42"/><path d="M-3 0h6v26h-6zM-15 10h30v5h-30z" fill="#ffc438"/>')+D.lamp(200,-58,'#d92b57'):'',sv:'255,220,150',at:'50% 32%',p:'pyl'};
Scena.M.depo={v:D?D.cloud(-300,-40,.9,100)+D.cloud(150,-130,1.2,130)+D.birds(-10,'#5b3560',44)+D.bulbs(-60):'',sv:'255,190,130',at:'50% 46%',p:'iskry'};
const zub=(x,y,r,c,d,t)=>`<g transform="translate(${x} ${y})"><g class="z-spin" style="animation-duration:${t}s">${gear(r,c,d)}</g></g>`;
Scena.M.zavod={v:zub(20,-70,62,'#b8863c','#8a6128',26)+zub(118,-24,34,'#d9a24a','#a8772c',-14)+zub(300,-90,74,'#8f6a34','#6d4e22',34)+zub(398,-14,36,'#c9953f','#96692a',16)+(D?D.lamp(200,-66,'#4fae9b'):''),sv:'255,225,160',at:'50% 34%',p:'pyl'};
Scena.M.bazar={v:D?D.cloud(-260,-90,.9,110)+D.cloud(180,-160,1.2,140)+D.birds(-40,'#8a4a2a',40)+D.flags(-34):'',sv:'255,240,190',at:'50% 26%',p:'pux'};
Scena.M.pekarnya={v:D?D.beam(-70,'#7a4326','#5b301a')+D.rope(50,-54,20,'<path d="M-12 0q12-8 24 0l4 34q-16 12-32 0z" fill="#d9a24a"/>')+D.rope(140,-54,16,D.herb('#6fa04c'))+D.rope(280,-54,22,D.herb('#5fa04c'))+D.rope(356,-54,14,'<path d="M-3 0h6v22h-6z" fill="#8a5a2c"/><ellipse cy="32" rx="10" ry="14" fill="#c9d1da"/>')+D.lamp(204,-62,'#d92b57'):'',sv:'255,200,130',at:'50% 60%',p:'iskry'};
Scena.M.paluba={v:D?`<path d="M36-300q160 40 330 0l-14 210q-150 44-302 0z" fill="#fffaf1"/><path d="M44-226q156 40 314 0l-3 46q-150 40-308 0z" fill="#d92b57"/><path d="M20-306h360v12h-360z" fill="#5b301a"/>`+D.cloud(-300,-60,.9,100)+D.birds(-20,'#3c6e74',44):'',sv:'255,244,205',at:'50% 24%',p:'pux'};
Scena.M.chajhana={v:D?D.beam(-58,'#8a5128','#6b3c1b')+[40,120,280,360].map((x,i)=>D.rope(x,-42,14+i%2*10,`<path d="M-9 0h18l5 9-5 18h-18l-5-18z" fill="${['#ffc438','#4fae9b','#d92b57','#ffc438'][i]}" class="z-bulb"/><path d="M-10-3h20v5h-20zM-8 26h16v4h-16z" fill="#7a4326"/>`)).join('')+D.cloud(120,-170,1.1,130):'',sv:'255,225,170',at:'50% 60%',p:'pux'};
Scena.M.klad={v:D?D.stal(-30,-30,28,'#23304f')+D.stal(50,-90,24,'#2f3f63')+D.stal(140,-60,20,'#23304f')+D.stal(230,-110,30,'#2f3f63')+D.stal(320,-50,26,'#23304f')+D.stal(420,-20,28,'#2f3f63'):'',sv:'255,205,90',at:'50% 80%',p:'iskry',m:1}}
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
.fb.ok{background:#cfeef6}.fb>b:first-child{display:block;font-size:18px;white-space:normal}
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
.bx{position:relative;display:grid;place-items:center;width:62px;height:50px;flex:none;border-radius:6px;background:linear-gradient(#e0a162,#c67f42);color:#fff;font-weight:800;font-size:24px;box-shadow:inset 0 -6px 0 #0002;margin-top:14px}
.bx::before{content:"";position:absolute;left:-4px;right:-4px;top:-11px;height:14px;border-radius:5px;background:#b56d33;box-shadow:inset 0 -3px 0 #0002;transform-origin:4px 100%;transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.bx::after{content:"";position:absolute;left:50%;top:-11px;bottom:0;width:9px;margin-left:-4px;background:#ffc43877}
.bx.op::before{transform:rotate(-38deg)}.bx.op::after{display:none}.bx span{z-index:1;text-shadow:0 1px 3px #7a4326}
.bx.in{animation:bxin .45s cubic-bezier(.3,1.5,.5,1)}@keyframes bxin{from{transform:translateX(120px) rotate(14deg);opacity:0}}
.belt{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:8px;min-height:84px;padding:8px 10px 12px;border-radius:16px;background:linear-gradient(#dff1f3,#c5e3e6);border-bottom:9px solid #41525a;margin-bottom:6px}
.bus{display:flex;flex-wrap:wrap;gap:4px;max-width:112px}.bus i{width:20px;height:20px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9db4,#d92b57 60%);animation:none}
.bus.out i{background:none;border:3px dashed #d92b57}
.bus i.in{animation:bin .5s cubic-bezier(.3,1.4,.5,1)}@keyframes bin{from{transform:translateY(-70px) scale(.5);opacity:0}}
.bus.out i.in{animation-name:bout}@keyframes bout{from{transform:translate(-60px,10px) scale(1.4);opacity:0}}
.lab{font-size:32px;font-weight:800;text-align:center;line-height:1.2;margin:4px 0 8px}.lab.pop{animation:lpop .35s}@keyframes lpop{40%{transform:scale(1.14)}}
.log2{margin:0 0 10px;display:grid;gap:5px}.log2 div{background:#efe4cf;border-radius:10px;padding:6px 12px;font-weight:500;animation:lpop .35s}
.mdl{min-height:78px;margin-bottom:4px;display:grid;align-content:center}.mdl p{margin:8px 0 0;text-align:center;color:#5b6c70;font-size:15px}
.mdl .st{display:flex;height:42px;animation:mst .4s cubic-bezier(.2,.9,.3,1.1)}@keyframes mst{from{transform:scaleX(.7);opacity:.3}}
.mdl .st i{flex:1;border:2px solid var(--paper);border-radius:8px;font-style:normal;font-weight:700;color:#fff;display:grid;place-items:center;font-size:18px;background:#1d7f9f}
.mdl .st i.n{background:#d92b57}.mdl .st i.q{background:#b8740a}.mdl .st i.cut{background:repeating-linear-gradient(45deg,#d92b57 0 7px,#e8708d 7px 14px);animation:mcut .6s .1s both cubic-bezier(.3,1.4,.5,1)}
@keyframes mcut{to{transform:translate(4px,7px) rotate(2deg)}}
.slots .o{width:62px;color:var(--red)}.slots .hot{background:#e4f5fa}.slots .put{animation:lpop .3s}
.tl{display:grid;gap:7px;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin-bottom:7px}.tl button{height:52px;border-radius:14px;background:#fff;font-size:24px;font-weight:800;box-shadow:inset 0 0 0 2px var(--line)}.tl.ops button{background:#1d7f9f;color:#fff;box-shadow:none}
.rail{display:flex;align-items:flex-end;gap:3px;height:36px;border-bottom:4px solid #6b5a4a;padding:0 2px 2px;flex:1;min-width:0;overflow:hidden}
.wg{position:relative;flex:0 1 30px;min-width:11px;height:25px;border-radius:5px 5px 2px 2px;background:#1d7f9f;color:#fff;font:800 15px/22px Rubik,sans-serif;text-align:center;margin-bottom:3px}
.wg::after{content:"";position:absolute;left:12%;right:12%;bottom:-4px;height:7px;background:radial-gradient(circle at 3.5px 3.5px,#15323a 3.5px,#0000 4px) left/7px 7px no-repeat,radial-gradient(circle at 3.5px 3.5px,#15323a 3.5px,#0000 4px) right/7px 7px no-repeat}
.wg.in{animation:wgin .55s cubic-bezier(.2,.9,.3,1.15)}@keyframes wgin{from{transform:translateX(150px);opacity:.2}}
.wg.off,.cr.off{opacity:.55;background-image:repeating-linear-gradient(45deg,#fff5 0 4px,#0000 4px 8px)}
.cr{flex:0 1 20px;min-width:9px;height:20px;border-radius:3px;background:#c67f42;box-shadow:inset 0 0 0 2px #8a5128,inset 0 9px 0 -7px #8a5128}
.loc{flex:none;width:40px;height:32px}.rl{display:grid;grid-template-columns:76px minmax(0,1fr);gap:8px;align-items:center;margin:6px 0}.rl>span{font-weight:500;font-size:15px}
.tr{display:flex;width:100%;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:5px 12px 7px 6px;margin-bottom:7px;box-shadow:inset 0 0 0 2px var(--line);min-height:52px}
.tr em{font-style:normal;font-weight:800;font-size:26px;width:24px;text-align:center;color:var(--red)}.tr b{font-size:23px;min-width:38px;text-align:right}
.tr.sel{box-shadow:inset 0 0 0 4px var(--blue);background:#e4f5fa}.tr.bump{animation:lpop .4s}.tr.bump .wg,.tr.bump .cr{animation:wgin .5s}.tr.shk{animation:shk .4s}@keyframes shk{25%{transform:translateX(-8px)}60%{transform:translateX(7px)}}
.opts.eqs button{font-size:20px;padding:4px}
.keys [data-k=x]{font-size:clamp(15px,4.8vw,21px);padding:0}
.al .ans+b{font-size:28px}
.mch{position:relative;border-radius:18px;background:linear-gradient(#4a6b80,#345266);padding:16px 10px 14px;margin-bottom:8px;box-shadow:inset 0 0 0 3px #d9a24a,inset 0 -8px 0 #0003;overflow:hidden;min-height:112px;display:grid;place-items:center;align-content:center}
.mch>svg{position:absolute;width:74px;height:74px;opacity:.5;transition:transform .8s cubic-bezier(.3,.9,.3,1)}.mch>svg.g1{left:-22px;bottom:-24px}.mch>svg.g2{right:-20px;top:-26px}
.exp{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;font-size:29px;font-weight:800;color:#fff;line-height:1}
.exp.pop{animation:lpop .35s}.exp>span{padding:0 1px}
.exp button{border-radius:13px;font-weight:800;font-size:28px;height:48px;min-width:46px;padding:0 9px;line-height:1}
.exp .lt{background:#fffaf1;color:var(--ink);box-shadow:0 0 0 3px var(--gold);animation:zov 1.6s infinite}.exp .lt u{text-decoration:none;color:var(--red)}
@keyframes zov{50%{box-shadow:0 0 0 7px #ffc43866}}
.exp .op{background:#d9a24a;color:#15323a;padding:0}.exp .hot{background:var(--gold);border-radius:9px;color:#15323a;padding:9px 7px}
.exp .fall{animation:fall .5s cubic-bezier(.3,1.5,.5,1)}@keyframes fall{from{transform:translateY(-80px) scale(1.3);opacity:.3}}
.frb{position:relative;display:grid;justify-items:center;gap:5px;min-width:130px}
.frb>.ln{display:grid;align-items:center;width:100%;height:30px!important;padding:0!important;background:none}.frb>.ln::before{content:"";height:6px;border-radius:3px;background:#d9a24a}.frb>.ln.hot::before{background:#15323a}
.shr{display:flex;align-items:center;justify-content:center;gap:9px;font-weight:700;margin:0 0 9px}.shr i{display:grid;place-items:center;min-width:44px;height:44px;border-radius:50%;font-style:normal;font-weight:800;font-size:21px;color:#fff;background:radial-gradient(circle at 35% 28%,#ff9db4,#d92b57 62%);box-shadow:0 3px 0 #0002}
.chn{text-align:center;color:#5b6c70;margin:0 0 6px;font-size:16px}
.vs{display:block;width:100%;max-width:420px;height:auto;margin:0 auto 4px;border-radius:16px;background:linear-gradient(#fdf0d3,#f5dcae)}
.vs .mv{transition:transform .7s cubic-bezier(.3,1.5,.5,1)}.vs .gone{animation:gone .6s forwards ease-in}@keyframes gone{to{transform:translateY(-70px) rotate(20deg);opacity:0}}
.vs .came{animation:came .5s cubic-bezier(.3,1.5,.5,1)}@keyframes came{from{transform:translateY(-40px);opacity:0}}
.acts{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-bottom:6px}.acts button{height:58px;border-radius:16px;background:#1d7f9f;color:#fff;font-size:25px;font-weight:800;box-shadow:0 4px 0 #155f78}
.pies{display:grid;grid-template-columns:minmax(0,150px) minmax(0,1fr);gap:12px;align-items:center;justify-content:center;margin-bottom:8px}.pies svg{display:block;width:100%;overflow:visible}
.pies .sec{animation:sec .5s both cubic-bezier(.3,1.5,.5,1)}@keyframes sec{from{transform:scale(.86)}}
.gst{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.gst i{display:grid;place-items:center;width:58px;height:58px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 4px #dfe7ea,0 3px 0 #0001;font-style:normal}.gst i svg{width:50px;height:50px;overflow:visible}.gst .dl{animation:dealt .55s both cubic-bezier(.3,1.4,.5,1)}@keyframes dealt{from{transform:translateX(-130px) scale(1.5);opacity:.2}}
.turn3{display:flex;justify-content:center;align-items:center;gap:12px;margin:4px 0 12px}.turn3 button{min-width:74px;height:84px;border-radius:18px;background:#fff;box-shadow:inset 0 0 0 3px var(--blue);font-size:30px;font-weight:800;padding:0 10px}.turn3 button.flp{background:#fff1cf;box-shadow:inset 0 0 0 4px var(--gold);animation:flp .4s}@keyframes flp{from{transform:rotateX(180deg)}}.turn3 button:nth-child(2){min-width:58px;color:var(--red)}
.fin{display:flex;align-items:center;justify-content:center;gap:12px;margin:2px 0 9px;font-weight:800;font-size:24px}.fin .slots.f{margin:0}.fin .slots button{height:46px}.fin .slots .cur{background:#e4f5fa;box-shadow:inset 0 0 0 4px var(--blue)}
.rp{display:block;width:100%;height:auto;border-radius:16px;background:linear-gradient(#e3f3f7,#c6e2ea);margin-bottom:8px}
.teas{display:grid;grid-template-columns:minmax(0,112px) minmax(0,1fr);gap:12px;align-items:end;margin-bottom:8px;background:linear-gradient(#f8ead2,#eed5ac);border-radius:16px;padding:10px 12px}.teas>svg{display:block;width:100%}
.lvl{transform-box:fill-box;transform-origin:50% 100%;animation:lvl .6s cubic-bezier(.3,.9,.3,1)}@keyframes lvl{from{transform:scaleY(var(--f))}}
.cps{display:flex;flex-wrap:wrap;gap:5px;align-content:flex-end;min-height:104px}.cps svg{width:50px;height:38px;overflow:visible}.cps .in{animation:dealt .5s both cubic-bezier(.3,1.4,.5,1)}
.pick4{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}.pick4 button{height:52px;border-radius:14px;background:#fff;font-size:22px;font-weight:800;box-shadow:inset 0 0 0 2px var(--line)}.pick4 button.sel{box-shadow:inset 0 0 0 4px var(--blue);background:#e4f5fa}
.pol{display:flex;height:56px;border-radius:12px;overflow:hidden;box-shadow:0 0 0 3px #7a4326;margin:3px 3px 10px}.pol button{flex:1;min-width:0;padding:0;border-radius:0;background:#f4efe4;border-right:2px dashed #b9a98a}.pol button:last-child{border-right:0}.pol .a{background:#d92b57;border-right-color:#ffffff90}.pol .b{background:#1d7f9f;border-right-color:#ffffff90}.pol .c{background:#ffc438;border-right-color:#7a432690}.pol .grp{border-right:3px solid #7a4326}.pol .new{animation:lpop .3s}
.lgd{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0 0 9px;font-size:15px;font-weight:500}.lgd span{display:flex;align-items:center;gap:6px}.lgd span::before{content:"";width:14px;height:14px;border-radius:4px;background:var(--k)}.lgd .kn{background:#ffe9b8;border-radius:8px;padding:1px 8px;font-weight:700}
.drop{animation:drop .6s forwards ease-in}@keyframes drop{from{transform:translateY(-150px)}80%{opacity:1}to{transform:translateY(0);opacity:0}}
.rise{animation:rise .7s forwards ease-out}@keyframes rise{to{transform:translate(46px,-90px);opacity:0}}
.roll{animation:roll 1s forwards cubic-bezier(.3,.1,.4,1)}@keyframes roll{from{transform:translateX(330px)}80%{opacity:1}to{transform:translateX(0);opacity:0}}
.roll.bk{animation-name:rolb}@keyframes rolb{to{transform:translateX(330px)}}
@media (prefers-reduced-motion:reduce){.lvl,.cps *,.pol *,.rp *,.vs *,.pies *,.turn3 *,.exp,.exp *,.bx,.bus i,.lab,.log2 div,.mdl .st,.mdl .st i,.slots .put,.wg,.tr,.tr *{animation:none!important}}
</style>
<div id="panel"><div id="in" aria-live="polite"><h2>Приключения в числах</h2><p>Открываем дверь…</p></div></div></div></div>`;
/* всё состояние живёт внутри run: каждый вход начинается чисто, прогресс читается из памяти телефона */
const run=(opt,stop)=>{
const $=i=>document.getElementById(i), R=a=>a[Math.random()*a.length|0], N=(a,b)=>a+(Math.random()*(b-a+1)|0);
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const ch=n=>pl(n,'часть','части','частей'), st=n=>pl(n,'стакан','стакана','стаканов');
const gcd=(a,b)=>b?gcd(b,a%b):a;
const PAIRS=[[2,3],[3,4],[2,5],[3,5],[4,5],[1,4]];
const SK={mix:'Смешивать по рецепту',eq:'Узнавать равные отношения',red:'Сокращать отношение',part:'Делить на части',frac:'Записывать сравнение дробью',whole:'Находить часть от целого',ratio:'Переходить от дроби к отношению',truth:'Сравнивать двумя способами',fbar:'Находить длину по дроби',add:'Записывать «больше на»',sub:'Вычитать в верном порядке',mul:'Записывать несколько одинаковых',read:'Узнавать верную запись',div:'Записывать деление поровну',like:'Соединять одинаковое',one:'Помнить, что y это 1y',same:'Узнавать равные записи',mixed:'Отделять буквы от чисел',sign:'Следить за знаком минус',times:'Видеть умножение в записи 3z',order:'Соблюдать порядок действий',bar:'Считать сначала верх дроби',story:'Составлять запись по задаче',short:'Сначала упрощать, потом считать',onest:'Решать уравнение в один шаг',root:'Проверять, ровные ли весы',twost:'Решать уравнение в два шага',gath:'Собирать мешки вместе',word:'Составлять уравнение по задаче',slice:'Делить пирог поровну',turn:'Заменять деление умножением',claim:'Узнавать верный ответ',cutf:'Сокращать ответ',dword:'Решать задачи на делёж',meas:'Отмерять куски',nflip:'Делить число на дробь',grow:'Понимать, больше выйдет или меньше',nword:'Решать задачи про порции',ncheck:'Находить чужую ошибку',pour:'Измерять дробь дробью',fflip:'Делить дробь на дробь',partial:'Понимать неполную порцию',fword:'Решать задачи с двумя дробями',fcheck:'Ловить перевёрнутые дроби',allof:'Находить количество по части',remain:'Брать часть от остатка',strip:'Рисовать задачу полоской',chain:'Резать части мельче',ptwo:'Решать задачу в два действия'};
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
dove:h=>`<path d="M296 234q-8-60 18-78h48q26 18 18 78z" fill="#8fa9c4"/><path d="M314 234q-2-44 24-48q26 4 24 48z" fill="#dfe9f2"/><path d="M300 172q-26 ${h?-34:26} -18 ${h?-46:52}q22-2 34-34z" fill="#6e8bab"/><path d="M376 172q26 ${h?-34:26} 18 ${h?-46:52}q-22-2-34-34z" fill="#6e8bab"/><path d="M306 176q34 26 66 30" fill="none" stroke="#7a4326" stroke-width="6"/><path d="M350 194h34v26h-34z" fill="#c67f42"/><path d="M350 194l17 14 17-14z" fill="#9a5a34"/><ellipse cx="338" cy="138" rx="30" ry="27" fill="#a9c0d8"/><path d="M318 160q20 12 40 0l-4 9q-16 8-32 0z" fill="#4fae9b"/>${face(338,132,true)}<path d="M331 141h14l-7 12z" fill="#f08a4b"/><path d="M308 122q4-24 30-26q26 2 30 26z" fill="#d92b57"/><path d="M302 122h72q-4 8-16 7h-40q-12 1-16-7z" fill="#a81d42"/><path d="M328 104h20v12h-20z" fill="#ffc438"/><path d="M328 104l10 7 10-7" fill="none" stroke="#a81d42" stroke-width="2"/>`,
coon:(h,s)=>`<path d="M372 226q34-8 26-52q-4-22-20-18q-12 6-2 24q6 22-14 30z" fill="#59616e"/><path d="M379 160q12 2 17 14l-17 6q-4-12 0-20zM383 192l16-4q0 12-5 20l-15-5z" fill="#2b3338"/><path d="M298 236q-6-56 18-72h44q24 16 18 72z" fill="#7d8796"/><path d="M318 236q0-42 20-46q20 4 20 46z" fill="#c9d1da"/><path d="M308 118l-2-26 24 14zM368 118l2-26-24 14z" fill="#59616e"/><path d="M312 112l0-12 11 7zM364 112l0-12-11 7z" fill="#f2a3b3"/><ellipse cx="338" cy="136" rx="35" ry="29" fill="#8d97a6"/><path d="M304 134q14-16 34-6q20-10 34 6q-6 18-22 14l-12-5-12 5q-16 4-22-14z" fill="#2b3338"/><ellipse cx="338" cy="152" rx="15" ry="11" fill="#dfe5ea"/>${face(338,133,true)}<path d="M333 145h10l-5 6z" fill="#15323a"/>${h?'<path d="M300 186q-20 4-24-14M376 186q12 2 14 14" fill="none" stroke="#59616e" stroke-width="11" stroke-linecap="round"/><rect x="258" y="146" width="28" height="22" rx="4" fill="#fffaf1" transform="rotate(-10 272 157)"/><path d="M266 157l5 5 9-10" fill="none" stroke="#3f9150" stroke-width="4" stroke-linecap="round"/>':`<path d="M300 190q-22 ${s?-20:4} -20 ${s?-34:-12}" fill="none" stroke="#59616e" stroke-width="11" stroke-linecap="round"/><g transform="translate(0 ${s?-24:0})"><rect x="262" y="150" width="32" height="24" rx="4" fill="#ffc438" transform="rotate(12 278 162)"/><path d="M272 156l12 13M285 157l-14 11" stroke="#a81d42" stroke-width="4" stroke-linecap="round"/></g>`}`,
mole:h=>`<path d="M294 236q-8-60 20-76h48q28 16 20 76z" fill="#4a3f52"/><path d="M308 236l4-62h52l4 62z" fill="#2f6f9c"/><path d="M314 174l-4-16M362 174l4-16" stroke="#2f6f9c" stroke-width="8"/><path d="M326 194h24v16h-24z" fill="#245677"/><ellipse cx="338" cy="138" rx="33" ry="30" fill="#5d5068"/>${face(338,132,h)}<ellipse cx="338" cy="143" rx="9" ry="6.500" fill="#f2a3b3"/><path d="M304 120q2-28 34-28t34 28z" fill="#2f6f9c"/><path d="M300 121q38-12 76 0l2 8q-40-12-80 0z" fill="#1d4a68"/><circle cx="338" cy="106" r="7" fill="#ffc438"/><path d="M298 186q-22 ${h?-10:14} -22 ${h?-38:18}" fill="none" stroke="#4a3f52" stroke-width="12" stroke-linecap="round"/><g transform="translate(0 ${h?-54:0})"><path d="M270 204a7 7 0 0 1 14 0" fill="none" stroke="#2b3338" stroke-width="3"/><path d="M266 204h22v5h-22zM266 226h22v5h-22z" fill="#2b3338"/><path d="M268 209h18v17h-18z" fill="#ffe08a"/></g>`,
goo:(h,s)=>h?`<path d="M300 236q-8-4-6-16l4-50h80l4 50q2 12-6 16z" fill="#bfe3ea"/><path d="M302 232q-4-6-2-18l2-22q36-14 72 0l2 22q2 12-2 18z" fill="#8fd08a"/><path d="M292 158h92v14h-92z" fill="#d92b57"/><path d="M292 158h92v5h-92z" fill="#ef6a8a"/>${face(338,202,false)}`:`<path d="M284 236q-14-14 2-34q-4-34 22-46q8-${s?46:30} 32-${s?46:30}q26 0 32 34q24 14 18 44q14 18 0 32z" fill="#5dba5a"/><path d="M296 236q-6-22 10-24t16 24zM350 236q0-18 14-18t14 18z" fill="#4a9e49"/><path d="M314 168q-16 6-16 26" fill="none" stroke="#c9f2b8" stroke-width="7" stroke-linecap="round"/><path d="M288 206q-22-4-24 ${s?-30:12}M388 200q12-6 8 ${s?-34:16}" fill="none" stroke="#5dba5a" stroke-width="13" stroke-linecap="round"/>${face(340,164,true)}<path d="M322 186q18 ${s?26:14} 38-2q-18 6-38 2z" fill="#15323a"/>${s?'<g transform="translate(250 146) rotate(-14)"><path d="M0 0h30v22h-30z" fill="#1d7f9f"/><path d="M26 4h16v16h-16z" fill="#c67f42"/></g>':''}`,
owl:h=>`<path d="M296 236q-10-66 18-88h48q28 22 18 88z" fill="#8a5a3a"/><path d="M312 236q-6-50 26-56q32 6 26 56z" fill="#e8cfa4"/><path d="M322 198q5 6 10 0M334 198q5 6 10 0M346 198q5 6 10 0M328 211q5 6 10 0M340 211q5 6 10 0" fill="none" stroke="#b98f5c" stroke-width="3" stroke-linecap="round"/><path d="M300 170q-22 ${h?-22:22} -14 ${h?-44:52}q20-6 26-30z" fill="#6d4329"/><path d="M376 170q22 ${h?-22:22} 14 ${h?-44:52}q-20-6-26-30z" fill="#6d4329"/><path d="M308 118l-6-26 26 14zM368 118l6-26-26 14z" fill="#6d4329"/><ellipse cx="338" cy="136" rx="36" ry="30" fill="#9c6a45"/><circle cx="326" cy="134" r="15" fill="#f3e2c2"/><circle cx="350" cy="134" r="15" fill="#f3e2c2"/>${face(338,132,true)}<path d="M332 142h12l-6 11z" fill="#f08a4b"/><path d="M304 114q34-16 68 0v8q-34-14-68 0z" fill="#5b3a26"/><circle cx="326" cy="110" r="11" fill="#d9a24a"/><circle cx="350" cy="110" r="11" fill="#d9a24a"/><circle cx="326" cy="110" r="7" fill="#7ad4ee"/><circle cx="350" cy="110" r="7" fill="#7ad4ee"/>`,
bot:(h,s)=>`<path d="M306 168h64q8 0 8 8v44q0 8-8 8h-64q-8 0-8-8v-44q0-8 8-8z" fill="${h?'#5fae9f':'#e08a3c'}"/><path d="M312 178h52v26h-52z" fill="#2b3338"/><path d="${h?'M320 191l10 9 24-17':'M344 180l-14 13h9l-5 10 15-14h-9z'}" fill="${h?'none':'#ffc438'}" stroke="${h?'#9be08a':'none'}" stroke-width="5" stroke-linecap="round"/><circle cx="316" cy="230" r="9" fill="#2b3338"/><circle cx="338" cy="230" r="9" fill="#2b3338"/><circle cx="360" cy="230" r="9" fill="#2b3338"/><path d="M328 156h20v14h-20z" fill="#8fa0a8"/><path d="M302 104h72q8 0 8 8v40q0 8-8 8h-72q-8 0-8-8v-40q0-8 8-8z" fill="${h?'#7cc7b8':'#f2a458'}"/><path d="M306 114h64v36h-64z" fill="#c9e6ee"/>${face(338,128,true)}<path d="M338 104v-14" stroke="#8fa0a8" stroke-width="4"/><circle cx="338" cy="86" r="7" fill="${h?'#9be08a':'#d92b57'}"/><path d="M298 184q-20 ${s?-16:h?12:0} -22 ${s?-40:h?22:-14}M378 184q14 ${s?-16:h?12:0} 14 ${s?-40:h?22:-14}" fill="none" stroke="#8fa0a8" stroke-width="9" stroke-linecap="round"/>${s?'<path d="M252 110h44v26h-44z" fill="#fffaf1"/><text x="274" y="130" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="20" fill="#d92b57">38</text>':''}`,
camel:h=>`<path d="M294 236q-6-46 14-58q10-26 30-26q20 0 30 26q20 12 14 58z" fill="#d9a865"/><path d="M314 236q0-40 24-46q24 6 24 46z" fill="#f0d3a0"/><path d="M300 180q38 22 76 0l4 18q-42 22-84 0z" fill="#2f9fc4"/><path d="M306 190l6 12 6-9 6 12 6-9 7 11 7-11 6 9 6-12 6 9 6-12" fill="none" stroke="#ffc438" stroke-width="3"/><path d="M308 116q-18-2-18 12q12 6 22-2zM368 116q18-2 18 12q-12 6-22-2z" fill="#b98545"/><path d="M308 130q0-30 30-30t30 30q0 14-6 22q4 20-24 22q-28-2-24-22q-6-8-6-22z" fill="#e2b574"/><ellipse cx="338" cy="158" rx="22" ry="14" fill="#f0d3a0"/>${face(338,132,true)}<path d="M330 155v4M346 155v4" stroke="#8a5a2c" stroke-width="3" stroke-linecap="round"/><path d="M306 112q2-26 32-28q30 2 32 28q-32-12-64 0z" fill="#d92b57"/><path d="M304 114q34-14 68 0v7q-34-14-68 0z" fill="#ffc438"/><circle cx="338" cy="84" r="6" fill="#ffc438"/>${h?'<path d="M298 196q-22-14-20-40M378 196q18-14 14-40" fill="none" stroke="#d9a865" stroke-width="12" stroke-linecap="round"/>':'<path d="M298 200q-16 8-18 24M378 200q12 8 14 24" fill="none" stroke="#d9a865" stroke-width="12" stroke-linecap="round"/>'}`,
magpie:(h,s)=>`<path d="M360 214l42 34-8 6-46-24z" fill="#1f4a63"/><path d="M296 236q-8-58 24-76h36q32 18 24 76z" fill="#23293a"/><path d="M312 236q-4-46 26-52q30 6 26 52z" fill="#fffaf1"/><path d="M302 176q-24 ${h?20:s?-30:8} -20 ${h?48:s?-48:36}q20-2 30-28z" fill="#1f4a63"/><path d="M374 176q20 ${h?20:s?-30:8} 16 ${h?48:s?-48:36}q-16-2-26-28z" fill="#1f4a63"/><ellipse cx="338" cy="136" rx="31" ry="29" fill="#23293a"/><path d="M330 108q8-16 20-14q-6 8-4 16z" fill="#23293a"/>${face(338,130,true)}<path d="M328 141h20l-10 17z" fill="#8fa0a8"/><path d="M328 141h20l-10 7z" fill="#c9d1da"/>${h?'<path d="M322 200q16 12 32 0" fill="none" stroke="#5fbf5a" stroke-width="5" stroke-linecap="round"/>':`<g transform="translate(${s?-62:-56} ${s?-28:14})"><path d="M326 168a8 8 0 0 1 16 0" fill="none" stroke="#c98a2c" stroke-width="4"/><path d="M318 168h32l5 26h-42z" fill="#ffc438"/><path d="M322 172h7l-3 18h-8z" fill="#fff" opacity=".5"/></g>`}`,
bear:h=>`<path d="M292 236q-8-60 22-76h48q30 16 22 76z" fill="#8a5230"/><path d="M310 176h56l6 60h-68z" fill="#fffaf1"/><path d="M318 176l-6-14M358 176l6-14" stroke="#fffaf1" stroke-width="6"/><path d="M324 200h28v16h-28z" fill="#e8dcc6"/><circle cx="310" cy="114" r="11" fill="#8a5230"/><circle cx="366" cy="114" r="11" fill="#8a5230"/><circle cx="310" cy="114" r="6" fill="#d9a873"/><circle cx="366" cy="114" r="6" fill="#d9a873"/><ellipse cx="338" cy="138" rx="35" ry="31" fill="#9c6238"/><ellipse cx="338" cy="152" rx="16" ry="12" fill="#e2b98a"/>${face(338,132,h)}<ellipse cx="338" cy="146" rx="6" ry="4" fill="#15323a"/><path d="M314 106q-14-20 6-28q18-14 36 0q20 8 6 28z" fill="#fff"/><path d="M314 100h48v12h-48z" fill="#e6eef0"/><path d="M296 192q-20 ${h?-14:10} -18 ${h?-42:20}" fill="none" stroke="#8a5230" stroke-width="14" stroke-linecap="round"/>${h?'<path d="M254 146h48l-5 8h-38z" fill="#c9d1da"/><path d="M258 146q20-26 40 0z" fill="#e0a050"/><path d="M268 140l6-6M280 138l6-6" stroke="#8a5230" stroke-width="3"/>':''}`,
hamster:(h,s)=>`<path d="M294 236q-10-54 22-70h44q32 16 22 70z" fill="#d98b4a"/><path d="M314 236q-2-42 24-48q26 6 24 48z" fill="#fbe9cf"/><circle cx="312" cy="116" r="10" fill="#d98b4a"/><circle cx="364" cy="116" r="10" fill="#d98b4a"/><circle cx="312" cy="116" r="5" fill="#f2a3b3"/><circle cx="364" cy="116" r="5" fill="#f2a3b3"/><ellipse cx="338" cy="140" rx="${s?43:37}" ry="30" fill="#e39a58"/><ellipse cx="${s?306:311}" cy="152" rx="${h?9:s?17:14}" ry="${h?8:14}" fill="#fbe9cf"/><ellipse cx="${s?370:365}" cy="152" rx="${h?9:s?17:14}" ry="${h?8:14}" fill="#fbe9cf"/>${face(338,132,true)}<path d="M334 142h8l-4 5z" fill="#f2a3b3"/><path d="M334 149h8v7h-8z" fill="#fff"/>${h?'<path d="M300 200q-16 0-22 14M376 200q12 0 16 14" fill="none" stroke="#d98b4a" stroke-width="11" stroke-linecap="round"/>':`<path d="M300 198q-18 ${s?-14:4} -18 ${s?-30:-6}" fill="none" stroke="#d98b4a" stroke-width="11" stroke-linecap="round"/><g transform="translate(0 ${s?-26:0})"><path d="M250 172q24-18 48-6l-24 26z" fill="#e8b45c"/><path d="M250 172q24-18 48-6l-3 6q-20-10-41 4z" fill="#b5702e"/><circle cx="272" cy="176" r="4" fill="#d92b57"/><circle cx="282" cy="172" r="3" fill="#d92b57"/></g>`}`,
walrus:h=>`<path d="M286 236q-10-62 24-80h56q34 18 24 80z" fill="#8a5f4d"/><path d="M308 236q0-44 30-50q30 6 30 50z" fill="#fffaf1"/><path d="M306 202h64M305 216h66" stroke="#2f6f9c" stroke-width="7"/><path d="M294 188q-22 ${h?-10:14} -20 ${h?-40:26}M382 188q16 ${h?-10:14} 14 ${h?-40:26}" fill="none" stroke="#8a5f4d" stroke-width="16" stroke-linecap="round"/><path d="M302 142q0-38 36-38t36 38q0 30-36 30t-36-30z" fill="#a0705c"/><path d="M328 160l3 26q6 2 8-1l1-25zM340 160l1 25q2 3 8 1l3-26z" fill="#fff"/><ellipse cx="325" cy="154" rx="15" ry="12" fill="#c79a86"/><ellipse cx="351" cy="154" rx="15" ry="12" fill="#c79a86"/><g fill="#6d4636"><circle cx="319" cy="152" r="1.600"/><circle cx="326" cy="156" r="1.600"/><circle cx="350" cy="156" r="1.600"/><circle cx="357" cy="152" r="1.600"/></g>${face(338,128,true)}<ellipse cx="338" cy="145" rx="8" ry="5" fill="#15323a"/><path d="M304 114q34-20 68 0l-4-18q-30-14-60 0z" fill="#1d4a68"/><path d="M302 112q36-18 72 0v7q-36-18-72 0z" fill="#fffaf1"/><circle cx="338" cy="96" r="6" fill="#ffc438"/>`,
crab:(h,s)=>`<path d="M296 214l-22 8-6 14M302 222l-16 14M380 214l20 8 4 14M374 222l14 14" fill="none" stroke="#c2452b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M286 200q4-46 52-46t52 46q-8 34-52 34t-52-34z" fill="#e2593a"/><path d="M300 192q8-26 38-26" fill="none" stroke="#f58f72" stroke-width="7" stroke-linecap="round"/><path d="M325 160v-22M351 160v-22" stroke="#c2452b" stroke-width="6"/><circle cx="325" cy="132" r="13" fill="#e2593a"/><circle cx="351" cy="132" r="13" fill="#e2593a"/><circle cx="326" cy="132" r="6" fill="#fff"/><circle cx="350" cy="132" r="6" fill="#fff"/><circle cx="327" cy="133" r="3" fill="#15323a"/><circle cx="349" cy="133" r="3" fill="#15323a"/><path d="M322 ${h?196:200}q16 ${h?14:s?16:8} 32 0" fill="none" stroke="#7a1f10" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 ${h?16:s?-26:0})"><path d="M292 188q-18-8-16-28" fill="none" stroke="#c2452b" stroke-width="10" stroke-linecap="round"/><path d="M276 164q-26-4-24-32q10 2 14 14q2-16 16-22q12 22-6 40z" fill="#e2593a"/><path d="M384 188q14-8 12-28" fill="none" stroke="#c2452b" stroke-width="10" stroke-linecap="round"/><path d="M396 164q-20-14-12-38q12 4 14 18q8-10 20-8q0 24-22 28z" fill="#e2593a"/></g>${h?'<path d="M322 170h32v8q-16 8-32 0z" fill="#fffaf1"/>':`<path d="M252 ${s?92:118}q14 10 30 2" fill="none" stroke="#d9b47c" stroke-width="7" stroke-linecap="round"/>`}`,
turtle:h=>`<path d="M286 236q-8-72 52-76q60 4 52 76z" fill="#4d8f63"/><path d="M300 232q-2-54 38-58q40 4 38 58z" fill="#6fb07f"/><path d="M338 174l-18 14 6 20h24l6-20zM326 208l-14 14M350 208l14 14M320 188l-16-4M356 188l16-4" fill="none" stroke="#4d8f63" stroke-width="4"/><path d="M312 178q26 16 52 0l2 58h-56z" fill="#d92b57"/><path d="M312 178q26 16 52 0v8q-26 14-52 0z" fill="#ffc438"/><path d="M326 200l6 6 6-6 6 6 6-6" fill="none" stroke="#ffc438" stroke-width="3"/><path d="M296 198q-20 ${h?-8:8} -18 ${h?-30:16}M380 198q14 ${h?-8:8} 14 ${h?-30:16}" fill="none" stroke="#8cc47a" stroke-width="13" stroke-linecap="round"/><path d="M306 136q0-32 32-32t32 32q0 28-32 28t-32-28z" fill="#9ad08a"/>${face(338,130,true)}<path d="M334 143h2M341 143h2" stroke="#3f7a48" stroke-width="3" stroke-linecap="round"/><path d="M306 116q32-16 64 0l-6-20q-26-12-52 0z" fill="#23293a"/><path d="M318 104q4-6 8 0q-4 6-8 0zM334 101q4-6 8 0q-4 6-8 0zM350 104q4-6 8 0q-4 6-8 0z" fill="#fff"/>${h?'<path d="M262 160h32q-2 16-16 16t-16-16z" fill="#fffaf1"/><path d="M264 166h28" stroke="#2f9fc4" stroke-width="3"/><path d="M272 152q4-6 0-12M284 152q4-6 0-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>':''}`,
genie:(h,s)=>`<path d="M352 236q-34-2-26-22q6-12 26-10q14 0 10-14h-46q-10 22 2 32q10 12 34 14z" fill="${h?'#8fc8d8':'#5f7fd0'}"/><path d="M300 194q-4-34 14-42h48q18 8 14 42q-38 16-76 0z" fill="${h?'#a4d8e4':'#7898e4'}"/><path d="M314 190q24 10 48 0v10q-24 10-48 0z" fill="#ffc438"/><path d="M302 162q-24 ${h?16:s?-24:4} -22 ${h?30:s?-44:-10}M374 162q20 ${h?16:s?-24:4} 18 ${h?30:s?-44:-10}" fill="none" stroke="${h?'#a4d8e4':'#7898e4'}" stroke-width="13" stroke-linecap="round"/><path d="M310 122q0-30 28-30t28 30q0 34-28 34t-28-34z" fill="${h?'#b8e4ee':'#8fabf0'}"/>${face(338,122,true)}<path d="M330 150q8 16 16 0z" fill="#23293a"/><path d="M308 112q4-28 30-28t30 28q-30-14-60 0z" fill="#d92b57"/><path d="M306 114q32-18 64 0v-8q-32-18-64 0z" fill="#ffc438"/><circle cx="338" cy="98" r="6" fill="#4fae9b"/>${h?'<path d="M262 184h34l-3 14h-28z" fill="#fffaf1"/>':'<path d="M268 128l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffc438"/>'}`,
gnome:(h,s)=>`<path d="M296 236q-8-54 20-66h44q28 12 20 66z" fill="#7a4aa0"/><path d="M296 214h84v11h-84z" fill="#3a2a1e"/><path d="M330 211h16v17h-16z" fill="#ffc438"/><path d="M310 140q0-24 28-24t28 24q0 22-28 22t-28-22z" fill="#f0c6a0"/><path d="M308 146q10 8 30 4q20 4 30-4q8 34-30 56q-38-22-30-56z" fill="#fffaf1"/>${face(338,134,true)}<ellipse cx="338" cy="147" rx="8" ry="6" fill="#e59a7c"/><path d="M326 158q12 ${h?10:s?10:4} 24 0" fill="none" stroke="#7a4326" stroke-width="3" stroke-linecap="round"/><path d="M304 126q30-22 68 0q-2-42-50-62q8 22-18 62z" fill="#4f9150"/><path d="M302 122q36-20 72 0v9q-36-18-72 0z" fill="#3a6e3c"/><path d="M300 188q-22 ${h?-4:s?-20:6} -20 ${h?-26:s?-40:12}M376 188q16 6 16 22" fill="none" stroke="#7a4aa0" stroke-width="13" stroke-linecap="round"/><g transform="translate(0 ${h?-14:s?-30:18})"><path d="M258 178q-6-22 10-28l-3-6h20l-3 6q16 6 10 28z" fill="#c9965a"/><path d="M264 149h22v4h-22z" fill="#d92b57"/><circle cx="275" cy="166" r="7" fill="#ffc438"/></g>`,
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
const loco=`<path d="M4 8h12v14h-12z" fill="#a81d42"/><path d="M2 5h16v4h-16z" fill="#7a1533"/><path d="M7 11h6v6h-6z" fill="#ffe08a"/><path d="M15 12h19q4 0 4 5v7h-23z" fill="#d92b57"/><path d="M27 4h6v9h-6z" fill="#2b3338"/><path d="M2 22h37v4h-37z" fill="#2b3338"/><g fill="#15323a"><circle cx="9" cy="28" r="4"/><circle cx="21" cy="28" r="4"/><circle cx="33" cy="28" r="4"/></g>`;
function pochta(){const cells=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++){const x=134+c*34,y=22+r*30,k=(r*4+c*3)%5;cells.push(`<path d="M${x} ${y}h30v26h-30z" fill="#5b2f2a"/>`+(k==0?`<path d="M${x+4} ${y+10}h22v16h-22z" fill="#e0a162"/><path d="M${x+13} ${y+10}h4v16h-4z" fill="#ffc438"/>`:k==1||k==3?`<path d="M${x+3} ${y+13}h24v13h-24z" fill="#fffaf1"/><path d="M${x+3} ${y+13}l12 8 12-8" fill="none" stroke="#d92b57" stroke-width="1.500"/>`:k==2?`<path d="M${x+5} ${y+15}h20v11h-20z" fill="#7ad4ee"/><path d="M${x+8} ${y+6}h14v9h-14z" fill="#f08a4b"/>`:''))}
put(`<svg data-m="pochta" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="pw" x2="0" y2="1"><stop stop-color="#8fd3ea"/><stop offset="1" stop-color="#ffe6b5"/></linearGradient></defs>
<path d="M-600-600h1600v900h-1600z" fill="#7b4a78"/><path d="M-600 196h1600v110h-1600z" fill="#5c3459"/><path d="M-600 192h1600v7h-1600z" fill="#9c6696"/>
<circle cx="70" cy="58" r="44" fill="#8a5128"/><circle cx="70" cy="58" r="37" fill="url(#pw)"/><path d="M35 70l20-26 13 16 14-22 24 34q-6 23-36 23t-35-25z" fill="#5a86a8"/><path d="M55 44l-8 11 8-2 6 1zM82 38l-9 14 9-3 8 3z" fill="#fff"/><path d="M68 21h4v74h-4zM33 56h74v4h-74z" fill="#8a5128"/>
<path d="M128 14h144v98h-144z" fill="#8a5128"/>${cells.join('')}
<circle cx="338" cy="48" r="24" fill="#8a5128"/><circle cx="338" cy="48" r="19" fill="#fffaf1"/><path d="M338 48v-12M338 48l9 5" stroke="#15323a" stroke-width="3" stroke-linecap="round"/>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy,view.sly)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#a9643a"/><path d="M-600 228h1600v7h-1600z" fill="#d08a55"/>
<path d="M146 216h108v12h-108z" fill="#41525a"/><g fill="#8fa0a8"><circle cx="156" cy="222" r="4"/><circle cx="178" cy="222" r="4"/><circle cx="200" cy="222" r="4"/><circle cx="222" cy="222" r="4"/><circle cx="244" cy="222" r="4"/></g>
<path d="M168 172h64v44h-64z" fill="#d6935a"/><path d="M216 172h16v44h-16z" fill="#b8743c"/><path d="M194 172h10v44h-10z" fill="#ffc438"/>
${view.happy?'<path d="M168 172l-20-18h22l12 18zM232 172l20-18h-22l-12 18z" fill="#c67f42"/><g fill="#ffc438"><path d="M200 128l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/></g>':'<path d="M162 162h76v13h-76z" fill="#b56d33"/><path d="M194 162h10v13h-10z" fill="#ffc438"/>'}
<path d="M178 182h26v20h-26z" fill="#fffaf1"/><path d="M186 189q0-5 5-5t5 5q0 3-5 4v1M191 198v.2" fill="none" stroke="#d92b57" stroke-width="3" stroke-linecap="round"/></svg>`)}
function depo(){put(`<svg data-m="depo" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="dz" x2="0" y2="1"><stop stop-color="#7a5aa6"/><stop offset=".6" stop-color="#ff9f7a"/><stop offset="1" stop-color="#ffd98a"/></linearGradient></defs>
<path d="M-600-600h1600v620h-1600z" fill="#7a5aa6"/><path d="M-600 0h1600v230h-1600z" fill="url(#dz)"/><circle cx="262" cy="96" r="26" fill="#ffe08a"/>
<path d="M-600 170q140-70 280-10q130-80 270 0q110-70 240 0q120-80 250 0q130-60 260 0q130-70 300 0v130h-1600z" fill="#8d4f86"/><path d="M-600 196q300-40 620-10q190-30 380 0q300-40 600 0v110h-1600z" fill="#5f3866"/>
<path d="M-60 96h84v110h-84z" fill="#c4665a"/><path d="M-74 98l56-40 56 40z" fill="#7a2f45"/><path d="M-44 118h22v28h-22zM-10 118h22v28h-22z" fill="#ffe08a"/><path d="M376 60h6v150h-6z" fill="#2b3338"/><path d="M382 ${view.happy?48:66}h34v11h-34z" fill="${view.happy?'#5fbf5a':'#d92b57'}"/>
<g fill="#fff" opacity=".8"><circle class="bub" cx="226" cy="118" r="8"/><circle class="bub" cx="236" cy="108" r="11" style="animation-delay:.6s"/><circle class="bub" cx="248" cy="98" r="8" style="animation-delay:1.1s"/></g>
<path d="M146 142h42v58h-42z" fill="#a81d42"/><path d="M140 132h54v12h-54z" fill="#7a1533"/><path d="M154 152h26v22h-26z" fill="#ffe08a"/><path d="M186 160h62q14 2 14 20v20h-76z" fill="#d92b57"/><path d="M200 160h7v40h-7zM230 160h7v40h-7z" fill="#ffc438"/><path d="M216 130h20l-4 32h-12z" fill="#2b3338"/><path d="M212 126h28v8h-28z" fill="#ffc438"/><path d="M138 198h128v9h-128z" fill="#2b3338"/><path d="M262 206l18 14h-18z" fill="#41525a"/>
<path d="M150 212a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM184 212a11 11 0 1 0 22 0a11 11 0 1 0-22 0zM218 212a11 11 0 1 0 22 0a11 11 0 1 0-22 0z" fill="#15323a"/><path d="M157 212a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM191 212a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM225 212a4 4 0 1 0 8 0a4 4 0 1 0-8 0z" fill="#ffc438"/>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy,view.sly)}</g>
<path d="M-600 224h1600v5h-1600z" fill="#c9d1da"/><path d="M-600 229h1600v90h-1600z" fill="#6b4a55"/><path d="M-600 238h1600v7h-1600z" fill="#ffc438"/></svg>`)}
/* бусина падает в посылку или вылетает; вагон подъезжает или уезжает */
const fly=(h,ms)=>add(`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">${h}</svg>`,ms);
const toss=up=>fly(`<g class="${up?'drop':'rise'}"><circle cx="200" cy="158" r="9" fill="#d92b57"/><circle cx="197" cy="155" r="3" fill="#fff" opacity=".8"/></g>`,700);
const roll=on=>fly(`<g class="roll ${on?'':'bk'}"><path d="M96 180h40v26h-40z" fill="#1d7f9f"/><path d="M92 175h48v7h-48z" fill="#155f78"/><circle cx="106" cy="213" r="8" fill="#15323a"/><circle cx="127" cy="213" r="8" fill="#15323a"/></g>`,1000);
function zavod(){const G=(x,y,r,c,d,t)=>`<g transform="translate(${x} ${y})"><g class="z-spin" style="animation-duration:${t}s">${gear(r,c,d)}</g></g>`;
put(`<svg data-m="zavod" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><path d="M-600-600h1600v900h-1600z" fill="#2f5d73"/><path d="M-600 190h1600v110h-1600z" fill="#234657"/><path d="M-600 186h1600v7h-1600z" fill="#d9a24a"/>
<g fill="#28526500" stroke="#3a6d85" stroke-width="2" opacity=".8"><path d="M-600 40h1600M-600 90h1600M-600 140h1600"/></g>
${G(52,62,34,'#d9a24a','#a8772c',18)}${G(108,40,22,'#b8863c','#8a6128',11)}${G(352,54,30,'#c9953f','#96692a',15)}
<path d="M120 150h40v14h-26v50h-14zM280 150h-40v14h26v50h14z" fill="#b8863c"/>
<path d="M-600 228h1600v80h-1600z" fill="#6d4a35"/><path d="M-600 228h1600v7h-1600z" fill="#a8774f"/>
<path d="M150 120h100q10 0 10 10v98h-120v-98q0-10 10-10z" fill="#4fae9b"/><path d="M240 120h10q10 0 10 10v98h-20z" fill="#3a8a7b"/><path d="M168 78h64l-18 30v14h-28v-14z" fill="#d9a24a"/><path d="M164 72h72v9h-72z" fill="#f0c26e"/>
<path d="M158 134h52v28h-52z" fill="#15323a"/><path d="${view.happy?'M172 148l8 8 16-17':'M168 148h8M180 148h8M192 148h8'}" fill="none" stroke="${view.happy?'#9be08a':'#ffc438'}" stroke-width="4" stroke-linecap="round"/><path d="M218 138h12v10h-12zM218 152h12v10h-12z" fill="${view.happy?'#9be08a':'#d92b57'}"/>
<path d="M164 196h72v32h-72z" fill="#234657"/>${view.happy?'<path d="M184 214a16 16 0 1 0 32 0a16 16 0 1 0-32 0z" fill="#ffc438"/><path d="M200 203l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff"/>':'<path d="M164 196h72v10h-72z" fill="#3a8a7b"/>'}${G(200,178,13,'#f0c26e','#a8772c',4)}
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy,view.sly)}</g>
<path d="M-600 232h1600v80h-1600z" fill="#6d4a35"/><path d="M-600 228h1600v8h-1600z" fill="#a8774f"/></svg>`)}
/* шар с числом падает в воронку; пар после каждого действия */
const ball=n=>fly(`<g class="drop" style="animation-duration:.8s"><circle cx="200" cy="78" r="17" fill="#d92b57"/><circle cx="194" cy="71" r="5" fill="#fff" opacity=".7"/><text x="200" y="85" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="18" fill="#fff">${n}</text></g>`,800);
const puff=()=>fly('<g fill="#fff" opacity=".85"><circle class="dr" style="--dx:-46px" cx="146" cy="126" r="10"/><circle class="dr" style="--dx:-24px" cx="156" cy="118" r="7"/><circle class="dr" style="--dx:46px" cx="254" cy="126" r="10"/><circle class="dr" style="--dx:24px" cx="244" cy="118" r="7"/></g>',600);
function bazar(){const t=view.happy?0:view.sly?-11:7;put(`<svg data-m="bazar" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="bz" x2="0" y2="1"><stop stop-color="#5fb8dc"/><stop offset="1" stop-color="#ffe9bd"/></linearGradient></defs>
<path d="M-600-600h1600v620h-1600z" fill="#5fb8dc"/><path d="M-600 0h1600v230h-1600z" fill="url(#bz)"/>
<path d="M-600 150h1600v90h-1600z" fill="#d9a873"/><path d="M-600 146h1600v7h-1600z" fill="#e8bd88"/>
<path d="M-140 60h130v120h-130zM420 70h150v110h-150z" fill="#d09a62"/><path d="M-120 180v-64q26-40 52 0v64zM-56 180v-64q18-30 36 0v64zM440 180v-60q26-40 52 0v60z" fill="#8a5a3a"/>
<path d="M176 74h52v78h-52z" fill="#d9a873"/><path d="M172 74q-4-44 30-56q34 12 30 56z" fill="#2f9fc4"/><path d="M180 68q0-30 22-42M224 68q0-30-22-42M202 20v48" fill="none" stroke="#7ad4ee" stroke-width="2.500"/><path d="M200 6h4v14h-4z" fill="#ffc438"/><path d="M186 152v-40q16-26 32 0v40z" fill="#8a5a3a"/><path d="M172 70h60v7h-60z" fill="#ffc438"/>
<path d="M18 60h9v170h-9zM128 60h7v90h-7z" fill="#7a4326"/><path d="M4 44h146l12 34h-170z" fill="#d92b57"/><path d="M26 44h22l-4 34h-24zM70 44h22v34h-24zM114 44h22l6 34h-26z" fill="#fffaf1"/><path d="M-8 78a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0z" fill="#a81d42"/>
<path d="M262 50h142l14 32h-168z" fill="#2f9fc4"/><path d="M284 50h22l-4 32h-24zM328 50h22v32h-24zM372 50h22l6 32h-26z" fill="#fffaf1"/><path d="M250 82a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0a12 9 0 0 0 24 0z" fill="#1d7f9f"/>
<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/>
<path d="M197 140h7v78h-7zM176 216h49v12h-49z" fill="#8a6128"/><circle cx="200" cy="138" r="7" fill="#ffc438"/>
<g transform="rotate(${t} 200 142)"><path d="M146 139h108v6h-108z" fill="#d9a24a"/></g>
<g transform="translate(0 ${-t*.9})"><path d="M150 142l-16 44M150 142l16 44" stroke="#8a6128" stroke-width="2"/><path d="M130 186h40q-4 12-20 12t-20-12z" fill="#d9a24a"/><path d="M138 186q-4-22 8-26l-3-7h14l-3 7q12 4 8 26z" fill="#c9a06a"/></g>
<g transform="translate(0 ${t*.9})"><path d="M250 142l-16 44M250 142l16 44" stroke="#8a6128" stroke-width="2"/><path d="M230 186h40q-4 12-20 12t-20-12z" fill="#d9a24a"/><path d="M240 170h20l4 16h-28z" fill="#59616e"/><path d="M245 170a5 5 0 0 1 10 0" fill="none" stroke="#59616e" stroke-width="3"/></g>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy,view.sly)}</g>
<path d="M-600 232h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v8h-1600z" fill="#c07a4a"/>${[-60,-36,-12,420,444,468].map((x,i)=>`<circle cx="${x}" cy="222" r="11" fill="${['#f08a4b','#d92b57','#ffc438'][i%3]}"/>`).join('')}</svg>`)}
function pekarnya(){const br=(x,y)=>`<path d="M${x} ${y}q2-14 17-14t17 14z" fill="#d9923f"/><path d="M${x+10} ${y-9}l5 6M${x+18} ${y-10}l5 6" stroke="#8a5230" stroke-width="2.500" stroke-linecap="round"/>`;
put(`<svg data-m="pekarnya" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><path d="M-600-600h1600v900h-1600z" fill="#b5674a"/><g fill="#a35a40">${Array.from({length:48},(_,i)=>`<path d="M${-260+(i%12)*76+(i/12|0)%2*38} ${-150+(i/12|0)*92}h34v13h-34z"/>`).join('')}</g><path d="M-600 200h1600v100h-1600z" fill="#7a4031"/><path d="M-600 196h1600v7h-1600z" fill="#d08a6a"/>
<path d="M14 62h106v8h-106zM14 108h106v8h-106z" fill="#7a4326"/>${br(18,62)}${br(54,62)}${br(84,62)}${br(30,108)}${br(72,108)}
<path d="M290 62h110v8h-110z" fill="#7a4326"/><path d="M298 44h22v18h-22z" fill="#7ad4ee"/><path d="M328 38h20v24h-20z" fill="#fffaf1"/><path d="M356 46h24v16h-24z" fill="#ffc438"/>
<path d="M136 228v-84q0-66 64-66t64 66v84z" fill="#d9a873"/><path d="M184 78v-160h32v160z" fill="#c4906a"/><path d="M150 228v-80q0-52 50-52t50 52v80z" fill="#c4906a"/><path d="M162 204v-48q0-40 38-40t38 40v48z" fill="#3a1f1a"/>
<g class="z-bulb"><path d="M172 204q-4-24 12-34q0 12 8 14q-2-24 14-36q-2 20 12 28q4-8 4-12q14 18 6 40z" fill="#f08a4b"/><path d="M184 204q-2-14 8-20q2 8 6 8q0-12 8-18q0 12 8 16q4 8 0 14z" fill="#ffc438"/></g>
<path d="M156 204h88v10h-88z" fill="#8a6128"/>${view.happy?'<path d="M166 204q34-30 68 0z" fill="#e8a94a"/><path d="M184 194l8-6M198 190l8-6M212 192l8-5" stroke="#8a5230" stroke-width="3" stroke-linecap="round"/><g fill="#fff" opacity=".7"><circle class="bub" cx="186" cy="176" r="6"/><circle class="bub" cx="204" cy="170" r="8" style="animation-delay:.6s"/><circle class="bub" cx="220" cy="176" r="5" style="animation-delay:1.1s"/></g>':''}
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy,view.sly)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#c98a52"/><path d="M-600 228h1600v7h-1600z" fill="#e8b27c"/></svg>`)}
/* гиря улетает с весов; кусок пирога летит гостю */
const weight=()=>fly('<g class="rise"><path d="M190 146h20l4 18h-28z" fill="#59616e"/><path d="M195 146a5 5 0 0 1 10 0" fill="none" stroke="#59616e" stroke-width="3"/></g>',700);
const slab=()=>fly('<g class="rise"><path d="M178 200q22-18 46-4l-26 18z" fill="#e8b45c"/><path d="M178 200q22-18 46-4l-3 5q-20-10-39 4z" fill="#b5702e"/></g>',700);
function paluba(){const t=view.happy;put(`<svg data-m="paluba" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="pn" x2="0" y2="1"><stop stop-color="#4faed2"/><stop offset="1" stop-color="#d8f1f0"/></linearGradient></defs>
<path d="M-600-600h1600v620h-1600z" fill="#4faed2"/><path d="M-600 0h1600v160h-1600z" fill="url(#pn)"/><path d="M-600 128h1600v110h-1600z" fill="#17899a"/><path d="M-600 150${Array.from({length:40},()=>'q10-8 20 0t20 0').join('')}v90h-1600z" fill="#0f6f80"/>
<path d="M300 128q14-34 40-30q24-22 44 8q20 0 30 22z" fill="#5aa38c"/><path d="M344 98v-26" stroke="#7a4326" stroke-width="4"/><path d="M344 72q-18-8-24 6q14-2 24-6zM344 72q18-8 24 6q-14-2-24-6zM344 72q-6-16-18-14q6 10 18 14z" fill="#3f9150"/>
<path d="M192-430h16v660h-16z" fill="#7a4326"/><path d="M192-430h5v660h-5z" fill="#9a5a34"/><path d="M200 20L-60 178M200 20l260 158M200 60L30 178M200 60l170 118" stroke="#d9b47c" stroke-width="2.500"/>
<path d="M-600 176h1600v9h-1600z" fill="#9a5a34"/><g fill="#7a4326">${Array.from({length:22},(_,i)=>`<path d="M${-300+i*44} 185h9v46h-9z"/>`).join('')}</g>
<path d="M112 184h40v46h-40z" fill="#a9643a"/><path d="M108 194h48v6h-48zM108 216h48v6h-48z" fill="#59616e"/>
<path d="M-600 228h1600v80h-1600z" fill="#c98a52"/>
<ellipse cx="206" cy="222" rx="44" ry="11" fill="#b98d50"/><ellipse cx="206" cy="212" rx="42" ry="11" fill="#d9b47c"/><ellipse cx="206" cy="202" rx="39" ry="10" fill="#c79a5e"/><ellipse cx="206" cy="192" rx="36" ry="10" fill="#d9b47c"/><ellipse cx="206" cy="191" rx="20" ry="5" fill="#8a6128"/>${t?'<path d="M200 10l54 14-54 14z" fill="#5fbf5a"/><path d="M196 150q10-16 24-4t20-4" fill="none" stroke="#d9b47c" stroke-width="7" stroke-linecap="round"/>':'<path d="M200 10l54 14-54 14z" fill="#d92b57"/><path d="M238 200q22 6 26 26" fill="none" stroke="#d9b47c" stroke-width="7" stroke-linecap="round"/>'}
<g class="live">${CAT}</g><g class="${t?'hop':'live l2'}">${WHO[view.who](t,view.sly)}</g>
<path d="M-600 232h1600v80h-1600z" fill="#c98a52"/><path d="M-600 228h1600v7h-1600z" fill="#e8b27c"/><path d="M-600 246h1600v3h-1600z" fill="#a9703e"/></svg>`)}
function chajhana(){const t=view.happy;put(`<svg data-m="chajhana" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><defs><linearGradient id="ch" x2="0" y2="1"><stop stop-color="#7cc4e0"/><stop offset="1" stop-color="#fbe4c0"/></linearGradient></defs>
<path d="M-600-600h1600v620h-1600z" fill="#7cc4e0"/><path d="M-600 0h1600v230h-1600z" fill="url(#ch)"/>
<path d="M-600 180l140-90 90 60 120-110 130 120 90-70 100 60 80-90 130 100 110-80 120 90 120-60 370 90v90h-1600z" fill="#7f9fc4"/><path d="M-250 40l-34 32 20-4 14 8 16-10 18 6zM150 60l-22 24 14-3 10 6 12-8 12 5z" fill="#fff"/>
<path d="M-600 170q200-60 400-20q200-50 420 0q220-50 400 0q200-40 380 10v90h-1600z" fill="#5f9a78"/>
<path d="M-600 186h1600v50h-1600z" fill="#9a5a34"/><path d="M-600 182h1600v7h-1600z" fill="#c07a4a"/><g fill="#7a4326">${Array.from({length:30},(_,i)=>`<path d="M${-320+i*34} 192h6v36h-6z"/>`).join('')}</g>
<path d="M124-60h16v290h-16zM264-60h16v290h-16z" fill="#8a5128"/><path d="M118 34h28v8h-28zM258 34h28v8h-28zM120 190h24v10h-24zM260 190h24v10h-24z" fill="#c07a4a"/><path d="${[132,272].map(x=>Array.from({length:6},(_,i)=>`M${x} ${54+i*22}l5 9-5 9-5-9z`).join('')).join('')}" fill="#c07a4a"/>
<path d="M-600 228h1600v80h-1600z" fill="#a81d42"/>
<path d="M150 206h104v8h-104z" fill="#7a4326"/><path d="M160 214h8v16h-8zM236 214h8v16h-8z" fill="#5b301a"/>
<path d="M178 206q-12-34 24-38q36 4 24 38z" fill="#2f6fb0"/><path d="M182 190q20 8 40 0" fill="none" stroke="#fff" stroke-width="3"/><path d="M190 180l5 5 5-5 5 5 5-5 5 5" fill="none" stroke="#ffc438" stroke-width="2.500"/><path d="M226 184q18-2 20-18" fill="none" stroke="#2f6fb0" stroke-width="8" stroke-linecap="round"/><path d="M180 178q-20 0-14 20q4 6 12 2" fill="none" stroke="#2f6fb0" stroke-width="6"/><path d="M188 168h28v5h-28z" fill="#1d4a78"/><circle cx="202" cy="163" r="5" fill="#ffc438"/>
${t?'<g fill="#fff" opacity=".8"><circle class="bub" cx="248" cy="154" r="6"/><circle class="bub" cx="254" cy="146" r="8" style="animation-delay:.6s"/><circle class="bub" cx="246" cy="140" r="5" style="animation-delay:1.1s"/></g>':''}
<g class="live">${CAT}</g><g class="${t?'hop':'live l2'}">${WHO[view.who](t,view.sly)}</g>
<path d="M-600 232h1600v80h-1600z" fill="#a81d42"/><path d="M-600 228h1600v7h-1600z" fill="#ffc438"/><path d="M-600 246${Array.from({length:40},()=>'l20 10 20-10').join('')}" fill="none" stroke="#ffc438" stroke-width="3"/></svg>`)}
function klad(){const t=view.happy,m=(x,y,r=6)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#ffc438" stroke="#c98a2c"/>`;put(`<svg data-m="klad" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><path d="M-600-600h1600v900h-1600z" fill="#2c3b60"/>
<path d="M-600 60q120-60 240-10q90-70 200-20q100-60 190-10q110-50 200 10q110-60 220 0q130-50 550 20v260h-1600z" fill="#364a75"/><path d="M-600 150q200-70 380-20q160-60 320-10q170-50 330 10q200-50 570 10v170h-1600z" fill="#41588a"/>
<path d="M20 230l12-44 14 44zM40 230l8-28 12 28z" fill="#7ad4ee"/><path d="M32 186l4 44h10z" fill="#4faed2"/><path d="M372 90l10-30 12 30-10 18zM394 104l8-20 9 20-8 12z" fill="#b98be0"/>
<path d="M-600 228h1600v80h-1600z" fill="#5b4434"/>
<path d="M96 230q20-34 60-36q44-22 92 0q44 2 64 36z" fill="#e0a21c"/><path d="M108 230q30-28 60-26q36-16 72 0q34 0 56 26z" fill="#ffc438"/>${m(124,222)}${m(142,210)}${m(262,212)}${m(284,222)}${m(156,226)}${m(250,226)}
<path d="M158 178h88v48h-88z" fill="#9a5a34"/><path d="M158 178h10v48h-10zM236 178h10v48h-10zM158 200h88v6h-88z" fill="#ffc438"/>
${t?'<path d="M158 160q0-38 44-38t44 38v4h-88z" fill="#7a4326"/><path d="M164 176q10-18 24-12q14-12 28 0q16-6 24 12z" fill="#ffc438"/><path d="M184 164l8-9 8 9-8 11z" fill="#7ad4ee"/><path d="M210 162l7-8 7 8-7 10z" fill="#d92b57"/><g class="z-bulb"><path d="M202 88v18M172 98l10 14M232 98l-10 14" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/></g>':'<path d="M154 180q0-34 48-34t48 34z" fill="#b5673a"/><path d="M164 180q0-28 6-31h6v31zM228 180v-31h6q6 3 6 31z" fill="#ffc438"/>'}
<path d="M193 194h18v18h-18z" fill="#ffc438"/><circle cx="202" cy="201" r="3" fill="#5b301a"/><path d="M200 202h4l1 7h-6z" fill="#5b301a"/>
<g class="live">${CAT}</g><g class="${t?'hop':'live l2'}">${WHO[view.who](t,view.sly)}</g>
<path d="M-600 232h1600v80h-1600z" fill="#5b4434"/><path d="M-600 228h1600v7h-1600z" fill="#7a5d45"/>${m(-40,240,8)}${m(150,244,8)}${m(230,242,7)}${m(440,240,8)}</svg>`)}
/* кусок каната отлетает; монета падает в сундук */
const snip=()=>fly('<g class="rise"><path d="M176 180q14-12 28 0t28 0" fill="none" stroke="#d9b47c" stroke-width="9" stroke-linecap="round"/></g>',700);
const coin=()=>fly('<g class="drop"><ellipse cx="202" cy="168" rx="11" ry="11" fill="#ffc438" stroke="#c98a2c" stroke-width="3"/><path d="M202 161v14" stroke="#c98a2c" stroke-width="3"/></g>',700);
function scene(o={}){view.sly=false;Object.assign(view,o);if(th==1)return valley();if(th==2)return pochta();if(th==3)return depo();if(th==4)return zavod();if(th==5)return bazar();if(th==6)return pekarnya();if(th==7)return paluba();if(th==8)return chajhana();if(th==9)return klad();const c=lerp(view.f),bt=(x,y,col,w=16)=>`<path d="M${x} ${y}v-14h-2v-5h${w-6}v5h-2v14q10 4 10 14v12q0 4-4 4h-${w+4}q-4 0-4-4v-12q0-10 10-14z" transform="translate(0 -22)" fill="${col}"/><rect x="${x-6}" y="${y-8}" width="4" height="14" rx="2" fill="#fff" opacity=".45"/>`;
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
/* ---------- алгебра: запись с буквой ---------- */
const VAR=['x','y','a','k','p','n'],co=(n,v)=>v?(n==1?v:n+v):''+n,busin=n=>pl(n,'бусину','бусины','бусин');
/* готовая запись, как в учебнике: 5 × x пишут 5x, деление дробью */
const wr=(a,o,b)=>o=='×'?(isNaN(a)?b+a:a+b):o=='÷'?fr(a,b):`${a} ${o} ${b}`;
const mixUp=o=>o.sort(()=>Math.random()-.5);
Object.assign(G,{
packAdd(){const c=N(2,5);return{t:'pack',v:'x',n:1,c,r:N(4,9),who:'dove',h:'Первая посылка',x:`В закрытой коробке лежит <b>x</b> бусин. Сколько их, мы не знаем. Положи туда ещё ${busin(c)}.`}},
packSub(){const c=N(2,4);return{t:'pack',v:'x',n:1,c:-c,r:N(6,9),who:'dove',h:'Посылка тяжеловата',x:`В коробке снова <b>x</b> бусин. Теперь вынь ${busin(c)}.`}},
packMul(){const n=N(3,5);return{t:'pack',v:'x',n,c:0,r:N(3,9),who:'dove',h:'Много одинаковых',x:`Собери ${pl(n,'коробку','коробки','коробок')}, в каждой по <b>x</b> бусин.`}},
add(){const v=R(VAR),n=N(3,15),[x,why]=R([[`В посылке <b>${v}</b> марок. Положили ещё ${n}. Сколько марок стало?`,'Положили ещё, марок стало больше.'],[`Синяя посылка весит <b>${v}</b>&nbsp;kg, красная на ${n}&nbsp;kg тяжелее. Сколько весит красная?`,'«Тяжелее на» значит прибавить.'],[`В понедельник пришло <b>${v}</b> писем, во вторник на ${n} больше. Сколько писем пришло во вторник?`,'«Больше на» значит прибавить.']]);return{sk:'add',t:'expr',v,A:v,op:'+',B:n,nums:[n],who:'dove',h:'Подпиши посылку',x,why}},
sub(){const v=R(VAR),n=N(3,15),[x,why]=R([[`На полке было <b>${v}</b> посылок. Забрали ${n}. Сколько осталось?`,'Было то, что под буквой, из него и вычитаем.'],[`До горной почты <b>${v}</b>&nbsp;km. Голубь уже пролетел ${n}&nbsp;km. Сколько осталось лететь?`,'Из всего пути вычитаем пройденный.']]);return{sk:'sub',t:'expr',v,A:v,op:'−',B:n,nums:[n],who:'dove',h:'Стало меньше',x,why}},
subRev(){const v=R(VAR),n=N(4,12)*5,[x,why]=R([[`В сумке было ${pl(n,'письмо','письма','писем')}. Голубь разнёс <b>${v}</b> писем. Сколько осталось в сумке?`,`Было ${n}, из них и вычитаем.`],[`Лента была длиной ${n}&nbsp;cm. Для посылки отрезали <b>${v}</b>&nbsp;cm. Сколько осталось?`,`Вся лента ${n}&nbsp;cm, от неё и отрезаем.`]]);return{sk:'sub',t:'expr',v,A:n,op:'−',B:v,nums:[n],who:'hog',h:'Что от чего отнять?',x,why}},
mul(){const v=R(VAR),n=N(3,9),[x,per,why]=R([[`В каждой пачке <b>${v}</b> открыток. На столе ${pl(n,'пачка','пачки','пачек')}. Сколько всего открыток?`,v,`Берём по ${v} открыток ${pl(n,'раз','раза','раз')}.`],[`На каждую посылку клеят ${pl(n,'марку','марки','марок')}. Сколько марок нужно на <b>${v}</b> посылок?`,n,`Берём по ${n}, и так ${v} раз.`]]);return{sk:'mul',t:'expr',v,A:n,op:'×',B:v,per,nums:[n],who:'goat',h:'Поровну в каждой',x,why:why+' Знак × между числом и буквой не пишут.'}},
div(){const v=R(VAR),n=N(3,9),[x,why]=R([[`<b>${v}</b> писем разложили поровну в ${pl(n,'ящик','ящика','ящиков')}. Сколько писем в одном ящике?`,'Раскладывают письма, их и делим.'],[`Ленту длиной <b>${v}</b>&nbsp;cm разрезали на ${pl(n,'равную часть','равные части','равных частей')}. Какой длины одна часть?`,'Режут ленту, её длину и делим.']]);return{sk:'div',t:'expr',v,A:v,op:'÷',B:n,nums:[n],who:'hog',h:'Разложи поровну',x,why:why+' Деление записывают дробью.'}},
readOn(){const v=R(VAR),n=N(3,9);return{sk:'read',t:'sel',v,o:mixUp([[`${v} + ${n}`,1],[`${n} + ${v}`,1],[`${n}${v}`,0,`Это ${n} раз по ${v}, то есть в ${pl(n,'раз','раза','раз')} больше. А здесь больше на ${n}.`],[`${v} − ${n}`,0,`Так получится меньше, чем ${v}.`]]),who:'goat',h:'Найди верные записи',x:`На полке <b>${v}</b> посылок, на складе <b>на ${n}</b> больше. Сколько посылок на складе? Выбери все верные записи.`,why:`Прибавлять можно в любом порядке: ${v} + ${n} и ${n} + ${v} равны.`}},
readIn(){const v=R(VAR),n=3;return{sk:'read',t:'sel',v,o:mixUp([[`${n}${v}`,1],[`${v} + ${v} + ${v}`,1],[`${v} + ${n}`,0,`Это больше на ${n}. А здесь больше в ${n} раза, нужно взять ${v} три раза.`],[fr(v,n),0,'Это в 3 раза меньше: число разделили на 3 равные части.']]),who:'coon',h:'«На» или «в»?',x:`У голубя <b>${v}</b> писем, у енота <b>в ${n} раза</b> больше. Сколько писем у енота? Выбери все верные записи.`,why:`Взять ${v} три раза: ${v} + ${v} + ${v} = ${n}${v}.`}},
trap(){const v=R(VAR),n=N(3,9),[x,why]=R([[`Красная посылка весит <b>${v}</b>&nbsp;kg. Она <b>на ${n}&nbsp;kg легче</b> синей. Сколько весит синяя?`,'Красная легче, значит, синяя тяжелее. Прибавляем.'],[`Голубю <b>${v}</b> лет. Он <b>на ${n} младше</b> совы. Сколько лет сове?`,'Голубь младше, значит, сова старше. Прибавляем.']]);return{sk:'add',t:'expr',v,A:v,op:'+',B:n,nums:[n],trap:1,who:'coon',h:'Хитрое слово',x,why}},
divMe(){const v=R(VAR),k=N(2,5);return{sk:'div',t:'expr',v,A:v,op:'÷',B:k+1,nums:[k,k+1],me:k,who:'coon',h:'Кого забыли посчитать?',x:`Енот делит <b>${v}</b> орехов поровну: себе и ещё ${['двум','трём','четырём','пяти'][k-2]} друзьям. Сколько орехов у каждого?`,why:`Друзей ${k} и сам енот, всего ${k+1}. Орехи делим на ${k+1}.`}}});
/* ---------- алгебра: одинаковое складываем ---------- */
const VR=['y','q','k','a','x'];
/* слагаемое: [сколько, буква или '']. Вычитаемое всегда меньше каждого своего соседа, чтобы не выйти за ноль */
const line=a=>a.map(([n,v],i)=>(i?n<0?' − ':' + ':n<0?'−':'')+co(Math.abs(n),v)).join('');
const J=(sk,h,x,f,who='mole')=>()=>{const v=R(VR);return{sk,t:'join',v,s:f(v),who,h,x:x(v)}};
const inW=v=>`В каждом вагоне по <b>${v}</b> ящиков.`;
Object.assign(G,{
trAdd(){const v=R(VR),a=N(2,4),b=N(2,4);return{t:'train',v,a,b,op:'+',who:'mole',h:'Прицепи вагоны',x:`${inW(v)} У паровоза уже ${pl(a,'вагон','вагона','вагонов')}. Прицепи ещё ${b}.`}},
trSub(){const v=R(VR),b=N(2,3),a=b+N(2,4);return{t:'train',v,a,b,op:'−',who:'mole',h:'Отцепи вагоны',x:`${inW(v)} В поезде ${pl(a,'вагон','вагона','вагонов')}. Отцепи ${b}.`}},
trOne(){const v=R(VR),a=N(3,6);return{t:'train',v,a,b:1,op:'+',who:'mole',h:'Опоздавший вагон',x:`К поезду ${co(a,v)} спешит последний вагон. На нём написано просто <b>${v}</b>.`}},
like:J('like','Собери один поезд',v=>`${inW(v)} Нажми на два поезда, которые можно соединить.`,v=>{const c=N(1,2)+1;return[[N(c+1,5),v],[N(c+1,6),v],[-c,v]]}),
one:J('one','Вагон без числа',v=>`Сделай запись короче. На одном вагоне числа нет, только <b>${v}</b>.`,v=>[[N(3,6),v],[-1,v],[N(2,4),v]],'goat'),
oneAdd:J('one','Вагоны и ящик',v=>`${inW(v)} А ещё есть отдельные ящики на платформе. Соедини то, что можно.`,v=>[[1,v],[N(2,6),v],[N(1,5),'']],'hog'),
mixed:J('mixed','Вагоны и ящики',v=>`${inW(v)} Отдельные ящики стоят рядом. Сделай запись как можно короче.`,v=>[[N(2,5),v],[N(2,6),''],[N(2,4),v],[N(1,5),'']],'yeti'),
sign:J('sign','Что-то увезли',v=>`Знак минус показывает, что увезли. Он относится к тому, что стоит <b>сразу за ним</b>.`,v=>{const b=N(2,3),n=N(1,3);return[[N(b+2,8),v],[N(n+2,8),''],[-b,v],[-n,'']]}),
same(){const v=R(VR),n=N(4,7),a=N(2,n-2);return{sk:'same',t:'sel',v,o:mixUp([[`${co(a,v)} + ${co(n-a,v)}`,1],[`${n+1}${v} − ${v}`,1],[`${co(a,v)} + ${n-a}`,0,`${n-a} это отдельные ящики, а не вагоны. С ${co(a,v)} они не складываются.`],[`${v} + ${n}`,0,`Здесь один вагон и ${pl(n,'ящик','ящика','ящиков')}. А ${n}${v} это ${pl(n,'вагон','вагона','вагонов')}.`]]),who:'goat',h:`Где спрятано ${n}${v}?`,x:`Выбери все записи, которые равны <b>${n}${v}</b>.`,why:`${co(a,v)} + ${co(n-a,v)} = ${n}${v}, и ${n+1}${v} − ${v} = ${n}${v}.`}},
glued(){const v=R(VR),a=N(2,4),b=N(2,4),c=N(4,7);return{sk:'same',t:'sel',v,o:mixUp([[`${a}${v} + ${b}${v} = ${a+b}${v}`,1],[`${c}${v} − ${v} = ${c-1}${v}`,1],[`${a}${v} + ${b} = ${a+b}${v}`,0,`Липун склеил вагоны с ящиками. ${a}${v} + ${b} короче уже не станет.`],[`${c}${v} − ${v} = ${c}`,0,`Убрали один вагон, осталось ${pl(c-1,'вагон','вагона','вагонов')}: ${c-1}${v}.`]]),who:'goo',h:'Где Липун не напутал?',x:'Липун всё перемешал. Выбери <b>только верные</b> равенства.',why:'Вагоны складываем с вагонами, а буква без числа это один вагон.'}},
long:J('mixed','Самый длинный состав',v=>`Последний поезд Липуна. Сделай запись как можно короче.`,v=>[[N(3,5),v],[N(2,5),''],[-1,v],[N(2,3),v],[N(1,4),'']],'goo')});
/* ---------- алгебра: значение выражения ----------
   top: верх записи, числа и знаки, {c} это буква с числом перед ней; den: число под чертой */
const te=(x,v)=>x.c?co(x.c,v):x,es=(top,den,v)=>{const a=top.map(x=>te(x,v)).join(' ');return den?fr(a,den):a};
const V5=['x','z','m','k','a','n'],V=(v,z)=>`при <b>${v} = ${z}</b>`;
const sh=v=>`Поставь шар с числом на место буквы <b>${v}</b>.`;
Object.assign(G,{
vAdd(){const v=R(V5),z=N(3,12),n=N(4,15);return{t:'calc',v,val:z,top:[{c:1},'+',n],who:'owl',h:'Запусти машину',x:sh(v)}},
vSub(){const v=R(V5),z=N(3,12),n=z+N(4,20);return{t:'calc',v,val:z,top:[n,'−',{c:1}],who:'owl',h:'Машина вычитает',x:`${sh(v)} Теперь буква стоит в конце.`}},
vMul(){const v=R(V5),z=N(3,9),n=N(3,9);return{t:'calc',v,val:z,top:[{c:n}],who:'owl',h:'Спрятанный знак',x:`${sh(v)} Следи, какой знак появится между числами.`}},
times(){const v=R(V5),z=N(4,9),c=3;return{sk:'times',t:'sel',v,o:mixUp([[`${c} × ${z}`,1],[`${z} + ${z} + ${z}`,1],[`${c}${z}`,0,`Число не приписывают рядом. ${c}${v} значит ${c} раза по ${v}.`],[`${c} + ${z}`,0,`Между числом и буквой спрятано умножение, а не сложение.`]]),who:'hog',h:`Что такое ${c}${v}?`,x:`Чему равно <b>${c}${v}</b> ${V(v,z)}? Выбери все верные записи.`,why:`${c}${v} = ${c} × ${z} = ${c*z}.`}},
ordPlus(){const v=R(V5),z=N(3,9),c=N(2,6),n=N(3,15);return{sk:'order',t:'calc',v,val:z,top:Math.random()<.5?[n,'+',{c}]:[{c},'+',n],who:'goat',h:'Что считать первым?',x:`Найди значение ${V(v,z)}. Нажимай на знаки по порядку действий.`}},
ordMin(){const v=R(V5),z=N(3,8),c=N(2,5),n=c*z+N(3,20);return{sk:'order',t:'calc',v,val:z,top:[n,'−',{c}],who:'yeti',h:'Не торопись вычитать',x:`Найди значение ${V(v,z)}. Какой знак нажмёшь первым?`}},
barPlus(){const v=R(V5),d=N(2,6),q=N(3,8),z=N(2,d*q-2),n=d*q-z;return{sk:'bar',t:'calc',v,val:z,top:[{c:1},'+',n],den:d,who:'hog',h:'Черта дроби',x:`Найди значение ${V(v,z)}. Черта тоже знак: она делит весь верх.`}},
barBig(){const v=R(V5),d=N(2,5),z=N(3,8),c=N(2,5);let n=c*z%d;while(n<3)n+=d;if(n>=c*z){n=d*Math.ceil(3/d)}const top=n<c*z&&(c*z-n)%d==0?[{c},'−',n]:[{c},'+',(d-c*z%d)%d+d];return{sk:'bar',t:'calc',v,val:z,top,den:d,who:'bot',h:'Торопыга жмёт на черту',x:`Найди значение ${V(v,z)}. Посчитай сначала весь верх.`}},
story(){const v=R(V5),c=N(2,6),z=N(3,8);if(Math.random()<.5){const n=N(7,14);return{sk:'story',t:'calc',v,val:z,top:[{c},'+',n],who:'goat',h:'Фонарики',x:`В мастерской <b>${v}</b> фонариков, в каждом по ${pl(c,'лампочке','лампочки','лампочек')}. Ещё ${pl(n,'лампочка лежит','лампочки лежат','лампочек лежат')} в коробке. Сколько всего лампочек?`,pick:mixUp([[`${c}${v} + ${n}`,1],[`${v} + ${c} + ${n}`,0,`В каждом фонарике по ${pl(c,'лампочке','лампочки','лампочек')}, поэтому ${c} берём ${v} раз.`],[`${c} + ${n}${v}`,0,`Наоборот: по ${pl(c,'лампочке','лампочки','лампочек')} в каждом фонарике, а ${n} лежат отдельно.`]])}}
const n=c*z+N(4,15);return{sk:'story',t:'calc',v,val:z,top:[n,'−',{c}],who:'goat',h:'Заводные игрушки',x:`Было ${pl(n,'винтик','винтика','винтиков')}. Собрали <b>${v}</b> игрушек, на каждую ушло по ${pl(c,'винтику','винтика','винтиков')}. Сколько винтиков осталось?`,pick:mixUp([[`${n} − ${c}${v}`,1],[`${c}${v} − ${n}`,0,'Сначала было то, от чего отнимают. Сколько винтиков было?'],[`${n} − ${c} − ${v}`,0,`Винтики ушли на каждую игрушку, поэтому ${c} берём ${v} раз.`]])}},
storyBar(){const v=R(V5),d=N(3,6),q=N(3,8),n=N(3,9),z=d*q+n;return{sk:'story',t:'calc',v,val:z,top:[{c:1},'−',n],den:d,who:'bot',h:'Шестерёнки по коробкам',x:`Привезли <b>${v}</b> шестерёнок. Торопыга сломал ${n}, остальные разложили поровну в ${pl(d,'коробку','коробки','коробок')}. Сколько в одной коробке?`,pick:mixUp([[fr(`${v} − ${n}`,d),1],[`${fr(v,d)} − ${n}`,0,'Так сначала раскладывают все шестерёнки, даже сломанные.'],[`${v} − ${fr(n,d)}`,0,'Так на коробки делят только сломанные шестерёнки.']])}},
short(){const v=R(V5),b=N(2,4),a=b+N(2,4),n=N(2,8),z=N(3,9);return{sk:'short',t:'join',v,val:z,s:[[a,v],[n,''],[-b,v]],who:'yeti',h:'Сначала короче',x:`Найди значение ${V(v,z)}. Считать будет легче, если сперва сделать запись короче.`}},
rush(){const v=R(V5),z=N(4,9),c=N(3,5),n=N(3,6);return{sk:'times',t:'sel',v,o:mixUp([[`${c}${v} = ${c*z}`,1],[`${n} + ${c}${v} = ${n+c*z}`,1],[`${c}${v} = ${c}${z}`,0,`Торопыга просто приписал ${z}. А нужно ${c} × ${z} = ${c*z}.`],[`${n} + ${c}${v} = ${(n+c)*z}`,0,`Торопыга сначала сложил ${n} и ${c}. А умножение идёт первым: ${n} + ${c*z} = ${n+c*z}.`]]),who:'bot',h:'Проверь Торопыгу',x:`Он посчитал ${V(v,z)} и ошибся два раза. Выбери <b>верные</b> ответы.`,why:`${c}${v} = ${c} × ${z} = ${c*z}, а ${n} + ${c}${v} = ${n} + ${c*z} = ${n+c*z}.`}}});
/* ---------- уравнения: весы ----------
   cs: сколько мешков в каждой группе, n: гиря рядом с мешками, val: вес мешка */
const VW=['x','k','a','m','y'],kg=n=>n+'&nbsp;kg',sum=a=>a.reduce((s,x)=>s+x,0);
Object.assign(G,{
wOne(){const n=N(2,4),z=N(3,7);return{t:'scale',v:'x',val:z,c:1,n,who:'camel',h:'Сколько весит мешок?',x:`Весы стоят ровно. Слева мешок <b>x</b> и ${pl(n,'гиря','гири','гирь')} по ${kg(1)}. Снимай гири так, чтобы слева остался один мешок, а весы были ровными.`}},
wMany(){const c=N(2,3),z=N(2,4);return{t:'scale',v:'x',val:z,c,n:0,who:'camel',h:'Одинаковые мешки',x:`Слева ${pl(c,'одинаковый мешок','одинаковых мешка','одинаковых мешков')}. Раздели гири справа так, чтобы на каждый мешок пришлась одна кучка.`}},
wBoth(){const c=2,z=N(2,4),n=N(2,3);return{t:'scale',v:'x',val:z,c,n,who:'camel',h:'И мешки, и гири',x:`Слева ${pl(c,'мешок','мешка','мешков')} и ${pl(n,'гиря','гири','гирь')} по ${kg(1)}. Сначала сними лишнее, потом раздели.`}},
eOne(){const v=R(VW),n=N(12,45),z=N(8,40);return{sk:'onest',t:'solve',v,val:z,cs:[1],n,first:Math.random()<.5,who:'camel',h:'Освободи мешок',x:`Найди <b>${v}</b>. Что сделать сразу с обеими чашами?`}},
eMul(){const v=R(VW),c=N(3,9),z=N(6,15);return{sk:'onest',t:'solve',v,val:z,cs:[c],n:0,who:'goat',h:'Мешки без гирь',x:`Найди <b>${v}</b>. Теперь рядом с мешками ничего нет.`}},
eTwo(){const v=R(VW),c=N(2,6);let n;do n=N(4,25);while(n==c);return{sk:'twost',t:'solve',v,val:N(4,15),cs:[c],n,first:Math.random()<.4,who:'hog',h:'Уравнение в два шага',x:`Найди <b>${v}</b>. Сначала сними гирю, потом раздели.`}},
eGath(){const v=R(VW),c=N(2,6);return{sk:'gath',t:'solve',v,val:N(4,12),cs:[1,c],n:0,who:'yeti',h:'Две кучки мешков',x:`Мешки одинаковые, но лежат врозь. Собери их вместе и найди <b>${v}</b>.`}},
root(){const v=R(VW),z=N(3,9),c=N(3,6),n=N(4,12),b=N(5,15),a=N(2,5),e=N(2,7);return{sk:'root',t:'sel',v,o:mixUp([[`${c}${v} + ${n} = ${c*z+n}`,1],[`${v} + ${b} = ${z+b}`,1],[`${a}${v} + ${e} = ${a*10+z+e}`,0,`${a}${v} это ${a} × ${z} = ${a*z}, вместе с ${e} будет ${a*z+e}.`],[`${c}${v} = ${c+z}`,0,`${c} × ${z} = ${c*z}, а здесь числа сложили.`]]),who:'goat',h:'Проверь подстановкой',x:`Мешок весит <b>${v} = ${z}</b>. На каких весах чаши ровные? Выбери все верные.`,why:`Ставим ${z} на место ${v}: ${c} × ${z} + ${n} = ${c*z+n} и ${z} + ${b} = ${z+b}.`}},
eWord(){const v=R(VW);if(Math.random()<.5){const n=N(4,14),z=N(6,20),t=2*z+n;return{sk:'word',t:'solve',v,val:z,cs:[2],n,who:'camel',h:'Мешки изюма',x:`У верблюда <b>${v}</b> мешков изюма, у черепахи на ${n} больше. Вместе у них ${t}. Сколько мешков у верблюда?`,pick:mixUp([[`2${v} + ${n} = ${t}`,1],[`${v} + ${n} = ${t}`,0,`${v} + ${n} это только мешки черепахи. А ${t} у них вместе.`],[`2${v} = ${t}`,0,`Так у них было бы поровну. А у черепахи ещё ${n}.`]])}}
const c=N(2,5),z=N(2,6),t=(c+1)*z;return{sk:'word',t:'solve',v,val:z,cs:[1,c],n:0,who:'camel',h:'Дыня и арбуз',x:`Дыня весит <b>${v}</b>&nbsp;kg, арбуз в ${pl(c,'раз','раза','раз')} тяжелее. Вместе они весят ${kg(t)}. Сколько весит дыня?`,pick:mixUp([[`${v} + ${c}${v} = ${t}`,1],[`${c}${v} = ${t}`,0,`${c}${v} весит один арбуз. А ${t} это вместе с дыней.`],[`${v} + ${c} = ${t}`,0,`Арбуз тяжелее в ${pl(c,'раз','раза','раз')}, а не на ${c}.`]])}},
eThree(){const v=R(VW),d=N(1,4),z=N(6,15),t=3*z+3*d;return{sk:'word',t:'solve',v,val:z,cs:[3],n:3*d,who:'magpie',h:'Три корзины',x:`В первой корзине <b>${v}</b> орехов, в каждой следующей на ${d} больше, чем в предыдущей. Всего ${pl(t,'орех','ореха','орехов')}. Сколько в первой?`,pick:mixUp([[`3${v} + ${3*d} = ${t}`,1],[`3${v} + ${2*d} = ${t}`,0,`Во второй больше на ${d}, в третьей уже на ${2*d}. Вместе это ${3*d}.`],[`3${v} = ${t}`,0,'Так во всех корзинах было бы поровну.']])}},
steal(){const v=R(VW),c=N(2,4),z=N(4,9);let n;do n=N(4,12);while(n==c);const t=c*z+n;return{sk:'root',t:'sel',v,o:mixUp([[`${c}${v} = ${t} − ${n}`,1],[`${v} = ${c*z} ÷ ${c}`,1],[`${c}${v} = ${t}`,0,`Сорока сняла гирю ${n} только с одной чаши. Весы перекосит.`],[`${v} = ${c*z} − ${c}`,0,`${c}${v} это ${pl(c,'мешок','мешка','мешков')}, их делят поровну, а не отнимают ${c}.`]]),who:'magpie',h:'Что подменила Сорока?',x:`Уравнение <b>${c}${v} + ${n} = ${t}</b>. Выбери <b>верные</b> шаги решения.`,why:`Снимаем ${n} с обеих чаш, остаётся ${c}${v} = ${c*z}. Делим на ${c}: ${v} = ${z}.`}},
eBig(){return{...G.eTwo(),who:'magpie',h:'Последняя сделка',x:'Сорока торопит. Но ты знаешь порядок: что сделать с обеими чашами сначала?'}}});
/* ---------- дробь разделить на число: пирог ---------- */
const CK=[[3,4,2],[2,3,3],[3,5,2],[5,6,2],[2,5,3],[1,3,4]],CKB=[[2,3,4],[3,4,6],[2,5,4],[4,5,6]];
const NOD=[[3,4,2],[2,5,3],[5,7,4],[4,9,5],[3,8,5],[1,6,4],[5,8,3],[2,7,5],[3,5,4],[5,6,7]],RED=[[4,5,2],[6,7,3],[3,8,6],[2,3,8],[4,9,6],[8,9,4],[5,6,10],[6,11,4],[2,5,6],[9,10,3]];
const guests=g=>pl(g,'гостя','гостей','гостей');
Object.assign(G,{
ckHalf(){return{t:'cake',n:1,d:2,g:2,who:'bear',h:'Половина на двоих',x:`Осталось ${fr(1,2)} пирога, а гостей двое. Разрежь и раздай поровну.`}},
ckFit(){const [n,d]=R([[4,5],[3,4],[3,5],[5,6]]);return{t:'cake',n,d,g:n,who:'bear',h:'Может, и резать не надо?',x:`Осталось ${fr(n,d)} пирога на ${guests(n)}. Посчитай куски.`}},
ckCut(){return{t:'cake',n:2,d:3,g:4,who:'bear',h:'Кусков меньше, чем гостей',x:`Осталось ${fr(2,3)} пирога на ${guests(4)}. На сколько частей разрезать каждый кусок?`}},
slice(){const [n,d,g]=R(CK);return{sk:'slice',t:'cake',n,d,g,who:'goat',h:'Раздай поровну',x:`Раздели ${fr(n,d)} пирога на ${guests(g)}. Какую часть пирога получит каждый?`}},
sliceMore(){const [n,d,g]=R([[1,2,3],[2,3,6],[1,4,3],[1,2,5],[2,5,6]]);return{sk:'slice',t:'cake',n,d,g,who:'yeti',h:'Гостей больше, чем кусков',x:`Раздели ${fr(n,d)} пирога на ${guests(g)}. Какую часть пирога получит каждый?`}},
sliceBig(){const [n,d,g]=R(CKB);return{sk:'slice',t:'cake',n,d,g,who:'hamster',h:'Гостей стало больше',x:`Хап привёл друзей. Раздели ${fr(n,d)} пирога на ${guests(g)}.`}},
turn(){const [n,d,g]=R(NOD);return{sk:'turn',t:'turn',n,d,g,who:'bear',h:'Без ножа и пирога',x:'Нажимай на части записи, чтобы они менялись. Преврати деление в умножение.'}},
cutf(){const [n,d,g]=R(RED);return{sk:'cutf',t:'turn',n,d,g,who:'hog',h:'Ответ покороче',x:'Реши так же, а ответ запиши несократимой дробью.'}},
claim(){const [n,d,g]=R(NOD);return{sk:'claim',t:'sel',o:mixUp([[`${fr(n,d)} × ${fr(1,g)}`,1],[fr(n,d*g),1],[fr(n*g,d),0,'Так порция вышла бы больше, чем весь остаток пирога.'],[fr(n,d+g),0,`Каждую часть режут на ${g}, поэтому ${d} и ${g} умножают, а не складывают.`]]),who:'yeti',h:'Найди равные',x:`Чему равно ${fr(n,d)} ÷ ${g}? Выбери все верные записи.`,why:`Разделить на ${g} значит взять ${fr(1,g)} часть: ${fr(n,d)} × ${fr(1,g)} = ${fr(n,d*g)}.`}},
grab(){const g=N(3,5),n=N(2,5),[a,b,c]=R(NOD.slice(0,5)),[p,q]=R([[2,3],[3,7],[2,9]]),k=N(4,6);return{sk:'claim',t:'sel',o:mixUp([[`${fr(1,2)} ÷ ${g} = ${fr(1,2*g)}`,1],[`${fr(n,n+1)} ÷ ${n} = ${fr(1,n+1)}`,1],[`${fr(a,b)} ÷ ${c} = ${fr(a*c,b)}`,0,`Хап умножил вместо деления, вот порция и выросла. Верно ${fr(a,b*c)}.`],[`${fr(p,q)} ÷ ${k} = ${fr(p,q+k)}`,0,`Хап сложил ${q} и ${k}, а их нужно умножить. Верно ${fr(p,q*k)}.`]]),who:'hamster',h:'Счёт от Хапа',x:'Хап посчитал порции и дважды схитрил. Выбери <b>верные</b> равенства.',why:'Когда делим на число, кусочки мельчают: нижнее число умножаем. А если кусков хватает на всех, делим сами куски.'}},
dWord(){const [n,d,g]=R([...NOD,...RED].filter(x=>x[2]>2)),[x,u]=R([[`${fr(n,d)}&nbsp;kg теста разделили на ${pl(g,'одинаковую булочку','одинаковые булочки','одинаковых булочек')}. Сколько килограммов теста в одной?`,'kg'],[`${fr(n,d)}&nbsp;ℓ сиропа разлили поровну в ${pl(g,'чашку','чашки','чашек')}. Сколько литров в одной чашке?`,'ℓ'],[`Гирлянду длиной ${fr(n,d)}&nbsp;m разрезали на ${pl(g,'равную часть','равные части','равных частей')}. Сколько метров в одной части?`,'m']]);return{sk:'dword',t:'turn',n,d,g,u,who:'goat',h:'Задача из пекарни',x,pick:mixUp([[`${fr(n,d)} ÷ ${g}`,1],[`${fr(n,d)} × ${g}`,0,'Так получилось бы больше, чем было. А делили на части.'],[`${g} ÷ ${fr(n,d)}`,0,`Делят не ${g}, а то, что было сначала.`]])}},
dBoss(){return{...G.dWord(),who:'hamster',h:'Последняя порция'}}});
/* ---------- число и дробь разделить на дробь ---------- */
const fs=(n,d)=>d==1?''+n:fr(n,d),mxd=(n,d)=>{const q=gcd(n,d),a=n/q,b=d/q;return b==1?''+a:a>b?`${a/b|0}${fr(a%b,b)}`:fr(a,b)},met=n=>pl(n,'метр','метра','метров');
const kus=n=>pl(n,'кусок','куска','кусков'),pia=n=>pl(n,'пиала','пиалы','пиал');
Object.assign(G,{
rp1(){return{t:'rope',n:2,a:1,b:R([3,4]),who:'walrus'}},rp2(){return{t:'rope',n:3,a:3,b:R([4,5]),who:'walrus'}},rp3(){return{t:'rope',n:R([2,4]),a:2,b:3,who:'walrus'}},
meas(){const [n,a,b]=R([[3,1,3],[2,2,5],[4,1,2],[2,2,7],[3,3,8],[4,4,5]]);return{sk:'meas',t:'rope',n,a,b,who:'mole'}},
measB(){const [n,a,b]=R([[6,2,3],[4,2,5],[6,3,4],[3,3,7],[5,5,6]]);return{sk:'meas',t:'rope',n,a,b,who:'goat'}},
nf1(){const n=N(2,9),b=N(3,9);return{sk:'nflip',t:'flipd',A:[n,1],B:[1,b],who:'walrus',h:'Без каната и ножа',x:`Нажимай на части записи и преврати деление в умножение. Сколько раз ${fr(1,b)} помещается в ${n}?`}},
nf2(){const [n,a,b]=R([[10,2,5],[12,3,4],[4,2,3],[9,3,5],[8,4,7],[6,3,8],[14,7,9],[15,5,6]]);return{sk:'nflip',t:'flipd',A:[n,1],B:[a,b],who:'owl',h:'Кусок посложнее',x:'Преврати деление в умножение и сосчитай.'}},
nf3(){const [n,a,b]=R([[5,3,4],[4,3,5],[3,2,5],[2,3,7],[5,4,7]]);return{sk:'nflip',t:'flipd',A:[n,1],B:[a,b],who:'crab',h:'Краб отрезал с остатком',x:'На этот раз куски не сходятся ровно. Ответ запиши дробью.'}},
grow(){const n=N(4,9),b=N(3,6),c=N(2,4);return{sk:'grow',t:'sel',o:mixUp([[`${n} ÷ ${fr(1,c)}`,1],[`${n} ÷ ${fr(b-1,b)}`,1],[`${n} ÷ ${c}`,0,`Делим на ${pl(c,'целую часть','целые части','целых частей')}, каждая меньше ${n}.`],[`${n} × ${fr(b-1,b)}`,0,`Берём только часть от ${n}, выйдет меньше.`]]),who:'yeti',h:'Больше или меньше?',x:`Где ответ будет <b>больше ${n}</b>? Считать не обязательно, представь канат.`,why:`Если куски короче метра, их выйдет больше, чем метров.`}},
ncheck(){const [n,a,b]=R([[6,2,3],[12,3,4],[10,2,5],[15,3,5]]),m=N(3,6),c=N(4,7),k=R([3,5,7]),[p,q,r]=R([[4,2,3],[6,3,5],[9,3,4]]);return{sk:'ncheck',t:'sel',o:mixUp([[`${p} ÷ ${fr(q,r)} = ${p*r/q}`,1],[`${m} ÷ ${fr(1,c)} = ${m*c}`,1],[`${n} ÷ ${fr(a,b)} = ${n*a/b}`,0,`Краб забыл перевернуть дробь. Нужно ${n} × ${fr(b,a)} = ${n*b/a}.`],[`${k} ÷ ${fr(1,2)} = ${fr(k,2)}`,0,`Краб разделил на 2. А половинок в ${k} целых ${2*k}.`]]),who:'crab',h:'Краб считает куски',x:'Краб Щёлк два раза ошибся. Выбери <b>верные</b> равенства.',why:'Второе число переворачиваем и умножаем. Кусков выходит больше, чем было метров.'}},
nword(){const [n,a,b]=R([[6,3,4],[4,2,5],[9,3,5],[8,2,3],[10,5,6],[3,1,8],[6,1,5]]),[x]=R([[`На корабле ${pl(n,'литр','литра','литров')} сока. Его разливают в кружки по <nobr>${fr(a,b)}&nbsp;ℓ</nobr>. Сколько кружек получится?`],[`Парусину длиной ${met(n)} режут на флажки по <nobr>${fr(a,b)}&nbsp;m</nobr>. Сколько флажков выйдет?`],[`В трюме ${kg(n)} сухарей. Их раскладывают в мешочки по <nobr>${fr(a,b)}&nbsp;kg</nobr>. Сколько мешочков нужно?`]]);return{sk:'nword',t:'flipd',A:[n,1],B:[a,b],who:'walrus',h:'Боцман раздаёт припасы',x,pick:mixUp([[`${n} ÷ ${fr(a,b)}`,1],[`${n} × ${fr(a,b)}`,0,'Так найдём часть от всего запаса. А нужно узнать, сколько порций в нём помещается.'],[`${fr(a,b)} ÷ ${n}`,0,`Делят весь запас, а он равен ${n}.`]])}},
nwordB(){return{...G.nword(),who:'crab',h:'Краб прячет запасы'}},
/* чай: [a,b] сколько литров, [c,d] пиала */
te1(){return{t:'tea',a:1,b:2,c:1,d:4,who:'turtle'}},te2(){const [a,b,c,d]=R([[2,3,1,6],[3,4,1,8]]);return{t:'tea',a,b,c,d,who:'turtle'}},te3(){return{t:'tea',a:3,b:4,c:1,d:2,who:'turtle'}},
pour1(){const [a,b,c,d]=R([[4,5,1,10],[3,4,3,8],[1,2,1,6],[2,3,2,9],[5,6,5,12],[1,3,1,12]]);return{sk:'pour',t:'tea',a,b,c,d,who:'goat'}},
pour2(){const [a,b,c,d]=R([[1,6,1,3],[1,4,1,2],[3,8,3,4],[1,5,2,5],[1,4,3,8]]);return{sk:'pour',t:'tea',a,b,c,d,who:'hog',small:1}},
ff1(){const [a,b,c,d]=R([[2,3,1,6],[3,5,1,10],[3,4,1,12],[5,6,1,12],[4,9,2,9],[3,7,3,14],[2,5,2,15]]);return{sk:'fflip',t:'flipd',A:[a,b],B:[c,d],who:'turtle',h:'Дробь на дробь',x:'Преврати деление в умножение. Первая дробь остаётся, вторая переворачивается.'}},
ff2(){const [a,b,c,d]=R([[5,6,1,3],[5,12,2,3],[2,3,7,12],[4,15,4,5],[3,8,1,2],[7,8,1,4],[3,4,2,5]]);return{sk:'fflip',t:'flipd',A:[a,b],B:[c,d],who:'bear',h:'Не всегда поровну',x:'Реши так же. Ответ здесь получится дробью.'}},
partial(){const [a,b,c,d,r,s]=R([[3,4,1,2,1,4],[5,6,1,3,1,6],[7,8,1,4,1,8],[5,8,1,4,1,8],[3,5,2,5,1,5]]),k=a*d/(b*c)|0;return{sk:'partial',t:'sel',one:1,o:mixUp([[`Полных пиал будет ${k}`,1],[`На последнюю пиалу останется <nobr>${fr(r,s)}&nbsp;ℓ</nobr>`,1],[`Получится ${mxd(k*s+r,s)} пиалы`,0,`<nobr>${fr(r,s)}&nbsp;ℓ</nobr> это литры, а не часть пиалы. Последняя пиала наполнится наполовину: выйдет ${mxd(a*d,b*c)}.`],[`Чай разольётся без остатка`,0,`${pia(k)} по <nobr>${fr(c,d)}&nbsp;ℓ</nobr>, и немного чая ещё останется.`]]),who:'yeti',h:'Последняя пиала',x:`В чайнике <nobr>${fr(a,b)}&nbsp;ℓ</nobr> чая, пиала вмещает <nobr>${fr(c,d)}&nbsp;ℓ</nobr>. Выбери все верные фразы.`,why:`Последняя пиала полна наполовину, поэтому ${fr(a,b)} ÷ ${fr(c,d)} = ${mxd(a*d,b*c)}.`}},
fcheck(){const [a,b,c]=R([[1,2,8],[3,4,8],[2,3,9],[1,3,12]]),n=R([2,3]),d=R([5,7]),[p,q,r]=R([[3,4,8],[2,5,10],[2,3,6]]),[u,v,w]=R([[2,5,10],[3,7,14],[3,4,12]]);return{sk:'fcheck',t:'sel',o:mixUp([[`${fr(a,b)} ÷ ${fr(1,c)} = ${a*c/b}`,1],[`${fr(n,d)} ÷ ${fr(1,d)} = ${n}`,1],[`${fr(p,q)} ÷ ${fr(1,r)} = ${fr(p,q*r)}`,0,`Джинн не перевернул вторую дробь. Верно ${fr(p,q)} × ${fr(r,1)} = ${p*r/q}.`],[`${fr(u,v)} ÷ ${fr(1,w)} = ${mxd(v,u*w)}`,0,`Джинн перевернул первую дробь вместо второй. Верно ${u*w/v}.`]]),who:'genie',h:'Фокусы джинна',x:'Джинн Пшик дважды перевернул не то. Выбери <b>верные</b> равенства.',why:'Первая дробь остаётся как есть, а вторую переворачиваем и умножаем.'}},
fword(){const [a,b,c,d]=R([[3,4,1,8],[4,5,2,15],[2,3,1,9],[5,6,5,18],[3,5,1,10],[9,10,3,20]]),x=R([`Черепаха заварила <nobr>${fr(a,b)}&nbsp;kg</nobr> чая и разложила его по коробочкам, по <nobr>${fr(c,d)}&nbsp;kg</nobr> в каждую. Сколько коробочек вышло?`.replace('заварила','собрала'),`От лепёшки осталось ${fr(a,b)}. Гостям дают по ${fr(c,d)} целой лепёшки. Скольким гостям хватит?`,`До вершины <nobr>${fr(a,b)}&nbsp;km</nobr>. Отдых через каждые <nobr>${fr(c,d)}&nbsp;km</nobr>. На сколько таких отрезков делится путь?`]);return{sk:'fword',t:'flipd',A:[a,b],B:[c,d],who:'turtle',h:'Задача из чайханы',x,pick:mixUp([[`${fr(a,b)} ÷ ${fr(c,d)}`,1],[`${fr(a,b)} × ${fr(c,d)}`,0,'Так найдём часть от части. А спрашивают, сколько порций помещается.'],[`${fr(c,d)} ÷ ${fr(a,b)}`,0,'Делят то, что было, а не одну порцию.']])}},
fwordB(){return{...G.fword(),who:'genie',h:'Джинн загадывает задачу'}},
ffB(){return{...G.ff2(),who:'genie',h:'Последний фокус',x:'Реши пример, и джинн вернётся в чайник.'}}});
/* ---------- задачи с полоской: d частей, взяли a; потом n2/d2 остатка ---------- */
const mono=n=>pl(n,'монета','монеты','монет'),rub=n=>pl(n,'рубин','рубина','рубинов'),mys=n=>pl(n,'мышь','мыши','мышей');
/* сколько мелких частей у каждого: m показывает, на сколько режут каждую часть, чтобы остаток делился */
const parts=T=>{const r=T.d-T.a;let m=1;if(T.d2)while(r*m%T.d2)m++;const b=T.d2?r*m*T.n2/T.d2:0;return{m,all:T.d*m,a:T.a*m,b,c:r*m-b}};
const mk=o=>{const p=parts(o);return{...o,t:'model',V:p[o.kn]*o.u}};
const ONE=[[5,3],[7,4],[4,3],[8,5],[6,5],[9,4],[7,2],[5,2]],TW1=[[5,2,2,3],[5,1,3,4],[7,2,2,5],[7,3,1,4],[4,1,2,3],[9,4,3,5],[8,3,2,5]],TW2=[[3,1,3,4],[5,2,1,2],[4,1,1,2],[5,3,2,3],[3,1,1,4],[4,1,5,9]];
Object.assign(G,{
mo1(){const [d,a]=R(ONE),o=mk({d,a,kn:'a',ask:'all',u:N(3,9),nm:['мост','','осталось']});return{...o,who:'dragon',h:'Сколько было монет?',x:`Дракон отдал ${fr(a,d)} своих монет за починку моста. Это ${mono(o.V)}. Сколько монет у него было?`}},
mo2(){const [d,a]=R(ONE),o=mk({d,a,kn:'c',ask:'all',u:N(3,9),nm:['подарил','','осталось']});return{...o,who:'dragon',h:'Известно, что осталось',x:`Дракон подарил ${fr(a,d)} своих рубинов. Осталось ${rub(o.V)}. Сколько рубинов было сначала?`}},
mo3(){const [d,a,n2,d2]=R(TW1),o=mk({d,a,n2,d2,kn:'b',ask:'all',u:N(2,6),nm:['корона','меч','осталось']});return{...o,who:'dragon',h:'Корона и меч',x:`На корону ушло ${fr(a,d)} всех монет, на меч ${fr(n2,d2)} <b>остатка</b>. Меч стоил ${pl(o.V,'монету','монеты','монет')}. Сколько монет было?`}},
allof(){const [d,a]=R(ONE),o=mk({d,a,kn:'a',ask:'c',u:N(3,9),nm:['спят','','сторожат']});return{...o,sk:'allof',who:"bat",h:'Кто сторожит клад?',x:`В пещере ${fr(a,d)} летучих мышей спят, это ${mys(o.V)}. Остальные сторожат клад. Сколько мышей сторожат?`}},
strip(){const [d,a,n2,d2]=R(TW1),o=mk({d,a,n2,d2,kn:'c',ask:'all',u:N(2,6),nm:['ёж','козлик','осталось']});return{...o,sk:'strip',who:'hog',h:'Мешок орехов',x:`Ёж съел ${fr(a,d)} орехов, козлик ${fr(n2,d2)} <b>остатка</b>. ${o.V%10==1&&o.V!=11?'Остался':'Осталось'} ${pl(o.V,'орех','ореха','орехов')}. Сколько орехов было?`}},
chain(){const [d,a,n2,d2]=R(TW2),o=mk({d,a,n2,d2,kn:'c',ask:'all',u:N(2,6),nm:['крыша','пол','осталось']});return{...o,sk:'chain',who:'mole',h:'Остаток не делится',x:`На крышу ушло ${fr(a,d)} досок, на пол ${fr(n2,d2)} <b>остатка</b>. ${o.V%10==1&&o.V!=11?'Осталась':'Осталось'} ${pl(o.V,'доска','доски','досок')}. Сколько досок было?`}},
chainB(){const [d,a,n2,d2]=R(TW2),o=mk({d,a,n2,d2,kn:'b',ask:'all',u:N(2,6),nm:['1-й гном','2-й гном','осталось']});return{...o,sk:'chain',who:'gnome',h:'Два гнома',x:`Первый гном унёс ${fr(a,d)} монет, второй ${fr(n2,d2)} <b>остатка</b>. Второму ${o.V%10==1&&o.V!=11?'досталась':'досталось'} ${mono(o.V)}. Сколько монет было в сундуке?`}},
remain(){const [d,a,n2,d2]=R(TW1.filter(x=>x[0]!=2*x[1])),r=d-a;return{sk:'remain',t:'sel',o:mixUp([[`${fr(n2,d2)} × ${fr(r,d)}`,1],[mxd(n2*r,d2*d),1],[fr(n2,d2),0,`Это часть остатка. А остаток меньше всего клада, он равен ${fr(r,d)}.`],[`${fr(n2,d2)} × ${fr(a,d)}`,0,`${fr(a,d)} уже унесли. Второй берёт от того, что осталось: от ${fr(r,d)}.`]]),who:'owl',h:'Какая это часть клада?',x:`Первый взял ${fr(a,d)} клада, второй ${fr(n2,d2)} <b>остатка</b>. Какую часть всего клада взял второй? Выбери все верные записи.`,why:`Остаток ${fr(r,d)}. ${fr(n2,d2)} от ${fr(r,d)} это ${mxd(n2*r,d2*d)}.`}},
prod(){const [d,a,n2,d2]=R([[5,2,2,3],[7,2,3,5],[8,3,2,5],[4,1,2,3],[9,4,3,5],[6,1,2,5],[3,1,3,4]]),r=d-a;return{sk:'remain',t:'prod',A:[n2,d2],B:[r,d],a,who:'goat',h:'Доля от остатка',x:`Дракон покрасил ${fr(a,d)} пещеры в синий цвет, а ${fr(n2,d2)} <b>остатка</b> в золотой. Какая часть всей пещеры золотая?`}},
bags(){const [n,a,d,p,q]=R([[20,2,5,3,4],[18,1,3,2,3],[28,3,7,4,5],[24,1,4,3,5],[30,3,5,2,3],[16,1,2,4,5]]);return{sk:'ptwo',t:'bags',n,a,d,p,q,rest:n-n*a/d,who:'bear',h:'Золотой песок',x:`У дракона ${kg(n)} золотого песка. ${fr(a,d)} он рассыпал, а остальное сложил в мешочки по <nobr>${fr(p,q)}&nbsp;kg</nobr>. Сколько вышло мешочков?`}},
trick(){const [d,a,n2,d2]=R(TW1.filter(x=>x[0]!=x[3])),r=d-a;return{sk:'remain',t:'sel',one:1,o:mixUp([[`После первого осталось ${fr(r,d)} клада`,1],[`Второй взял ${fr(n2,d2)} от ${fr(r,d)}`,1],[`Второй взял ${fr(n2,d2)} всего клада`,0,'Гном считает от целого сундука. А второй пришёл, когда часть уже унесли.'],[`Первый взял ${fr(a,d)} остатка`,0,'Первый брал из полного сундука, остатка тогда ещё не было.']]),who:'gnome',h:'Отчёт гнома',x:`Первый взял ${fr(a,d)} клада, второй ${fr(n2,d2)} остатка. Гном соврал дважды. Выбери <b>верные</b> фразы.`,why:`Вторая дробь относится к остатку ${fr(r,d)}, поэтому сначала находим его.`}},
bagsB(){return{...G.bags(),who:'gnome',h:'Мешочки гнома'}}});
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
const LESSON3=[
()=>({t:'say',who:'dove',h:'Почта тайных коробок',x:'На горную почту привезли посылки, а сколько внутри, никто не написал. Открывать чужое нельзя. Голубь просит помочь с подписями.',btn:'На почту'}),
G.packAdd,G.packSub,G.packMul,
()=>({t:'secret',who:'dove'}),
G.add,G.sub,G.mul,G.readOn,G.div,G.subRev,
()=>({t:'say',who:'coon',h:'Енот Шуршун переклеил наклейки!',x:'Он обожает хитрые слова и путает всю почту. Три верные подписи, и он сам станет помощником.',btn:'Вернуть порядок'}),
boss(G.trap,3),boss(G.readIn,2),boss(G.divMe,1),
()=>({t:'end',who:'coon'})];
const LESSON4=[
()=>({t:'say',who:'mole',h:'Станция Сцепка',x:'Крот-машинист должен записать в журнал все поезда, но записи не помещаются в строку. Поможешь сделать их короче?',btn:'На станцию'}),
G.trAdd,G.trSub,G.trOne,
()=>({t:'couple',who:'mole'}),
G.like,G.one,G.same,G.oneAdd,G.mixed,G.sign,
()=>({t:'say',who:'goo',h:'На рельсы вылез Липун!',x:'Он склеивает всё подряд: вагоны с ящиками, буквы с числами. Три верных ответа отправят его обратно в банку.',btn:'Расклеить'}),
boss(G.glued,3),boss(()=>({...G.sign(),who:'goo'}),2),boss(G.long,1),
()=>({t:'end',who:'goo'})];
Object.assign(POOL,{add:[G.add,G.trap],sub:[G.subRev,G.sub],mul:[G.mul],div:[G.div,G.divMe],read:[G.readOn,G.readIn],like:[G.like],one:[G.one,G.oneAdd],mixed:[G.mixed,G.long],sign:[G.sign],same:[G.same,G.glued]});
const LESSON5=[
()=>({t:'say',who:'owl',h:'Машина превращений',x:'Сова построила машину: внутрь падает число, а наружу выезжает ответ. Только никто не знает, на какие кнопки нажимать. Поможешь её запустить?',btn:'К машине'}),
G.vAdd,G.vSub,G.vMul,
()=>({t:'machine',who:'owl'}),
G.times,G.ordPlus,G.barPlus,G.ordMin,G.story,G.short,
()=>({t:'say',who:'bot',h:'Робот Торопыга рвётся к кнопкам!',x:'Он нажимает всё подряд слева направо и не смотрит на знаки. Три верных ответа научат его не спешить.',btn:'Остановить робота'}),
boss(G.rush,3),boss(G.storyBar,2),boss(G.barBig,1),
()=>({t:'end',who:'bot'})];
Object.assign(POOL,{times:[G.times,G.rush],order:[G.ordPlus,G.ordMin],bar:[G.barPlus,G.barBig],story:[G.story,G.storyBar],short:[G.short]});
const LESSON6=[
()=>({t:'say',who:'camel',h:'Базарные весы',x:'Верблюд-купец привёз мешки, но забыл, сколько они весят. Взвесить один мешок не выходит: рядом на чаше всегда лежит что-то ещё. Поможешь ему?',btn:'На базар'}),
G.wOne,G.wMany,G.wBoth,
()=>({t:'level',who:'camel'}),
G.eOne,G.root,G.eMul,G.eTwo,G.eGath,G.eWord,
()=>({t:'say',who:'magpie',h:'Сорока утащила гирю!',x:'Она снимает гири только с одной чаши, и все весы на базаре перекосило. Три верных ответа, и Сорока вернёт блестящее.',btn:'Вернуть гири'}),
boss(G.steal,3),boss(G.eThree,2),boss(G.eBig,1),
()=>({t:'end',who:'magpie'})];
const LESSON7=[
()=>({t:'say',who:'bear',h:'Пирог на всех',x:'Медведь-пекарь испёк пироги, но часть уже съели. А гости всё идут! Нужно разделить остаток так, чтобы никто не обиделся.',btn:'В пекарню'}),
G.ckHalf,G.ckFit,G.ckCut,
()=>({t:'share',who:'bear'}),
G.slice,G.turn,G.claim,G.cutf,G.sliceMore,G.dWord,
()=>({t:'say',who:'hamster',h:'Хомяк Хап набил щёки!',x:'Он уверяет, что после дележа его порция должна вырасти. Три верных ответа, и Хап вернёт пироги на стол.',btn:'Спасти пироги'}),
boss(G.grab,3),boss(G.sliceBig,2),boss(G.dBoss,1),
()=>({t:'end',who:'hamster'})];
Object.assign(POOL,{onest:[G.eOne,G.eMul],root:[G.root,G.steal],twost:[G.eTwo],gath:[G.eGath],word:[G.eWord,G.eThree],slice:[G.slice,G.sliceMore,G.sliceBig],turn:[G.turn],claim:[G.claim,G.grab],cutf:[G.cutf],dword:[G.dWord]});
const LESSON8=[
()=>({t:'say',who:'walrus',h:'Корабельный канат',x:'Боцман-морж получил новый канат. Матросам нужны короткие куски, а он никак не поймёт, на сколько их хватит. Поможешь отмерить?',btn:'На палубу'}),
G.rp1,G.rp3,G.rp2,
()=>({t:'ropes',who:'walrus'}),
G.meas,G.nf1,G.grow,G.nf2,G.measB,G.nword,
()=>({t:'say',who:'crab',h:'Краб Щёлк добрался до каната!',x:'Он режет как попало и уверяет, что от деления всегда становится меньше. Три верных ответа, и канат снова у боцмана.',btn:'Спасти канат'}),
boss(G.ncheck,3),boss(G.nwordB,2),boss(G.nf3,1),
()=>({t:'end',who:'crab'})];
const LESSON9=[
()=>({t:'say',who:'turtle',h:'Чайхана в горах',x:'Черепаха заварила чай для путников. Чайник неполный, пиалы разные, а гости уже садятся за стол. На сколько пиал хватит чая?',btn:'К столу'}),
G.te1,G.te2,G.te3,
()=>({t:'cups',who:'turtle'}),
G.pour1,G.ff1,G.partial,G.pour2,G.ff2,G.fword,
()=>({t:'say',who:'genie',h:'Из чайника вылез джинн Пшик!',x:'Он обожает переворачивать, только всегда не то. Три верных ответа отправят его обратно в чайник.',btn:'Не поддаться'}),
boss(G.fcheck,3),boss(G.fwordB,2),boss(G.ffB,1),
()=>({t:'end',who:'genie'})];
const LESSON0=[
()=>({t:'say',who:'dragon',h:'Клад дракона',x:'Дракончик вырос, накопил клад и всем понемногу помогал. Теперь он не помнит, сколько монет было сначала. Нарисуем полоску и узнаем!',btn:'В пещеру'}),
G.mo1,G.mo2,G.mo3,
()=>({t:'resid',who:'dragon'}),
G.allof,G.remain,G.strip,G.prod,G.chain,G.bags,
()=>({t:'say',who:'gnome',h:'Гном Всёмоё у сундука!',x:'Он нарочно путает: берёт часть от остатка, а говорит, что от всего клада. Три верных ответа, и он вернёт монеты.',btn:'Проверить гнома'}),
boss(G.trick,3),boss(G.bagsB,2),boss(G.chainB,1),
()=>({t:'end',who:'gnome'})];
Object.assign(POOL,{meas:[G.meas,G.measB],nflip:[G.nf1,G.nf2,G.nf3],grow:[G.grow],nword:[G.nword],ncheck:[G.ncheck],pour:[G.pour1,G.pour2],fflip:[G.ff1,G.ff2],partial:[G.partial],fword:[G.fword],fcheck:[G.fcheck],allof:[G.allof,G.mo2],remain:[G.remain,G.prod,G.trick],strip:[G.strip],chain:[G.chain,G.chainB],ptwo:[G.bags]});
const L=[
{n:'Лавка зелий',d:'Что такое отношение и части',st:LESSON1,sk:['mix','eq','red','part'],hp:n=>'Осталось прогнать туман: '+pl(n,'зелье','зелья','зелий'),end:['Туман рассеялся!','Путаник ушёл учить порядок чисел.']},
{n:'Мастерская мостов',d:'Отношение и дробь',st:LESSON2,sk:['frac','whole','truth','ratio','fbar'],hp:n=>'Перевёртыш держится: '+pl(n,'ответ','ответа','ответов'),end:['Мост готов!','Перевёртыш встал на ноги, а козлик уже у бабушки.']},
{n:INFO.les[2],d:'Буква вместо числа',st:LESSON3,sk:['add','sub','mul','read','div'],hp:n=>'Енот держит чужие наклейки: '+n,end:['Почта работает!','Енот вернул наклейки и теперь помогает голубю.']},
{n:INFO.les[3],d:'Как сделать запись короче',st:LESSON4,sk:['like','one','same','mixed','sign'],hp:n=>'Липун ещё липнет: '+pl(n,'ответ','ответа','ответов'),end:['Поезда отправлены!','Липун сидит в банке и клеит только марки.']},
{n:INFO.les[4],d:'Находим значение записи',st:LESSON5,sk:['times','order','bar','story','short'],hp:n=>'До остановки Торопыги: '+pl(n,'ответ','ответа','ответов'),end:['Машина работает!','Торопыга теперь смотрит на знаки, прежде чем нажимать.']},
{n:INFO.les[5],d:'Решаем уравнения',st:LESSON6,sk:['onest','root','twost','gath','word'],hp:n=>'Сорока держит гири: '+n,end:['Весы стоят ровно!','Сорока вернула гири и теперь следит за честным весом.']},
{n:INFO.les[6],d:'Делим дробь на число',st:LESSON7,sk:['slice','turn','claim','cutf','dword'],hp:n=>'Хап прячет порции: '+n,end:['Хватило всем!','Хап вернул пироги и сам раздаёт их гостям.']},
{n:INFO.les[7],d:'Делим число на дробь',st:LESSON8,sk:['meas','nflip','grow','nword','ncheck'],hp:n=>'Краб тянет канат: '+n,end:['Канат нарезан!','Краб Щёлк теперь режет только по разметке.']},
{n:INFO.les[8],d:'Делим дробь на дробь',st:LESSON9,sk:['pour','fflip','partial','fword','fcheck'],hp:n=>'Джинну осталось фокусов: '+n,end:['Чай разлит!','Джинн угощается вместе со всеми и ничего не переворачивает.']},
{n:INFO.les[9],d:'Задачи с дробями',st:LESSON0,sk:['allof','remain','strip','chain','ptwo'],hp:n=>'Гном держит мешок: '+n,end:['Клад сосчитан!','Гном вернул монеты и помогает дракону вести записи.']}];
/* главы в порядке учебника: номера уроков из L */
const ORD=[['Алгебра',[2,3,4,5]],['Обыкновенные дроби',[6,7,8,9]],['Отношения',[0,1]]];
const SOON=[['Три друга','Отношение трёх величин'],['Весы перемен','Когда отношение меняется']];
const KEY='math6-otnosheniya';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T,train=null,first=true;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON;
const open=c=>{train=null;A.c=c;if(c<0){save();return home()}th=c;S=A.L[c];LESSON=L[c].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;$('dots').style.visibility='';save();show()};
function home(){key=null;th=1;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'cat',happy:true});$('panel').scrollTop=0;
let num=0;$('in').innerHTML=ORD.map(([t,o],c)=>`<h2 ${c?'style="margin-top:20px"':''}>Глава «${t}»</h2>`+o.map(i=>{const l=L[i],p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${++num}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520,.1);open(+e.dataset.l)})}let ti=0;
const idx=()=>train?ti:S.i;
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){T=list()[idx()]();first=true;$('dots').innerHTML=list().map((_,i)=>`<i class="${i<=idx()?'on':''}"></i>`).join('');
$('scene').className=/bar|pick|truth|cut|pack|secret|expr|sel|train|couple|join|calc|machine|scale|level|solve|cake|share|turn|rope|tea|cups|flipd|model|resid|prod|bags/.test(T.t)?'sm':'';scene({who:T.who,happy:T.t=='end',f:.4});$('panel').scrollTop=0;
const hp=T.boss?`<p class="known">${L[A.c].hp(T.boss)}</p>`:'';
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>${hp}`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
function fb(ok,head,txt){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?yes():no();if(ok)$('fb').append(btn('Дальше',next));$('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
const win=txt=>{mark(true);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt)};
const lose=(h,txt)=>{mark(false);if(T.boss&&th>1)scene({sly:true});fb(false,h,txt)};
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
c.remove();$('w').querySelectorAll('button').forEach(b=>b.disabled=true);win(`${T.x1*T.k} ÷ ${T.x1} = ${T.k}. «В ${pl(T.k,'раз','раза','раз')} длиннее» и ${fr(1,T.k)} говорят об одном и том же с двух сторон.`)});$('w').append(c)},
/* посылка: коробки с неизвестным числом бусин и отдельные бусины */
pack(){key=null;let n=1,c=0,done=false,mv='';const v=T.v;
const lab=()=>co(n,v)+(c?` ${c<0?'−':'+'} ${Math.abs(c)}`:'');
const belt=()=>`<div class="belt">${Array.from({length:n},(_,i)=>`<div class="bx ${done?'op':''} ${mv=='n'&&i==n-1?'in':''}"><span>${done?T.r:v}</span></div>`).join('')}${c?`<div class="bus ${c<0?'out':''}" >${Array.from({length:Math.abs(c)},(_,i)=>`<i class="${mv=='c'&&i==Math.abs(c)-1?'in':''}"></i>`).join('')}</div>`:''}</div>`;
const draw=()=>{const pm=(nm,k,val,lo,hi,col)=>`<div class="jar"><b>${nm}</b><div class="pm"><button data-p="${k}" data-d="-1" aria-label="${nm}: меньше" style="background:${col}" ${done||val<=lo?'disabled':''}>−</button><span>${k=='c'&&val>0?'+':''}${String(val).replace('-','−')}</span><button data-p="${k}" data-d="1" aria-label="${nm}: больше" style="background:${col}" ${done||val>=hi?'disabled':''}>+</button></div></div>`;
$('w').innerHTML=belt()+`<div class="lab ${mv?'pop':''}">${lab()}</div><div class="mix">${pm('Коробки','n',n,1,6,'#b56d33')}${pm('Бусины','c',c,-6,6,'#d92b57')}</div>`;mv='';
$('w').querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const d=+e.dataset.d,k=e.dataset.p;if(k=='n'){n+=d;mv=d>0?'n':'l';Zvuk.knock()}else{const far=Math.abs(c+d)>Math.abs(c);c+=d;mv=far?'c':'l';beep(420+45*c,.06);toss(d>0)}$('fb').innerHTML='';draw()});
if(!done)$('w').append(btn('Отправить',check))};
const check=()=>{const N=T.n,C=T.c,k=Math.abs(C);
if(n==N&&c==C){done=true;draw();const s=lab(),r=T.r;return win(N>1?`${Array(N).fill(v).join(' + ')} = ${N} × ${v}, коротко ${s}. Коробки открыли, в каждой по ${r}: ${N} × ${r} = ${N*r}.`:`Подпись: ${s}. Коробку открыли, там было ${r}: ${r} ${C<0?'−':'+'} ${k} = ${r+C}.`)}
if(n==1&&!c)return lose('Посылка ещё не готова',N>1?'Добавь коробки кнопкой «+».':C<0?'Вынимай бусины кнопкой «−».':'Добавляй бусины кнопкой «+».');
if(N>1&&n==1&&c>0)return lose('Это бусины, а не коробки',`${lab()} значит одна коробка и ещё ${busin(c)}. А нужно ${pl(N,'коробка','коробки','коробок')}.`);
if(N>1&&c)return lose('Лишние бусины','Здесь меняем только число коробок. Верни бусины к нулю.');
if(N==1&&n>1)return lose('Коробка должна быть одна',`${co(n,v)} значит ${pl(n,'коробка','коробки','коробок')}. Меняй только бусины.`);
if(N==1&&c==-C)return lose('Наоборот!',C<0?'Бусины добавились, а нужно вынуть.':'Бусины вынули, а нужно добавить.');
lose('Пересчитай',N>1?`Коробок ${n}, а нужно ${N}.`:`${c<0?'Вынуто':'Добавлено'} ${Math.abs(c)}, а нужно ${C<0?'вынуть':'добавить'} ${k}.`)};draw()},

secret(){key=null;const v='x',add=N(2,5),seen=[];$('w').innerHTML=`<h2>Секрет буквы</h2><p>Буква стоит вместо числа, которого мы пока не знаем. Узнали число, и ставим его на место буквы.</p><div class="belt" style="padding-top:34px"><div class="bx"><span>${v}</span></div><div class="bus">${'<i></i>'.repeat(add)}</div></div><div class="lab">${v} + ${add}</div><div class="log2"></div><p>4 × x коротко пишут <b>4x</b>. А x ÷ 3 пишут дробью: ${fr('x',3)}.</p>`;
$('w').append(btn('Открыть коробку',()=>{let r;do r=N(2,20);while(seen.includes(r));seen.push(r);if(seen.length>3)seen.shift();const b=$('w').querySelector('.bx');b.classList.add('op');b.firstChild.textContent=r;beep(300+20*r);
$('w').querySelector('.log2').innerHTML=seen.map(r=>`<div>${v} = ${r}, тогда ${v} + ${add} = ${r} + ${add} = ${r+add}</div>`).join('')},'alt'),btn('Понятно, к посылкам',next))},

/* запись собирают из карточек, рисунок сразу показывает, что она значит */
expr(){key=null;const s=[null,null,null],v=T.v;let done=false,mv=-1;
const mdl=()=>{const [a,o,b]=s,q=x=>`<i class="${isNaN(x)?'':'n'}">${x}</i>`;if(a==null||!o||b==null)return'<p>Собирай запись, и здесь появится рисунок.</p>';
if(o=='+')return`<div class="st">${q(a)}${q(b)}</div><p>вместе</p>`;
if(o=='−')return`<div class="st"><i class="q" style="flex:2">осталось</i><i class="cut">${b}</i></div><p>всего было ${a}, забрали ${b}</p>`;
if(o=='×'){const n=isNaN(a)?+b||0:+a,u=T.per??v,w=isNaN(u)?n:v;return n?isNaN(u)?`<div class="st">${q(u).repeat(n)}</div><p>по ${u}, и так ${pl(n,'раз','раза','раз')}</p>`:`<div class="st">${q(u)}${q(u)}<i class="n">…</i>${q(u)}</div><p>по ${u}, и так ${w} раз</p>`:'<p>Здесь одни буквы.</p>'}
return isNaN(b)?`<div class="st"><i class="q">?</i><i class="n">…</i><i class="n"></i></div><p>${a} разделили на ${b} частей</p>`:`<div class="st"><i class="q">?</i>${`<i></i>`.repeat(b-1)}</div><p>${a} разделили на ${pl(b,'равную часть','равные части','равных частей')}</p>`};
const draw=()=>{const sl=i=>`<button data-s="${i}" class="${i==1?'o':''} ${s[i]==null?'hot':''} ${mv==i?'put':''}" aria-label="${['Первое место','Знак','Второе место'][i]}" ${done?'disabled':''}>${s[i]??(i==1?'':'?')}</button>`;
$('w').innerHTML=`<div class="mdl">${mdl()}</div>`+(done?`<div class="lab pop">${wr(...s)}</div>`:`<div class="slots">${sl(0)}${sl(1)}${sl(2)}</div><div class="tl">${[v,...T.nums].map(x=>`<button data-v="${x}">${x}</button>`).join('')}</div><div class="tl ops">${[['+','плюс'],['−','минус'],['×','умножить'],['÷','разделить']].map(([x,n])=>`<button data-v="${x}" aria-label="${n}">${x}</button>`).join('')}</div>`);mv=-1;
$('w').querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{s[+e.dataset.s]=null;beep(300,.05);$('fb').innerHTML='';draw()});
$('w').querySelectorAll('[data-v]').forEach(e=>e.onclick=()=>{const x=e.dataset.v,i='+−×÷'.includes(x)?1:s[0]==null?0:2;s[i]=x;mv=i;beep(420+60*i,.06);if(s.every(x=>x!=null))Zvuk.knock();$('fb').innerHTML='';draw()});
if(!done)$('w').append(btn('Наклеить',check))};
const check=()=>{const [a,o,b]=s,A=''+T.A,B=''+T.B;if(a==null||!o||b==null)return fb(false,'Подпись не закончена','Нужны два числа и знак между ними. Одно из чисел спрятано под буквой.');
if(o==T.op&&(a==A&&b==B||'+×'.includes(o)&&a==B&&b==A)){done=true;draw();toss(true);return win(T.why)}
if(a==b||isNaN(a)==isNaN(b))return lose('Нужны и буква, и число',`Под буквой ${v} спрятано неизвестное число, без него не обойтись.`);
const hasMe=T.me&&(a==T.me||b==T.me);
if(o==T.op&&hasMe)return lose('Кого-то забыли',`Друзей ${T.me}, но енот делит орехи и себе тоже.`);
if(o==T.op)return lose('Числа поменялись местами',o=='−'?`Получилось: было ${a}, забрали ${b}. Прочитай, сколько было сначала.`:`Получилось, что ${a} делят на ${b} частей. А что делят на самом деле?`);
if(T.trap&&o=='−')return lose('Хитрое слово сработало','Слово похоже на «отнять», но оно сказано про другого. Кто из них больше?');
const say={'+':'Стало больше на несколько штук. Какой знак это делает?','−':'Часть забрали, стало меньше. Какой знак это делает?','×':'Одинаковое количество берут несколько раз. Посмотри на рисунок: он показывает другое.','÷':'Раскладывают поровну и спрашивают про одну часть. Какой знак это делает?'};
lose('Другой знак',say[T.op]);
};draw()},

sel(){key=null;const sel=new Set();$('w').innerHTML=`<div class="opts ${T.one?'one':'eqs'}">${T.o.map((o,i)=>`<button data-o="${i}" aria-pressed="false">${o[0]}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const i=+e.dataset.o;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle('sel');e.setAttribute('aria-pressed',sel.has(i));beep(440,.05);$('fb').innerHTML=''});
const c=btn('Проверить',()=>{if(!sel.size)return fb(false,'Выбери записи','Нажми на те, что подходят.');const bad=[...sel].map(i=>T.o[i]).find(o=>!o[1]);if(bad)return lose('Одна запись не подходит',`${bad[0]}: ${/^(Липун|Торопыга|Сорока|Хап|Краб|Джинн|Гном)/.test(bad[2])?bad[2]:bad[2][0].toLowerCase()+bad[2].slice(1)}`);
if(T.o.some((o,i)=>o[1]&&!sel.has(i)))return lose('Есть ещё одна','Выбранное верно, но подходит и другая запись.');
c.remove();$('w').querySelectorAll('button').forEach(b=>b.disabled=true);win(T.why)});$('w').append(c)},

/* поезд: вагоны прицепляют и отцепляют руками */
train(){key=null;let m=0,mv=false;const {v,a,b,op}=T,plus=op=='+';
const draw=()=>{const main=plus?a+m:a-m,side=plus?b-m:m;$('w').innerHTML=`<div class="rl"><span>Поезд</span><div class="rail"><svg class="loc" viewBox="0 0 42 32">${loco}</svg>${wag(main,v,0,mv&&plus)}</div></div><div class="rl"><span>${plus?'Ждут':'Отцепили'}</span><div class="rail">${wag(side,v,0,mv&&!plus)}</div></div><div class="lab ${mv?'pop':''}">${co(a,v)}${m?` ${op} ${co(m,v)}`:''}</div><div class="jar"><b>${plus?'Прицепить':'Отцепить'}</b><div class="pm"><button data-d="-1" aria-label="Вернуть вагон" style="background:#1d7f9f" ${m?'':'disabled'}>−</button><span>${m}</span><button data-d="1" aria-label="${plus?'Прицепить':'Отцепить'} вагон" style="background:#1d7f9f" ${m>=(plus?b:a-1)?'disabled':''}>+</button></div></div>`;mv=false;
$('w').querySelectorAll('[data-d]').forEach(e=>e.onclick=()=>{const d=+e.dataset.d;m+=d;mv=d>0;Zvuk.knock();if(d>0)roll(plus);$('fb').innerHTML='';draw()});
$('w').append(btn('Записать в журнал',()=>{if(m!=b)return lose(m?'Пересчитай вагоны':'Поезд ещё прежний',m?`${plus?'Прицеплено':'Отцеплено'} ${m}, а нужно ${b}.`:`Нажимай «+», чтобы ${plus?'прицеплять':'отцеплять'} вагоны.`);$('fb').innerHTML='';
$('w').querySelector('.jar').remove();$('w').querySelector('.lab').remove();$('w').querySelector('.go').remove();const q=document.createElement('div');$('w').append(q);
quiz(q,a,op,b,v,r=>{q.innerHTML=`<div class="lab pop">${co(a,v)} ${op} ${co(b,v)} = ${co(r,v)}</div>`;win(b==1?`Буква без числа это один вагон, 1${v}. Поэтому ${co(a,v)} + ${v} = ${co(r,v)}.`:`${a} ${op} ${b} = ${r}. Вагоны одинаковые, поэтому считаем их, а буква остаётся: ${co(r,v)}.`)})}))};draw()},

couple(){key=null;const v='y',a=3,b=2,V=[4,10,2,6];let i=-1;$('w').innerHTML=`<h2>Секрет сцепки</h2><p>Складываем только одинаковое: вагоны с вагонами, ящики с ящиками. Поэтому 3y&nbsp;+&nbsp;2 нельзя превратить в 5y.</p><div class="rail" style="margin-bottom:8px"><svg class="loc" viewBox="0 0 42 32">${loco}</svg>${wag(a,v)}<span style="flex:0 0 16px"></span>${wag(b,'')}</div><div class="lab">${a}${v} + ${b}</div><div class="log2"></div>`;
$('w').append(btn('Проверить на числе',()=>{i=(i+1)%V.length;const n=V[i];beep(320+30*n);$('w').querySelectorAll('.rail .wg').forEach(e=>{e.textContent=n;e.classList.remove('in');void e.offsetWidth;e.classList.add('in')});
$('w').querySelector('.log2').innerHTML=`<div>В вагоне ${pl(n,'ящик','ящика','ящиков')}, ${v} = ${n}</div><div>${a}${v} + ${b} = ${a} × ${n} + ${b} = ${a*n+b}</div><div>${a+b}${v} = ${a+b} × ${n} = ${(a+b)*n}. Не равно!</div>`},'alt'),btn('Понятно, к поездам',next))},

/* запись из нескольких частей: выбирают две одинаковые и считают, сколько вышло */
join(){key=null;let s=T.s.map(x=>[...x]),at=-1,bump=-1,log=[line(s)],ask=null;const v=T.v;
const draw=()=>{const fin=ask=='fin';$('w').innerHTML=`${log.length>1?`<div class="log">${log[log.length-2]} =</div>`:''}<div class="lab ${bump>=0?'pop':''}">${line(s)}</div>`+s.map(([n,k],i)=>`<button class="tr ${at==i||ask?.includes?.(i)&&!fin?'sel':''} ${bump==i?'bump':''}" data-t="${i}" ${ask?'disabled':''} aria-label="${n<0?'минус':'плюс'} ${co(Math.abs(n),k)}"><em>${n<0?'−':i?'+':''}</em><span class="rail">${wag(Math.abs(n),k,n<0)}</span><b>${co(Math.abs(n),k)}</b></button>`).join('');bump=-1;
$('w').querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{const i=+e.dataset.t;$('fb').innerHTML='';if(at<0||at==i){at=at==i?-1:i;beep(460,.05);return draw()}
if(s[at][1]!=s[i][1]){const x=[s[at],s[i]].map(([n,k])=>co(Math.abs(n),k));at=-1;draw();$('w').querySelectorAll('[data-t]')[i].classList.add('shk');return lose('Это разные вещи',`${x[0]} и ${x[1]} сцепить нельзя: в вагоне неизвестно сколько ящиков, а рядом стоят отдельные.`)}
ask=[at,i];at=-1;Zvuk.knock();draw()});
if(fin)return;
if(ask){let [i,j]=ask;if(s[i][0]<0)[i,j]=[j,i];const q=document.createElement('div');$('w').append(q);const m=s[j][0]<0;
quiz(q,s[i][0],m?'−':'+',Math.abs(s[j][0]),s[i][1],r=>{const lo=Math.min(i,j),hi=Math.max(i,j);s[lo]=[r,s[i][1]];s.splice(hi,1);if(s[0][0]<0){const p=s.findIndex(x=>x[0]>0);s.unshift(s.splice(p,1)[0])}bump=s.findIndex(x=>x[0]==r);ask=null;log.push(line(s));$('fb').innerHTML='';roll(!m);beep(660,.12);draw()});q.scrollIntoView({block:'nearest'});return}
$('w').append(btn('Короче нельзя',()=>{const k=s.map(x=>x[1]),two=k.find((x,i)=>k.indexOf(x)!=i);if(two!=null)return lose('Можно ещё короче',two?`Здесь несколько частей с буквой ${v}. Их можно соединить.`:'Здесь несколько чисел без буквы. Их можно соединить.');
s.sort((a,b)=>(b[1]!='')-(a[1]!=''));log[log.length-1]=line(s);ask='fin';if(T.val){log.pop();const f=line(s);$('w').innerHTML=`<p class="chn">${[...log,f].join(' = ')}</p><div id="eng"></div>`;Zvuk.yes();return engine($('eng'),s.flatMap(([n,k],i)=>[...(i?['+']:[]),k?{c:n}:n]),0)}draw();win(log.join(' = ')+(s.length>1?'. Вагоны и ящики остались отдельно.':'.'))}))};draw()},
calc(){key=null;if(!T.pick)return engine($('w'),T.top,T.den);
$('w').innerHTML=`<div class="ask">Какая запись подходит?</div><div class="opts one eqs">${T.pick.map((o,i)=>`<button data-c="${i}" style="text-align:center;font-weight:800">${o[0]}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const o=T.pick[+e.dataset.c];if(!o[1])return lose('Эта запись о другом',o[2]);$('fb').innerHTML='';Zvuk.yes();$('w').innerHTML=`<p class="chn">Запись верная. Найди её значение ${V(T.v,T.val)}.</p><div id="eng"></div>`;engine($('eng'),T.top,T.den)})},

machine(){key=null;const c=N(2,4),n=N(3,7),seen=[];$('w').innerHTML=`<h2>Секрет машины</h2><p>Букву меняем на число и считаем по порядку: сначала умножение и деление, потом сложение и вычитание.</p><div class="mch">${gears(0)}<div class="exp"><span>${c}x + ${n}</span></div></div><div class="log2"></div><p>Черта дроби делит весь верх, поэтому в ${fr('x + 4',2)} сначала считаем x&nbsp;+&nbsp;4.</p>`;let k=0;
$('w').append(btn('Бросить шар',()=>{let r;do r=N(2,12);while(seen.includes(r));seen.push(r);if(seen.length>3)seen.shift();ball(r);Zvuk.pour(r);turnG(++k);const e=$('w').querySelector('.exp');e.innerHTML=`<span>${c} × <b class="fall" style="display:inline-block;color:#ffc438">${r}</b> + ${n}</span>`;
$('w').querySelector('.log2').innerHTML=seen.map(r=>`<div>x = ${r}: ${c} × ${r} + ${n} = ${c*r} + ${n} = ${c*r+n}</div>`).join('')},'alt'),btn('Понятно, запускаем',next))},
/* весы руками: гири по 1 kg снимают с двух чаш, потом делят на кучки */
scale(){key=null;const {c,n,val,v}=T,tot=c*val+n;let a=0,b=0,p=1,ph=n?1:2;$('w').innerHTML='<div id="vs"></div><div id="ct"></div>';
const jar=(nm,k,x,hi,col)=>`<div class="jar"><b>${nm}</b><div class="pm"><button data-p="${k}" data-d="-1" aria-label="${nm}: меньше" style="background:${col}" ${x<=(k=='p'?1:0)?'disabled':''}>−</button><span>${x}</span><button data-p="${k}" data-d="1" aria-label="${nm}: больше" style="background:${col}" ${x>=hi?'disabled':''}>+</button></div></div>`;
const put=()=>vesy($('vs'),{bags:c,v,units:n-a},{units:tot-b,p},Math.max(-1,Math.min(1,(b-a)/2)));
const draw=()=>{put();$('ct').innerHTML=(ph==1?`<div class="mix">${jar('Снять слева','l',a,n,'#59616e')}${jar('Снять справа','r',b,tot-1,'#59616e')}</div>`:jar('Кучек справа','p',p,6,'#b8740a'));
$('ct').querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const d=+e.dataset.d,k=e.dataset.p;if(k=='l')a+=d;else if(k=='r')b+=d;else p+=d;if(d>0&&k!='p')weight();k=='p'?beep(380+60*p):Zvuk.knock();$('fb').innerHTML='';draw()});
$('ct').append(btn(ph==1&&c>1?'Теперь делить':'Готово',check))};
const check=()=>{if(ph==1){if(!a&&!b)return lose('Гири ещё на месте','Снимай гири кнопками «+».');
if(a!=b)return lose('Весы перекосило',`Слева снято ${a}, справа ${b}. Снимать нужно поровну, тогда весы снова встанут ровно.`);
if(a<n)return lose('Рядом с мешком ещё гири',`Весы ровные, это хорошо. Но слева осталось ${pl(n-a,'гиря','гири','гирь')}.`);
if(c>1){ph=2;$('fb').innerHTML='';Zvuk.yes();return draw()}}
else if(p!=c)return lose(p==1?'Кучка пока одна':'Кучек не столько',`Мешков ${c}, и на каждый нужна своя кучка.`);
key=null;const m=tot-n;vesy($('vs'),{bags:1,v,units:0},{units:val,p:1},0);$('ct').innerHTML=`<div class="lab pop">${v} = ${val}</div>`;win((n?`${co(c,v)} + ${n} = ${tot}. Сняли по ${n}, осталось ${co(c,v)} = ${m}. `:`${co(c,v)} = ${m}. `)+(c>1?`Разделили на ${c}: ${m} ÷ ${c} = ${val}. `:'')+`Мешок весит ${kg(val)}.`)};draw()},

level(){key=null;let i=0;const z=N(4,9),S=[['2x + 6 = '+(2*z+6),'Весы ровные, значит, слева и справа поровну.',{bags:2,v:'x',w:6},{w:2*z+6}],['2x = '+2*z,'С обеих чаш сняли по 6. Весы остались ровными.',{bags:2,v:'x'},{w:2*z}],['x = '+z,'Обе чаши разделили на 2. Теперь видно вес одного мешка.',{bags:1,v:'x'},{w:z}]];
$('w').innerHTML='<h2>Секрет весов</h2><p>Уравнение похоже на ровные весы. Что делаешь с одной чашей, то же делай и с другой.</p><div id="vs"></div><div class="lab"></div><p id="ru" style="text-align:center;min-height:52px"></p>';
const d=()=>{vesy($('vs'),S[i][2],S[i][3],0);$('w').querySelector('.lab').textContent=S[i][0];$('ru').textContent=S[i][1]};d();
$('w').append(btn('Следующий шаг',()=>{i=(i+1)%3;beep(330+90*i);if(i)weight();d()},'alt'),btn('Понятно, к весам',next))},

solve(){key=null;const {v,val}=T;let cs=[...T.cs],n=T.n,r=sum(cs)*val+n;const t0=r,log=[];
const eq=()=>{const a=cs.map(c=>co(c,v)).join(' + ');return`${n?T.first?`${n} + ${a}`:`${a} + ${n}`:a} = ${r}`};
const show=(l,q)=>{vesy($('vs'),l||{bags:cs,v,w:n},{w:q?'?':r},0);$('eq').innerHTML=eq()};
const stage=()=>{const c=sum(cs);show();$('q').innerHTML='';
if(cs.length>1){$('q').innerHTML='<p class="chn">Сначала собери мешки вместе</p><div></div>';return numask($('q').lastChild,cs.map(c=>co(c,v)).join(' + ')+' =',v,c,x=>x==c-1&&cs.includes(1)?[`${v} это 1${v}`,'Буква без числа это один мешок, его тоже считаем.']:['Пока не то','Посчитай, сколько всего мешков на чаше.'],()=>{log.push(eq());cs=[c];stage()})}
if(!n&&c==1){log.push(eq());$('q').innerHTML='';$('eq').classList.add('pop');const C=sum(T.cs);return win(`${log.join(', ')}.<br>Проверка: ${C>1?`${C} × ${val}`:val}${T.n?` + ${T.n}`:''} = ${t0}.`)}
const A=mixUp(n?[['−',n],['+',n],['÷',c>1?c:n]]:[['÷',c],['−',c],['+',c]]);
$('q').innerHTML=`<p class="chn">Что сделать с обеими чашами?</p><div class="acts">${A.map(([o,x],i)=>`<button data-a="${i}">${o} ${x}</button>`).join('')}</div>`;
$('q').querySelectorAll('[data-a]').forEach(e=>e.onclick=()=>{const [o,x]=A[+e.dataset.a];$('fb').innerHTML='';
if(n&&o=='+')return lose('Стало ещё тяжелее',`Гиря ${n} уже лежит рядом с мешком. Её нужно снять, а не добавить вторую.`);
if(n&&o=='÷')return lose(c>1?'Делить пока рано':'Мешок и так один',c>1?`Рядом с мешками лежит гиря ${n}. Сначала сними её с обеих чаш.`:`Мешку мешает гиря ${n}. Сними её с обеих чаш.`);
if(!n&&o!='÷')return lose('Это мешки, а не гиря',`${c}${v} это ${pl(c,'одинаковый мешок','одинаковых мешка','одинаковых мешков')}. Чтобы узнать вес одного, раздели поровну.`);
log.push(eq());Zvuk.knock();weight();const old=r,nr=o=='−'?r-n:r/c;if(o=='−')n=0;else cs=[1];show(null,true);$('eq').innerHTML=`${cs.map(c=>co(c,v))} = ${old} ${o} ${x}`;
numask($('q'),`${old} ${o} ${x} =`,'',nr,g=>o=='−'&&g==old+x||o=='÷'&&(g==old-x||g==old*x)?['Другой знак','Посмотри на знак ещё раз.']:['Пока не то',o=='−'?`Отними от ${old} число ${x}.`:`Раздели ${old} на ${pl(x,'равную часть','равные части','равных частей')}.`],()=>{r=nr;stage()})})};
const start=()=>{$('w').innerHTML='<div id="vs"></div><div class="lab" id="eq"></div><div id="q"></div>';stage()};
T.pick?choose('Какое уравнение подходит?',start):start()},

/* пирог: режут каждый кусок и раздают гостям */
cake(){key=null;const {n,d,g}=T;let k=1,deal=false,mv=false;
const draw=()=>{const each=n*k/g;$('w').innerHTML=`<div class="pies">${pie(n,d,k,deal?g:0,mv)}<div class="gst">${Array.from({length:g},(_,i)=>`<i class="${deal?'dl':''}" style="animation-delay:${i*.12}s">${deal?share(each,d*k,GC[i%6]):''}</i>`).join('')}</div></div>`+(deal?`<div class="ask">Какую часть <b>целого</b> пирога получил каждый?</div><div id="q"></div>`:`<div class="jar"><b>Каждый кусок разрезать на</b><div class="pm"><button data-d="-1" aria-label="Меньше частей" style="background:#b8740a" ${k<2?'disabled':''}>−</button><span>${k}</span><button data-d="1" aria-label="Больше частей" style="background:#b8740a" ${k>5?'disabled':''}>+</button></div></div>`);mv=false;
$('w').querySelectorAll('[data-d]').forEach(e=>e.onclick=()=>{k+=+e.dataset.d;mv=true;Zvuk.knock();$('fb').innerHTML='';draw()});
if(!deal)return $('w').append(btn('Раздать',()=>{const q=n*k;if(q%g)return lose('Поровну не выходит',`${pl(q,'кусок','куска','кусков')} на ${guests(g)} не делится. ${k<6?'Попробуй разрезать иначе.':'Попробуй меньше частей.'}`);deal=true;slab();Zvuk.pour(3);$('fb').innerHTML='';draw()}));
const D=d*k;fracask($('q'),n,d*g,(a,b)=>b==n*k?['Считаем весь пирог',`${n*k} это только те кусочки, что раздали. А в целом пироге их ${D}: посчитай и пустые места.`]:a*g==b?['Это часть остатка',`Каждый получил ${fr(1,g)} от того, что осталось. А спрашивают про целый пирог.`]:a==D||a*n*k==b*D*g?['Перевёрнуто','Внизу пишут, на сколько частей поделён весь пирог.']:['Посчитай по рисунку',`Внизу число всех частей пирога, вверху число кусочков у одного гостя.`],false,()=>{$('q').innerHTML='';win(`${fr(n,d)} ÷ ${g}: у каждого ${pl(each,'кусочек','кусочка','кусочков')} из ${D}, это ${fr(each,D)}${gcd(each,D)>1?` = ${fr(n/gcd(n,d*g),d*g/gcd(n,d*g))}`:''} пирога.`)})};draw()},

share(){key=null;let g=2;$('w').innerHTML=`<h2>Секрет дележа</h2><p>Разделить на 2 значит взять ${fr(1,2)} часть. Поэтому деление на число меняют умножением: дробь оставляем, знак ÷ меняем на ×, число переворачиваем.</p><div class="pies" id="pp"></div><div class="lab" id="ru"></div>`;
const d=()=>{$('pp').innerHTML=pie(3,4,g,g,true)+`<div class="gst">${Array.from({length:g},(_,i)=>`<i class="dl" style="animation-delay:${i*.1}s">${share(3,4*g,GC[i%6])}</i>`).join('')}</div>`;$('ru').innerHTML=`${fr(3,4)} ÷ ${g} = ${fr(3,4)} × ${fr(1,g)} = ${fr(3,4*g)}`};d();
$('w').append(btn('Ещё один гость',()=>{g=g%5+1;if(g<2)g=2;beep(330+60*g);slab();d()},'alt'),btn('Понятно, к пирогам',next))},

/* деление превращают в умножение: каждая часть записи переворачивается нажатием */
turn(){key=null;const {n,d,g}=T;const start=()=>{const s=[0,0,0];let mv=-1;const f=()=>s[0]?[d,n]:[n,d];
const draw=()=>{$('w').innerHTML=`<div class="turn3"><button data-f="0" class="${s[0]?'flp':''}" aria-label="Перевернуть дробь">${fr(...f())}</button><button data-f="1" class="${s[1]?'flp':''}" aria-label="Сменить знак">${s[1]?'×':'÷'}</button><button data-f="2" class="${s[2]?'flp':''}" aria-label="Перевернуть число">${s[2]?fr(1,g):g}</button></div>`;
$('w').querySelectorAll('[data-f]').forEach(e=>e.onclick=()=>{const i=+e.dataset.f;s[i]^=1;beep(400+90*i,.06);$('fb').innerHTML='';draw()});
$('w').append(btn('Проверить запись',()=>{if(s[0])return lose('Первую дробь не трогаем','Это то, что делят. Она остаётся как есть.');
if(!s[1]&&!s[2])return lose('Деление пока на месте','Нажми на знак и на число, чтобы они поменялись.');
if(!s[2])return lose('Так станет больше',`Умножить на ${g} значит взять ${pl(g,'раз','раза','раз')}. А нужна одна часть из ${g}.`);
if(!s[1])return lose('Знак тоже меняется',`${fr(1,g)} часть находят умножением.`);
$('fb').innerHTML='';Zvuk.knock();slab();$('w').innerHTML=`<div id="q"></div>`;const q=gcd(n,d*g),h=`${fr(n,d)} × ${fr(1,g)} =`;
fracask($('q'),n,d*g,(a,b)=>a==n*g&&b==d?['Умножь на перевёрнутую',`Умножаем на ${fr(1,g)}: сверху ${n} × 1, снизу ${d} × ${g}.`]:b==d+g?['Низ умножают',`${d} и ${g} нужно умножить, а не сложить.`]:a==d*g/q&&b==n/q||a==d*g&&b==n?['Перевёрнуто','Числа верные, но поменялись местами.']:['Пока не то',`Сверху ${n} × 1, снизу ${d} × ${g}.`],T.sk=='cutf',()=>{$('q').innerHTML='';const p=T.u?`&nbsp;${T.u}`:'';win(`${fr(n,d)} ÷ ${g} = ${fr(n,d)} × ${fr(1,g)} = ${fr(n,d*g)}${q>1?` = ${fr(n/q,d*g/q)}`:''}${p}.`)},h)}))};draw()};
T.pick?choose('Какая запись подходит?',start):start()},
/* канат: каждый метр делят на части, потом отмеряют одинаковые куски */
rope(){key=null;const {n,a,b}=T,all=n*b/a;let k=1,c=0;$('w').innerHTML=`<h2>${T.h||R(['Отмерь куски','Боцману нужны куски','Канат на палубе'])}</h2><p>Канат длиной ${met(n)}. Нужны куски по <nobr>${fr(a,b)}&nbsp;m</nobr>. Раздели каждый метр, потом режь.</p>${T.boss?`<p class="known">${L[A.c].hp(T.boss)}</p>`:''}<div id="rp"></div><div id="ct"></div>`;
const draw=()=>{$('rp').innerHTML=rope(n,k,c,a*k/b);if(c==all){$('ct').innerHTML='<div class="ask">Сколько кусков получилось?</div><div></div>';return numask($('ct').lastChild,`${n} ÷ ${fr(a,b)} =`,'',all,g=>g==n*b?['Это деления, а не куски',`Делений ${n*b}, но в каждом куске их ${a}.`]:['Пересчитай куски','Они пронумерованы на рисунке.'],()=>{$('ct').innerHTML=`<div class="lab pop">${n} ÷ ${fr(a,b)} = ${all}</div>`;win(nb`В одном метре ${b} таких делений, всего ${n} × ${b} = ${n*b}. ${a>1?`В куске их ${a}: ${n*b} ÷ ${a} = ${all}.`:`В куске одно деление, значит, кусков ${all}.`}`)})}
$('ct').innerHTML=c?'':`<div class="jar"><b>Каждый метр разделить на</b><div class="pm"><button data-d="-1" aria-label="Меньше делений" style="background:#1d7f9f" ${k<2?'disabled':''}>−</button><span>${k}</span><button data-d="1" aria-label="Больше делений" style="background:#1d7f9f" ${k>8?'disabled':''}>+</button></div></div>`;
$('ct').querySelectorAll('[data-d]').forEach(e=>e.onclick=()=>{k+=+e.dataset.d;beep(330+40*k,.06);$('fb').innerHTML='';draw()});
const cut=m=>()=>{if(a*k%b)return lose('Кусок не попадает на деление',`<nobr>${fr(a,b)}&nbsp;m</nobr> это ${a} из ${pl(b,'равной части','равных частей','равных частей')} метра. На сколько частей нужно делить метр?`);c=Math.min(all,c+m);snip();Zvuk.knock();$('fb').innerHTML='';draw()};
$('ct').append(btn('Отрезать кусок',cut(1)));if(c>1)$('ct').append(btn('Нарезать до конца',cut(99),'alt'))};draw()},

ropes(){key=null;const S=[[2,1,2],[2,1,3],[2,1,4],[2,2,3],[2,2,5]];let i=0;$('w').innerHTML='<h2>Секрет каната</h2><p>Разделить на дробь значит узнать, сколько раз она помещается. Первое число оставляем, ÷ меняем на ×, дробь переворачиваем.</p><div id="rp"></div><div class="lab" id="ru"></div><p id="rt" style="text-align:center;min-height:50px"></p>';
const d=()=>{const [n,a,b]=S[i],r=n*b/a;$('rp').innerHTML=rope(n,b,r,a);$('ru').innerHTML=`${n} ÷ ${fr(a,b)} = ${n} × ${fr(b,a)} = ${r}`;$('rt').innerHTML=a>1?`Кусок стал длиннее, и кусков вышло меньше.`.replace('Кусок стал длиннее, и кусков вышло меньше',`В куске по ${pl(a,'делению','деления','делений')}, поэтому ещё делим на ${a}`):`Чем короче кусок, тем больше кусков.`};d();
$('w').append(btn('Другой кусок',()=>{i=(i+1)%S.length;beep(330+60*i);snip();d()},'alt'),btn('Понятно, за работу',next))},

/* чай: общие деления для чайника и пиалы, потом разливают */
tea(){key=null;const {a,b,c,d}=T,L0=b*d/gcd(b,d),res=[a*d,b*c],q=gcd(...res),rn=res[0]/q,rd=res[1]/q,full=rn/rd|0,opts=[...new Set([b,d,L0,b+d,L0+1])].slice(0,4).sort((x,y)=>x-y);let m=0,k=0,prev=0;
$('w').innerHTML=`<h2>${T.h||(T.small?'Пиала больше чайника':R(['Разлей чай','Гости ждут чай','Сколько пиал?']))}</h2><p id="tq">В чайнике <nobr>${fr(a,b)}&nbsp;ℓ</nobr> чая, в пиалу входит <nobr>${fr(c,d)}&nbsp;ℓ</nobr>. На сколько равных частей разделить литр, чтобы отмерить и чай, и пиалу?</p><div id="rp"></div><div id="ct"></div>`;
const cnt=Math.ceil(rn/rd);
const draw=()=>{const left=Math.max(0,1-k*rd/rn);$('rp').innerHTML=teapot(a/b*left,m,prev,Array.from({length:k},(_,i)=>i<full?1:rn/rd-full),c/d);prev=a/b*left;
if(k==cnt){$('ct').innerHTML=`<div class="ask">${rd==1?'Сколько пиал получилось?':full?'Сколько пиал вышло? Неполную тоже считай, запиши всё одной дробью.':'Какая часть пиалы наполнилась?'}</div><div></div>`;const done=()=>{$('ct').innerHTML=`<div class="lab pop">${fr(a,b)} ÷ ${fr(c,d)} = ${mxd(rn,rd)}</div>`;win(rd==1?nb`Чая ${pl(a*L0/b,'деление','деления','делений')}, в пиале ${c*L0/d}. ${a*L0/b} ÷ ${c*L0/d} = ${rn}.`:`Чая ${pl(a*L0/b,'деление','деления','делений')}, а в полной пиале ${c*L0/d}. Поэтому ${fr(a*L0/b,c*L0/d)}${mxd(rn,rd)!=fr(a*L0/b,c*L0/d)?` = ${mxd(rn,rd)}`:''} пиалы.`)};
const rest=a*L0/b-full*c*L0/d;
return rd==1?numask($('ct').lastChild,`${fr(a,b)} ÷ ${fr(c,d)} =`,'',rn,()=>['Пересчитай пиалы','Каждая пиала полная, сосчитай их на рисунке.'],done):fracask($('ct').lastChild,rn,rd,(x,y)=>full&&x*L0==y*(full*L0+rest)?['Это литры, а не пиалы',`Осталось ${mxd(rest,L0)}&nbsp;ℓ. А какая это часть пиалы?`]:x*rn==y*rd?['Перевёрнуто','Сверху пишем, сколько чая, снизу сколько входит в пиалу.']:['Посчитай деления',`Чая ${a*L0/b}, а в полную пиалу входит ${c*L0/d}.`],false,done)}
$('ct').innerHTML=k?'':`<div class="ask">Разделить литр на</div><div class="pick4">${opts.map(x=>`<button data-m="${x}" class="${x==m?'sel':''}">${x}</button>`).join('')}</div>`;
$('ct').querySelectorAll('[data-m]').forEach(e=>e.onclick=()=>{m=+e.dataset.m;beep(330+25*m,.06);$('fb').innerHTML='';draw()});
const go=x=>()=>{if(!m)return fb(false,'Нужны деления','Выбери, на сколько частей разделить литр.');if(a*m%b)return lose('Уровень чая между делениями',`<nobr>${fr(a,b)}&nbsp;ℓ</nobr> не попадает на линию. Число должно делиться на ${b}.`);if(c*m%d)return lose('Пиалу так не отмерить',`<nobr>${fr(c,d)}&nbsp;ℓ</nobr> не попадает на линию. Число должно делиться на ${d}.`);k=Math.min(cnt,k+x);$('tq').innerHTML=`Было ${fr(a,b)}&nbsp;ℓ чая, в полную пиалу входит ${fr(c,d)}&nbsp;ℓ.`;puff();Zvuk.pour(k);$('fb').innerHTML='';draw()};
$('ct').append(btn('Налить пиалу',go(1)));if(k>1)$('ct').append(btn('Разлить всё',go(99),'alt'))};draw()},

cups(){key=null;const S=[[3,4,1,4],[3,4,1,8],[3,4,3,8],[3,4,1,2]],T4=['В чайнике три четверти, и пиала берёт по четверти.','Пиала стала меньше, пиал понадобилось больше.','Теперь пиала берёт сразу три деления.','Последняя пиала полна наполовину.'];let i=0;$('w').innerHTML='<h2>Секрет чайника</h2><p>Дробь на дробь делят так же: первую оставляем, ÷ меняем на ×, вторую переворачиваем.</p><div id="rp"></div><div class="lab" id="ru"></div><p id="rt" style="text-align:center;min-height:50px"></p>';
const d=()=>{const [a,b,c,e]=S[i],x=a*e/(b*c),f=x|0;$('rp').innerHTML=teapot(a/b,b*e/gcd(b,e),a/b,[...Array(f).fill(1),...(x>f?[x-f]:[])],c/e);$('ru').innerHTML=`${fr(a,b)} ÷ ${fr(c,e)} = ${fr(a,b)} × ${fr(e,c)} = ${mxd(a*e,b*c)}`;$('rt').textContent=T4[i]};d();
$('w').append(btn('Другая пиала',()=>{i=(i+1)%4;beep(330+70*i);puff();d()},'alt'),btn('Понятно, к гостям',next))},

/* деление на дробь превращают в умножение на перевёрнутую */
flipd(){key=null;T.pick?choose('Какая запись подходит?',()=>flipd(T.A,T.B)):flipd(T.A,T.B)},

/* полоска: сначала рисуют задачу, потом считают одну часть и ответ */
model(){key=null;const P=parts(T),{d,a,n2,d2,u,V,kn,ask,nm}=T,r=d-a,K={a:0,b:1,c:2};let st=1,k=1,p=0,m=1,q=0;$('w').innerHTML='<div id="pl"></div><div id="ct"></div>';
const seg=(n,f,big)=>`<div class="pol">${Array.from({length:n},(_,i)=>`<button data-i="${i}" aria-label="Часть ${i+1}" class="${f(i)} ${big&&(i+1)%big==0&&i<n-1?'grp':''}"></button>`).join('')}</div>`;
const leg=()=>`<div class="lgd">${['a','b','c'].filter(x=>P[x]).map(x=>`<span class="${x==kn&&st>2?'kn':''}" style="--k:${{a:'#d92b57',b:'#1d7f9f',c:st>2?'#ffc438':'#f4efe4'}[x]}">${nm[K[x]]}${st>2?`: ${ch(P[x])}${x==kn?` = ${V}`:''}`:''}</span>`).join('')}</div>`;
const jar=(n,k,x,lo,hi)=>`<div class="jar"><b>${n}</b><div class="pm"><button data-p="${k}" data-d="-1" aria-label="${n}: меньше" style="background:#1d7f9f" ${x<=lo?'disabled':''}>−</button><span>${x}</span><button data-p="${k}" data-d="1" aria-label="${n}: больше" style="background:#1d7f9f" ${x>=hi?'disabled':''}>+</button></div></div>`;
const pic=()=>{$('pl').innerHTML=st==1?seg(k,i=>i<p?'a':''):seg(d*m,i=>i<a*m?'a':i<a*m+q?'b':st>2?'c':'',m>1?m:0);if(st>1)$('pl').innerHTML+=leg();
if(st<3)$('pl').querySelectorAll('[data-i]').forEach(e=>e.onclick=()=>{const i=+e.dataset.i+1;if(st==1)p=i;else if(i>a*m)q=i-a*m;else return;beep(400+20*i,.06);$('fb').innerHTML='';draw()})};
const draw=()=>{pic();$('ct').innerHTML=st==1?`<div class="ask">Раздели полоску и закрась ${fr(a,d)}</div><div class="mix">${jar('Частей','k',k,1,10)}${jar('Закрасить','p',p,0,k)}</div>`:`<div class="ask">Теперь закрась ${fr(n2,d2)} остатка</div><div class="mix">${jar('Резать части на','m',m,1,4)}${jar('Закрасить','q',q,0,r*m)}</div>`;
$('ct').querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const x=+e.dataset.d,w=e.dataset.p;if(w=='k'){k+=x;p=Math.min(p,k)}else if(w=='p')p+=x;else if(w=='m'){m+=x;q=0}else q+=x;beep(380+30*(w=='k'?k:w=='p'?p:q),.06);$('fb').innerHTML='';draw()});
$('ct').append(btn('Проверить полоску',st==1?one:two))};
const one=()=>{if(k!=d&&p&&p*d==a*k)return fb(false,'Верно, но частей больше, чем нужно',`Хватит ${d}: столько показывает нижнее число.`);
if(k!=d)return lose('Частей не столько',`В дроби ${fr(a,d)} нижнее число ${d}. На столько частей и делим полоску.`);
if(p!=a)return lose('Закрашено не то',`Верхнее число ${a} показывает, сколько частей взяли.`);$('fb').innerHTML='';coin();Zvuk.knock();if(n2){st=2;return draw()}m=P.m;fin()};
const two=()=>{const R0=r*m;if(q&&q*d2==n2*d*m)return lose('Это от всего, а не от остатка',`Вторая дробь относится к незакрашенной части. В ней ${ch(R0)}.`);
if(R0%d2)return lose('Остаток не делится',`В остатке ${ch(R0)}, а делить нужно на ${d2}. Разрежь каждую часть мельче.`);
if(m!=P.m)return fb(false,'Можно резать крупнее',`Хватит ${P.m==1?'частей, которые уже есть':`разрезать каждую на ${P.m}`}.`);
if(q!=P.b)return lose('Закрашено не столько',`В остатке ${ch(R0)}. Раздели их на ${d2} и возьми ${n2}.`);$('fb').innerHTML='';coin();Zvuk.knock();fin()};
const fin=()=>{q=P.b;st=3;pic();$('ct').innerHTML=`<p class="chn">${ch(P[kn])} это ${V}</p><div></div>`;
numask($('ct').lastChild,'Одна часть =','',u,g=>g==V*P[kn]?['Нужно разделить','Одна часть меньше, чем все вместе.']:['Пока не то',`Раздели ${V} на ${pl(P[kn],'часть','части','частей')}.`],()=>{coin();const X=ask=='all'?P.all:P[ask];$('ct').innerHTML=`<p class="chn">В одной части ${u}. ${ask=='all'?'Сколько было всего?':`Сколько в группе «${nm[K[ask]]}»?`}</p><div></div>`;
numask($('ct').lastChild,`${ch(X)} =`,'',X*u,g=>ask=='all'&&g==(P.all-P[kn])*u?['Это не все части','Здесь только остальные. Сосчитай всю полоску.']:g==V?['Это мы уже знали',`Посмотри на полоску: нужно ${ch(X)}.`]:['Пока не то',`Возьми ${ch(X)} по ${u}.`],()=>{$('ct').innerHTML=`<div class="lab pop">${X} × ${u} = ${X*u}</div>`;win(nb`${ch(P[kn])} = ${V}, в одной ${V} ÷ ${P[kn]} = ${u}. ${ch(X)[0].toUpperCase()+ch(X).slice(1)} = ${X} × ${u} = ${X*u}.`)})})};draw()},

resid(){key=null;let w=0;$('w').innerHTML=`<h2>Секрет остатка</h2><p>Всегда смотри, <b>от чего</b> берут часть. Первый взял ${fr(2,5)} клада. Второй берёт ${fr(2,3)}.</p><div class="pol">${'<button class="a"></button>'.repeat(2)}${'<button></button>'.repeat(3)}</div><div class="lab" id="ru"></div><p id="rt" style="min-height:76px"></p>`;
const bs=[...$('w').querySelectorAll('.pol button')];bs.forEach(b=>b.tabIndex=-1);const d=()=>{bs.forEach((b,i)=>b.className=i<2?'a':i<4&&!w?'b new':'');$('ru').innerHTML=w?`${fr(2,3)} всего клада`:`${fr(2,3)} остатка`;$('rt').innerHTML=w?`От всего клада вышло бы больше трёх частей из пяти. Столько уже не осталось! Поэтому в задаче и сказано: <b>остатка</b>.`:`В остатке 3 части. Две трети от них это 2 части, то есть ${fr(2,5)} всего клада.`};d();
$('w').append(btn('Сравнить',()=>{w^=1;beep(400+120*w);coin();d()},'alt'),btn('Понятно, к сундуку',next))},

/* часть от остатка: сначала остаток, потом умножение дробей */
prod(){key=null;const [r,d]=T.B,[n2,d2]=T.A,a=T.a;$('w').innerHTML='<div class="ask">Какая часть осталась после синего цвета?</div><div></div>';
fracask($('w').lastChild,r,d,(x,y)=>x*d==y*a?['Это уже покрашено','Нужно то, что осталось до целого.']:['Пока не то',`Вся пещера это ${fr(d,d)}. Отними ${fr(a,d)}.`],false,()=>{$('fb').innerHTML='';coin();$('w').innerHTML=`<p class="chn">Осталось ${fr(r,d)}. Золотым покрасили ${fr(n2,d2)} от этой части.</p><div></div>`;const q=gcd(n2*r,d2*d);
fracask($('w').lastChild,n2*r,d2*d,(x,y)=>x*d2==y*n2?['Это часть остатка','А спрашивают про всю пещеру.']:['Пока не то',`Сверху ${n2} × ${r}, снизу ${d2} × ${d}.`],false,()=>{$('w').innerHTML=`<div class="lab pop">${fr(n2,d2)} × ${fr(r,d)} = ${mxd(n2*r,d2*d)}</div>`;win(`Осталось ${fr(r,d)}. ${fr(n2,d2)} от ${fr(r,d)} это ${fr(n2*r,d2*d)}${q>1?` = ${mxd(n2*r,d2*d)}`:''}.`)},`${fr(n2,d2)} × ${fr(r,d)} =`)})},

/* сначала остаток в kg, потом делят его на мешочки */
bags(){key=null;const {n,a,d,p,q,rest}=T;$('w').innerHTML='<div class="ask">Сколько килограммов песка осталось?</div><div></div>';
numask($('w').lastChild,'Осталось','kg',rest,g=>g==n-rest?['Это рассыпали','А нужно то, что осталось.']:['Пока не то',`Одна часть это ${n} ÷ ${d} = ${n/d}. Осталось ${pl(d-a,'такая часть','такие части','таких частей')}.`],()=>{coin();$('w').innerHTML=`<p class="chn">Осталось ${kg(rest)}, в мешочек входит <nobr>${fr(p,q)}&nbsp;kg</nobr>.</p><div id="fl"></div>`;flipd([rest,1],[p,q],$('fl'))})}};
/* держит знаки вместе с числами, чтобы строка не рвала пример */
const nb=(a,...v)=>String.raw({raw:a},...v).replace(/ ([×÷=]) /g,'&nbsp;$1&nbsp;');
function flipd(P,Q,box=$('w')){const s=[0,0,0],[a,b]=P,[c,d]=Q;
const draw=()=>{box.innerHTML=`<div class="turn3"><button data-f="0" class="${s[0]?'flp':''}" aria-label="Перевернуть первое число">${s[0]?fr(b,a):fs(a,b)}</button><button data-f="1" class="${s[1]?'flp':''}" aria-label="Сменить знак">${s[1]?'×':'÷'}</button><button data-f="2" class="${s[2]?'flp':''}" aria-label="Перевернуть вторую дробь">${s[2]?fr(d,c):fr(c,d)}</button></div>`;
box.querySelectorAll('[data-f]').forEach(e=>e.onclick=()=>{s[+e.dataset.f]^=1;beep(400+90*e.dataset.f,.06);$('fb').innerHTML='';draw()});
box.append(btn('Проверить запись',()=>{if(s[0])return lose(b==1?'Первое число не трогаем':'Первую дробь не трогаем','Это то, что делят. Переворачивают только второе.');
if(!s[1]&&!s[2])return lose('Деление пока на месте','Нажми на знак и на вторую дробь, чтобы они поменялись.');
if(!s[2])return lose('Дробь не перевёрнута',`Просто умножить на ${fr(c,d)} значит взять часть. А нужно узнать, сколько раз она помещается.`);
if(!s[1])return lose('Знак тоже меняется','Когда дробь перевернули, вместо ÷ пишут ×.');
$('fb').innerHTML='';Zvuk.knock();const n=a*d,m=b*c,q=gcd(n,m),lab=`${fs(a,b)} × ${fr(d,c)} =`,ok=()=>{box.innerHTML=`<div class="lab pop">${mxd(n,m)}</div>`;const raw=fs(n,m),fin=mxd(n,m),red=fs(n/q,m/q);win([`${fs(a,b)} ÷ ${fr(c,d)}`,`${fs(a,b)} × ${fr(d,c)}`,raw,red,fin].filter((x,i,A)=>A.indexOf(x)==i).join(' = ')+'.')};
if(n%m==0)return numask(box,lab,'',n/m,g=>g==n?['Осталось разделить',`Сверху ${a} × ${d} = ${n}. Теперь раздели на ${m}.`]:['Пока не то',b==1?`${a} умножь на ${d}${c>1?` и раздели на ${c}`:''}.`:`Сверху ${a} × ${d}, снизу ${b} × ${c}. Верх раздели на низ.`],ok);
fracask(box,n,m,(x,y)=>x*n==y*m?['Перевёрнуто','Числа верные, но поменялись местами.']:x==a*c&&y==b*d?['Умножь на перевёрнутую',`Сверху ${a} × ${d}, снизу ${b} × ${c}.`]:['Пока не то',`Сверху ${a} × ${d}, снизу ${b==1?c:`${b} × ${c}`}.`],false,ok,lab)}))};draw()}
/* канат длиной n метров, k делений в метре, отрезано c кусков по s делений */
const rope=(n,k,c,s)=>{const x0=14,w=292/n,t=w/k;return`<svg class="rp" viewBox="0 0 320 92" aria-hidden="true">${Array.from({length:n+1},(_,i)=>`<path d="M${x0+i*w} 22v52" stroke="#15323a" stroke-width="2"/>${i<n?`<text x="${x0+i*w+w/2}" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="#15323a" font-family="Rubik,sans-serif">1 m</text>`:''}`).join('')}<path d="M${x0} 37h292v22h-292z" fill="#d9b47c"/><path d="${Array.from({length:37},(_,i)=>`M${x0+4+i*7.800} 37l-4 22`).join('')}" stroke="#b98d50" stroke-width="2"/>
${Array.from({length:c},(_,i)=>`<g class="${i==c-1?'came':''}"><rect x="${x0+i*s*t+1.5}" y="34" width="${s*t-3}" height="28" rx="6" fill="${UC[1+i%5]}"/><text x="${x0+(i+.5)*s*t}" y="53" text-anchor="middle" font-size="${s*t<16?11:14}" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">${i+1}</text></g>`).join('')}${k>1?Array.from({length:n*k+1},(_,i)=>`<path d="M${x0+i*t} ${i%k?64:62}v${i%k?10:14}" stroke="#15323a" stroke-width="${i%k?1.5:2.5}"/>`).join(''):''}</svg>`};
/* чайник на литр: f уровень чая, m делений, cups заполнение пиал, cap сколько входит в пиалу */
const teapot=(f,m,was,cups,cap)=>`<div class="teas"><svg viewBox="-10 -14 126 140" aria-hidden="true"><path d="M50 -4h12v6h-12zM26 2h60v8h-60z" fill="#5f8fa8"/><path d="M22 14h68l4 104q0 6-6 6h-64q-6 0-6-6z" fill="#fff" opacity=".75"/><rect class="lvl" style="--f:${f?(was/f).toFixed(3):1}" x="20" y="${118-100*f}" width="72" height="${100*f}" fill="#d98a2c"/>${m?Array.from({length:m+1},(_,i)=>`<path d="M${i%m?20:16} ${118-100*i/m}h${i%m?72:80}" stroke="#15323a" stroke-width="${i%m?1.300:2.200}" ${i%m?'stroke-dasharray="5 3"':''}/>`).join(''):'<path d="M16 18h80M16 118h80" stroke="#15323a" stroke-width="2.200"/>'}<path d="M20 12h72v108q0 4-4 4h-64q-4 0-4-4z" fill="none" stroke="#5f8fa8" stroke-width="3.500"/><path d="M92 92q14-6 12-30t10-26" fill="none" stroke="#5f8fa8" stroke-width="8" stroke-linecap="round"/><text x="-9" y="22" font-size="12" font-weight="800" fill="#15323a" font-family="Rubik,sans-serif">1 ℓ</text></svg><div class="cps">${cups.length?cups.map((c,i)=>cup(c,i==cups.length-1)).join(''):`${cup(0)}`}</div></div>`;
const cup=(f,nw)=>{const w=10+13*f;return`<svg class="${nw?'in':''}" viewBox="0 0 56 42" aria-hidden="true">${f?`<path d="M${28-w} ${36-26*f}h${2*w}L38 36h-20z" fill="#d98a2c"/>`:''}<path d="M4 8q2 28 16 30h16q14-2 16-30" fill="${f?'none':'#fff'}" stroke="#2f6fb0" stroke-width="4" stroke-linejoin="round"/><path d="M19 40h18" stroke="#2f6fb0" stroke-width="4" stroke-linecap="round"/></svg>`};
/* выбор одной записи из трёх перед решением */
function choose(q,ok){$('w').innerHTML=`<div class="ask">${q}</div><div class="opts one eqs">${T.pick.map((o,i)=>`<button data-c="${i}" style="text-align:center;font-weight:800">${o[0]}</button>`).join('')}</div>`;
$('w').querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const o=T.pick[+e.dataset.c];if(!o[1])return lose('Эта запись о другом',o[2]);$('fb').innerHTML='';Zvuk.yes();ok()})}
const pad=()=>`<div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="x" aria-label="Стереть" style="grid-column:span 2">Стереть</button></div>`;
/* ввод одного числа; hint по неверному ответу даёт заголовок и разбор */
function numask(box,label,suf,r,hint,ok){let t='',miss=0;box.innerHTML=`<div class="al"><span class="known">${label}</span><div class="ans" id="an">?</div>${suf?`<b>${suf}</b>`:''}</div>${pad()}`;
const press=k=>{if(k=='ok'){if(!t)return;const n=+t;t='';$('an').textContent='?';if(n==r){key=null;$('fb').innerHTML='';beep(660,.12);return ok()}return++miss>1?lose(`Здесь ${r}`,'Введи это число и иди дальше.'):lose(...hint(n))}
if(k=='x')t=t.slice(0,-1);else if(t.length<3){t+=k;beep(380,.04)}$('an').textContent=t||'?'};
box.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>press(e.dataset.k));box.append(btn('Готово',()=>press('ok')));key=press;box.scrollIntoView({block:'nearest'})}
/* ввод дроби: подходит любая равная; strict требует несократимую */
function fracask(box,n,d,hint,strict,ok,label=''){const s=['',''];let at=0,miss=0,nov=true;const q=gcd(n,d);
box.innerHTML=`<div class="fin">${label?`<span>${label}</span>`:''}<div class="slots f"><button data-s="0" aria-label="Верх дроби"></button><hr><button data-s="1" aria-label="Низ дроби"></button></div></div>${pad()}`;
const draw=()=>box.querySelectorAll('[data-s]').forEach((e,i)=>{e.textContent=s[i]||'?';e.className=at==i?'cur':''});
const press=k=>{if(k=='ok'){if(!s[0]||!s[1]){at=s[0]?1:0;draw();return fb(false,'Нужны два числа','Нажми на верх или низ дроби и набери число.')}
const [a,b]=s.map(Number);if(b&&a*d==b*n){if(gcd(a,b)>1&&strict){mark(false);at=0;nov=true;draw();return fb(false,'Верно, но можно короче',`${a} и ${b} делятся на ${gcd(a,b)}. Сократи дробь.`)}key=null;return ok(a,b)}
s[0]=s[1]='';at=0;draw();return++miss>1?lose(`Здесь ${fr(n/q,d/q)}`,'Введи эту дробь и иди дальше.'):lose(...hint(a,b))}
if(k=='x')s[at]?s[at]=s[at].slice(0,-1):at=0;else{if(nov)s[at]='';nov=false;if(s[at].length<3){s[at]+=k;beep(380,.04)}}$('fb').innerHTML='';draw()};
box.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>press(e.dataset.k));box.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{at=+e.dataset.s;nov=true;draw()});box.append(btn('Готово',()=>press('ok')));key=press;draw();box.scrollIntoView({block:'nearest'})}
/* рисунок весов: t от -1 (справа тяжелее) до 1 (слева тяжелее); при повторном вызове чаши плавно едут */
const UC=['#59616e','#b8740a','#1d7f9f','#a81d42','#3f8431','#6b4a8f'];
function vesy(box,l,r,t){if(!box.firstChild)box.innerHTML=`<svg class="vs" viewBox="0 0 320 142"><path d="M156 26h8v98h-8zM126 122h68q6 0 6 8h-80q0-8 6-8z" fill="#8a6128"/><g class="mv" style="transform-origin:160px 28px"><path d="M66 25h188v6h-188z" fill="#c98a2c"/></g><circle cx="160" cy="28" r="7" fill="#ffc438"/>${[70,250].map(x=>`<g class="mv"><path d="M${x} 28l-50 78M${x} 28l50 78" stroke="#8a6128" stroke-width="1.500"/><path d="M${x-56} 106h112q-8 15-56 15t-56-15z" fill="#d9a24a"/><g></g></g>`).join('')}</svg>`;
const [bm,L,Rr]=box.querySelectorAll('.mv');bm.style.transform=`rotate(${-7*t}deg)`;L.style.transform=`translateY(${11*t}px)`;Rr.style.transform=`translateY(${-11*t}px)`;
const units=(k,x,w,p=1)=>{const per=Math.min(5,Math.max(1,Math.floor(w/17)));return Array.from({length:k},(_,i)=>{const row=i/per|0,cnt=Math.min(per,k-row*per);return`<path d="M${x-cnt*8.5+(i%per)*17+1.5} ${92-row*16}h11l2 13h-15z" fill="${UC[p>1?1+i%p%5:0]}"/>`}).join('')};
const block=(w,x)=>`<g class="came"><path d="M${x-7} 78a7 7 0 0 1 14 0" fill="none" stroke="#59616e" stroke-width="4"/><path d="M${x-20} 78h40l5 28h-50z" fill="#59616e"/><text x="${x}" y="99" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">${w}</text></g>`;
const bag=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17 0q-5-26 9-32l-4-8h24l-4 8q14 6 9 32z" fill="#c9965a"/><path d="M-9-33h18v4h-18z" fill="#d92b57"/><text y="-8" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">${l.v}</text></g>`;
const gs=[].concat(l.bags),nb=sum(gs),side=l.w||l.units?1:0,W=side?62:104,cx=side?70-22:70,per=nb>3?Math.ceil(nb/2):nb,sc=Math.min(1,W/per/37);let i=0;
L.lastChild.innerHTML=gs.map((c,gi)=>Array.from({length:c},()=>{const row=i/per|0,cnt=Math.min(per,nb-row*per),x=cx-(cnt-1)*W/per/2+(i%per)*W/per;i++;return bag(x,106-row*40*sc,sc*(nb>3?.95:1))}).join('')).join('')+(l.w?block(l.w,102):l.units?units(l.units,100,38):'');
Rr.lastChild.innerHTML=r.w?block(r.w,250):units(r.units,250,90,r.p)}
/* пирог n/d, каждый кусок разрезан на k; g: сколько гостей, тогда куски красятся по гостям */
const GC=['#d92b57','#1d7f9f','#b8740a','#3f8431','#6b4a8f','#d9632b'];
const sector=(i,m,r,c=60)=>{const a=i/m*6.28319-1.5708,b=(i+1)/m*6.28319-1.5708,f=x=>x.toFixed(2);return`M${c} ${c}L${f(c+r*Math.cos(a))} ${f(c+r*Math.sin(a))}A${r} ${r} 0 ${1/m>.5?1:0} 1 ${f(c+r*Math.cos(b))} ${f(c+r*Math.sin(b))}Z`};
const pie=(n,d,k,g,mv)=>{const m=d*k,q=n*k,e=g?q/g:0;return`<svg viewBox="0 0 120 120" class="pp" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="#dfe7ea"/><circle cx="60" cy="60" r="53" fill="#fff"/>${Array.from({length:m},(_,i)=>i<q?`<path class="${mv?'sec':''}" style="transform-origin:60px 60px" d="${sector(i,m,50)}" fill="${g?GC[(i/e|0)%6]:'#e8a94a'}" stroke="#fff" stroke-width="1.800"/>${g?'':`<path d="${sector(i,m,50)}" fill="none"/>`}`:`<path d="${sector(i,m,50)}" fill="#f4efe4" stroke="#b9a98a" stroke-width="1" stroke-dasharray="3 3"/>`).join('')}${g?'':`<path d="M60 10A50 50 0 ${n/d>.5?1:0} 1 ${(60+50*Math.sin(n/d*6.28319)).toFixed(2)} ${(60-50*Math.cos(n/d*6.28319)).toFixed(2)}" fill="none" stroke="#b5702e" stroke-width="5"/>`}${Array.from({length:n+1},(_,i)=>`<path d="M60 60L${(60+50*Math.sin(i/d*6.28319)).toFixed(2)} ${(60-50*Math.cos(i/d*6.28319)).toFixed(2)}" stroke="#7a4326" stroke-width="${k>1?2.6:1.8}"/>`).join('')}</svg>`};
const share=(e,m,c)=>`<svg viewBox="0 0 120 120">${Array.from({length:e},(_,i)=>`<path d="${sector(i,m,58)}" fill="${c}" stroke="#fff" stroke-width="3"/>`).join('')}</svg>`;
const gears=k=>['g1','g2'].map((g,i)=>`<svg class="${g}" viewBox="-50 -50 100 100" style="transform:rotate(${(i?-1:1)*k*72}deg)">${gear(46,'#d9a24a','#a8772c')}</svg>`).join('');
const turnG=k=>requestAnimationFrame(()=>document.querySelectorAll('.mch>svg').forEach((e,i)=>e.style.transform=`rotate(${(i?-1:1)*k*72}deg)`));
/* машина: шар с числом ставят на место буквы, потом нажимают на знаки в верном порядке и считают */
function engine(box,top,den){const v=T.v,z=T.val;let a=[...top],d=den,on=false,ask=-1,k=0,fx='',log=[es(a,d,v)],miss=0,t='';
const kn=o=>'×÷'.includes(o),ops=()=>a.map((x,i)=>typeof x=='string'?i:-1).filter(i=>i>=0),want=()=>{const o=ops();return o.length?o.find(i=>kn(a[i]))??o[0]:'bar'};
const draw=()=>{const hot=i=>ask===i-1||ask===i||ask===i+1,cell=(x,i)=>x.c?`<button class="lt" data-z aria-label="Поставить число вместо буквы ${v}">${x.c>1?x.c:''}<u>${v}</u></button>`:typeof x=='string'?ask==-1&&on?`<button class="op" data-op="${i}" aria-label="${{'+':'сложить','−':'вычесть','×':'умножить'}[x]}">${x}</button>`:`<span class="${ask!='bar'&&hot(i)?'hot':''}">${x}</span>`:`<span class="${ask!='bar'&&ask>=0&&hot(i)?'hot':''} ${fx=='z'&&x==z||fx===i?'fall':''}">${x}</span>`;
const line=`<div class="exp">${a.map(cell).join('')}</div>`;
box.innerHTML=(on?log.length>1?`<p class="chn">${log[log.length-2]} =</p>`:'':`<div class="shr"><i>${z}</i> ${v} = ${z}</div>`)+`<div class="mch">${gears(k)}${d?`<div class="frb">${line}<button class="ln ${ask=='bar'?'hot':''}" data-bar aria-label="Разделить верх на ${d}" ${ask!=-1?'disabled':''}></button><div class="exp"><span class="${ask=='bar'?'hot':''}">${d}</span></div></div>`:line}</div><div id="q"></div>`;fx='';
const lt=box.querySelector('[data-z]');if(lt)lt.onclick=()=>{const i=a.findIndex(x=>x.c),c=a[i].c;a.splice(i,1,...(c>1?[c,'×',z]:[z]));on=true;fx='z';log.push(es(a,d,v));ball(z);Zvuk.pour(z);$('fb').innerHTML='';go()};
if(!on)$('q').innerHTML='<p class="chn">Нажми на букву в машине</p>';else if(ask==-1)$('q').innerHTML='<p class="chn">Нажми на знак, который считают первым</p>';
box.querySelectorAll('[data-op]').forEach(e=>e.onclick=()=>{const i=+e.dataset.op;if(i!==want())return lose('Сначала умножение',`Знак «${a[i]}» подождёт: умножение выполняют раньше сложения и вычитания.`);ask=i;beep(520);$('fb').innerHTML='';draw();quest()});
const b=box.querySelector('[data-bar]');if(b)b.onclick=()=>{if(!on)return fb(false,'Сначала число',`Поставь ${z} на место буквы ${v}.`);if(ops().length)return lose('Сначала верх дроби','Черта делит весь верх целиком. Посчитай, что стоит сверху.');ask='bar';draw();quest()}};
/* если знак остался один, выбирать нечего: сразу считаем */
const go=()=>{const o=ops();ask=-1;if(!o.length&&!d){const r=a[0];draw();$('q').innerHTML='';box.querySelector('.exp').classList.add('pop');puff();return win(log.join(' = ')+'.')}if(o.length+(d?1:0)==1)ask=o.length?o[0]:'bar';draw();turnG(++k);if(ask!=-1)quest()};
const quest=()=>{const bar=ask=='bar',[x,o,y]=bar?[a[0],'÷',d]:[a[ask-1],a[ask],a[ask+1]],r=o=='+'?x+y:o=='−'?x-y:o=='×'?x*y:x/y;miss=0;t='';
$('q').innerHTML=`<div class="al"><span class="known">${x} ${o} ${y} =</span><div class="ans" id="an">?</div></div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="x" aria-label="Стереть" style="grid-column:span 2">Стереть</button></div>`;
const press=q=>{if(q=='ok'){if(!t)return;const n=+t;t='';$('an').textContent='?';if(n==r){key=null;if(bar){a=[r];d=0}else a.splice(ask-1,3,r);fx=bar?0:ask-1;log.push(es(a,d,v));$('fb').innerHTML='';puff();Zvuk.knock();return go()}
miss++;if(miss>1)return lose(`Здесь ${r}`,`${x} ${o} ${y} = ${r}. Введи это число.`);
if(o=='×'&&n==+(''+x+y))return lose('Знак умножения потерялся',`${x} и ${y} нужно умножить, а не записать рядом.`);
if(o!='+'&&n==x+y)return lose('Другой знак','Получилась сумма. Посмотри на знак ещё раз.');if(o=='+'&&n==x*y)return lose('Другой знак','Получилось умножение, а здесь плюс.');
return lose('Пока не то',{'+':`Прибавь к ${x} число ${y}.`,'−':`Отними от ${x} число ${y}.`,'×':`Возьми ${pl(x,'раз','раза','раз')} по ${y}.`,'÷':`Раздели ${x} на ${pl(y,'равную часть','равные части','равных частей')}.`}[o])}
if(q=='x')t=t.slice(0,-1);else if(t.length<3){t+=q;beep(380,.04)}$('an').textContent=t||'?'};
$('q').querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>press(e.dataset.k));$('q').append(btn('Готово',()=>press('ok')));key=press;$('q').scrollIntoView({block:'nearest'})};
draw()}
const wag=(n,v,off,mv)=>Array.from({length:n},(_,i)=>`<span class="${v?'wg':'cr'} ${off?'off':''} ${mv&&i==n-1?'in':''}">${v||''}</span>`).join('');
/* сколько получится: ввод числа перед буквой */
function quiz(box,a,op,b,v,ok){let t='',miss=0;const r=op=='+'?a+b:a-b;box.innerHTML=`<div class="al"><span class="known">${co(a,v)} ${op} ${co(b,v)} =</span><div class="ans" id="an">?</div>${v?`<b>${v}</b>`:''}</div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="x" aria-label="Стереть" style="grid-column:span 2">Стереть</button></div>`;
const press=k=>{if(k=='ok'){if(!t)return;const n=+t;t='';$('an').textContent='?';if(n==r){key=null;return ok(r)}miss++;const w=v?'вагонов':'ящиков';
if(miss>1)return lose(`Здесь ${r}`,`${a} ${op} ${b} = ${r}. Введи это число.`);
if(op=='−'&&n==a+b)return lose('Минус потерялся','Эту часть увезли, её нужно отнять.');
if(op=='+'&&n==Math.abs(a-b))return lose('Здесь плюс','Обе части остаются, их нужно сложить.');
if(v&&(a==1||b==1)&&(n==a||n==b))return lose(`${v} это 1${v}`,'Если перед буквой нет числа, там стоит один вагон. Его тоже нужно посчитать.');
return lose('Пока не то',`Посчитай: было ${a} ${w}, ${op=='+'?'прибавилось':'убрали'} ${b}.`)}
if(k=='x')t=t.slice(0,-1);else if(t.length<2){t+=k;beep(380,.04)}$('an').textContent=t||'?'};
box.querySelectorAll('[data-k]').forEach(e=>e.onclick=()=>press(e.dataset.k));box.append(btn('Готово',()=>press('ok')));key=press}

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
Miry.math={info:INFO,mount(root,opt){root.innerHTML=HTML;stop=new AbortController();get=run(opt,stop)},unmount(){stop?.abort()},data:()=>get()};
}
