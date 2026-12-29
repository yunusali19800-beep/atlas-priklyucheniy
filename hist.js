/* Мир истории «Хранители времени». Загружается из index.html при входе на остров.
   Ключ прогресса atlas-hist, порядок уроков и умений не менять: он записан в кодах переноса. */
{
const HTML=`<style>
#app{height:100%;display:flex;flex-direction:column}
#top{display:flex;align-items:center;gap:12px;padding:8px 16px;color:#fff;background:#6b3f1f}
#top h1{flex:1;font-size:18px;line-height:1.1;margin:0;font-weight:800}
#dots{flex:1;display:flex;gap:4px}
#dots i{flex:1;height:8px;border-radius:4px;background:#93613a}
#dots i.on{background:var(--gold)}
.tb{background:#93613a;color:#fff;border-radius:12px;height:44px;padding:0 12px;font-size:14px;font-weight:500}
#main{flex:1;min-height:0;display:flex;flex-direction:column;background:#8a5a2c}
#scene{position:relative;height:clamp(150px,31vh,300px);flex:none;overflow:hidden}#scene.sm{height:clamp(96px,19vh,220px)}
#scene svg{overflow:visible;display:block;width:100%;height:100%}
#panel{flex:1;min-height:0;overflow:auto;background:var(--paper);border-radius:22px 22px 0 0;padding:18px 16px 24px}
#in{max-width:560px;margin:auto}
@media(min-width:820px){#main{flex-direction:row}#scene,#scene.sm{height:100%;width:50%}#panel{border-radius:0;padding:36px 32px}}
.fx{position:absolute;inset:0;pointer-events:none}.fx i{position:absolute;top:-14px;width:10px;height:14px;border-radius:3px;animation:conf 1.5s forwards ease-in}
@keyframes conf{to{transform:translate(var(--dx),320px) rotate(var(--r));opacity:.2}}
.live{animation:live 3.4s infinite ease-in-out;transform-origin:50% 232px;transform-box:view-box}.l2{animation-duration:2.7s;animation-delay:-1s}@keyframes live{50%{transform:scaleY(1.025)}}
.hop{animation:hop .5s 4}@keyframes hop{50%{transform:translateY(-7px)}}
.turn{animation:turn .28s}@keyframes turn{from{transform:translateX(26px);opacity:0}}
.flame{animation:flame .7s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:50% 100%}@keyframes flame{to{transform:scale(.9,1.12) skewX(3deg)}}
.grain{animation:grain 1.1s infinite linear}@keyframes grain{to{transform:translateY(34px);opacity:0}}
.gust{animation:gust 4s infinite linear}@keyframes gust{0%{transform:translateX(-160px);opacity:0}30%{opacity:.7}100%{transform:translateX(260px);opacity:0}}
.snow{animation:snow 5s infinite linear}@keyframes snow{to{transform:translate(-26px,240px)}}
.swirl{animation:swirl 1.6s infinite ease-in-out}@keyframes swirl{0%,100%{transform:translateX(-4px)}50%{transform:translateX(5px)}}
.bit{animation:bit .6s forwards ease-out;transform-box:fill-box}@keyframes bit{to{transform:translate(var(--dx),var(--dy)) rotate(200deg);opacity:0}}
.popi{animation:popi .35s}@keyframes popi{0%{transform:scale(.3)}70%{transform:scale(1.15)}}
.shake{animation:shake .3s}@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.fx,.bit{display:none}}
h2{font-size:clamp(23px,6vw,30px);line-height:1.12;margin:0 0 8px;font-weight:800}
p{margin:0 0 12px}
.go{display:block;width:100%;min-height:54px;border-radius:16px;background:var(--red);color:#fff;font-weight:700;font-size:19px;box-shadow:0 4px 0 #9d1a3b;margin-top:14px}
.go:active{transform:translateY(3px);box-shadow:0 1px 0 #9d1a3b}
.go.alt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.fb{border-radius:14px;padding:12px 14px;margin-top:12px;background:#ffe9b8}
.fb.ok{background:#cfeef6}.fb>b{display:block;font-size:18px}
.known{font-weight:700;padding:7px 12px;background:#efe4cf;border-radius:10px;display:inline-block;font-size:16px}
.ic{display:block;width:58px;height:58px;flex:none}
.pit{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:14px;overflow:hidden;border-top:8px solid #86b35a}
.pit button{height:72px;padding:0;display:grid;place-items:center;position:relative;border-radius:0}
.pit button:focus-visible{z-index:1;outline-offset:-3px}
.pit .ic{width:52px;height:52px}
.lay{border-radius:14px;overflow:hidden;border-top:8px solid #86b35a;margin-bottom:12px}
.lay div{height:56px;display:flex;align-items:center}.lay .ic{width:46px;height:46px}.lay button{background:none;width:56px;height:54px;padding:0;display:grid;place-items:center;border-radius:12px}.lay button:disabled{opacity:.28}.line.row button{height:64px;justify-content:center;padding:0}.line.row .ic{width:50px;height:50px}
.card{display:flex;align-items:center;justify-content:center;gap:12px;min-height:84px;border-radius:18px;background:#fff;box-shadow:0 3px 0 var(--line),inset 0 0 0 2px var(--line);padding:10px 16px;font-size:19px;font-weight:700;line-height:1.25;text-align:center}
.cnt{font-size:15px;color:#4d5f64;margin:0 0 6px}
.bins{display:grid;gap:9px;margin-top:12px}
.bins button{min-height:58px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 3px var(--c);padding:8px 14px;text-align:left;line-height:1.25}
.bins b{display:block;font-size:18px}.bins span{font-size:15px;color:#4d5f64}
.bins button:disabled{opacity:.38;cursor:default}
.opts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.opts button{min-height:62px;border-radius:16px;background:#fff;font-size:16px;font-weight:500;line-height:1.25;box-shadow:inset 0 0 0 2px var(--line);padding:8px 12px;display:flex;align-items:center;gap:8px;text-align:left}
.opts.pic button{flex-direction:column;justify-content:center;text-align:center;gap:2px}
.opts button.sel{box-shadow:inset 0 0 0 4px var(--blue);background:#e4f5fa}
.opts.one{grid-template-columns:minmax(0,1fr)}.opts.one button{font-size:17px;padding:8px 14px}
.ends{display:flex;justify-content:space-between;font-size:15px;font-weight:700;color:#4d5f64;margin:0 0 5px}
.line{display:grid;gap:7px;margin-bottom:12px}
.line button{min-height:52px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);display:flex;align-items:center;gap:10px;padding:4px 12px;text-align:left;font-weight:700}
.line button.full{box-shadow:inset 0 0 0 3px var(--blue)}.line i{font-style:normal;width:28px;height:28px;border-radius:50%;background:var(--gold);display:grid;place-items:center;font-size:16px;flex:none}
.line .ic{width:42px;height:42px}.line em{font-style:normal;font-weight:400;color:#5b6c70}
.toks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.toks button{min-height:58px;border-radius:14px;background:#1d7f9f;color:#fff;font-weight:700;font-size:17px;line-height:1.2;padding:6px 10px;display:flex;align-items:center;justify-content:center;gap:8px;text-align:center}
.toks span{display:block;font-size:14px;font-weight:400}.toks .ic{width:44px;height:44px}.toks button.lt{font-size:16px;padding:6px;background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.word{display:flex;justify-content:center;gap:6px;margin:4px 0 14px}
.word button{min-width:112px;height:62px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 3px var(--blue);font-size:25px;font-weight:800;padding:0 10px}
.stone{position:relative;height:230px;max-width:330px;margin:0 auto}
.stone svg{width:100%;height:100%;display:block;overflow:visible}
.stone button{position:absolute;width:50px;height:50px;margin:-25px 0 0 -25px;border-radius:50%;background:#ffc438cc;box-shadow:0 0 0 3px #fff;display:grid;place-items:center;font-weight:800;font-size:22px}
.wall{border-radius:16px;background:#d3a878;box-shadow:inset 0 0 40px #8a5a2c99;padding:12px;display:flex;flex-wrap:wrap;gap:6px 14px;justify-content:center;align-items:center;margin-bottom:12px;color:#8f2f1c}
.wall svg{width:74px;height:56px;display:block}
.finds{display:flex;gap:10px;justify-content:center;background:#efe0c2;border-radius:16px;padding:8px;margin-bottom:12px}
.stop{display:grid;grid-template-columns:52px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;background:none;padding:10px 0;position:relative}
.stop+.stop::before{content:"";position:absolute;left:23px;top:-15px;height:30px;border-left:6px dotted var(--gold)}
.stop>i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:22px;background:var(--red);color:#fff;z-index:1}
.stop.done>i{background:var(--blue)}.stop:disabled{cursor:default}.stop:disabled>i{background:#d9cdb6;color:#6b6250}
.stop b{display:block;font-size:19px}.stop span{font-size:15px;color:#4d5f64}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:12px 0}
.res div{grid-column:1/-1;height:12px;border-radius:6px;background:#eadfca;overflow:hidden;margin-bottom:8px}
.res div i{display:block;height:100%;background:var(--blue)}.res b{font-weight:700}
</style>
<div id="app"><div id="top"><button id="map" class="tb">Атлас</button><h1 id="ttl">Хранители времени</h1><div id="dots" aria-hidden="true"></div><button id="snd" class="z-btn"></button></div>
<div id="main"><div id="scene" aria-hidden="true"></div>
<div id="panel"><div id="in" aria-live="polite"></div></div></div></div>`;
const INFO={les:['Город под песком','Пещера у ледника'],steps:[16,16],sk:[['layer','src','who','word','ages','claim'],['tool','food','people','faith','read','ice']]};

const run=(opt)=>{
const $=i=>document.getElementById(i), R=a=>a[Math.random()*a.length|0], N=(a,b)=>a+(Math.random()*(b-a+1)|0);
const mixd=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=N(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}, take=(a,n)=>mixd(a).slice(0,n);
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const SK={layer:'Читать слои земли',src:'Различать источники',who:'Выбирать учёного',word:'Разгадывать названия веков',ages:'Узнавать каменный век',claim:'Делать вывод по находке',tool:'Узнавать и выбирать орудие',food:'Отличать охоту и собирательство',people:'Различать древних людей',faith:'Понимать древние верования',read:'Читать рисунки и находки',ice:'Выживать в ледниковый период'};
const BC=['#d92b57','#1d7f9f','#b8740a'];
const beep=f=>Zvuk.tap(f);

/* ---------- маленькие рисунки, поле 60×60, свет слева сверху ---------- */
const pot=p=>`<path d="M22 6h16v7q13 8 13 22q0 17-21 19q-21-2-21-19q0-14 13-22z" fill="#cf7243"/><path d="M38 13q13 8 13 22q0 17-21 19q17-8 14-24q-1-11-10-17z" fill="#a34f2b"/><rect x="19" y="4" width="22" height="5" rx="2.500" fill="#e39363"/>${p}`;
const PT={wave:`<path d="M10 32q5-6 10 0t10 0t10 0t10 0" fill="none" stroke="#fff1cf" stroke-width="3.500"/>`,dots:`<g fill="#fff1cf"><circle cx="16" cy="32" r="3"/><circle cx="26" cy="35" r="3"/><circle cx="36" cy="35" r="3"/><circle cx="45" cy="32" r="3"/></g>`,line:`<path d="M10 28q20 7 40 0M9 37q21 8 42 0" fill="none" stroke="#fff1cf" stroke-width="3.500"/>`,zig:`<path d="M10 37l6-9 7 10 7-10 7 10 7-10 6 9" fill="none" stroke="#fff1cf" stroke-width="3.500" stroke-linejoin="round"/>`,fish:`<path d="M18 33q9-9 18 0q-9 9-18 0zM35 33l8-6v12z" fill="#fff1cf"/>`};
const knife=(a,b)=>`<path d="M20 38l24-30q8 10-8 34z" fill="${a}"/><path d="M44 8q8 10-8 34l-5-2q12-16 13-32z" fill="${b}"/><path d="M18 36l18 9-3 5-18-9z" fill="#54331f"/><path d="M14 43l12 7-6 8q-9-1-12-6z" fill="#8a5a2c"/>`;
const A2={
bison:'<path d="M5 36q0-14 12-17q6-13 22-9q10 7 24 8q9 3 10 16l-1 16h-6l-2-12q-10 5-22 2l-2 11h-7l-1-13q-6 0-9-3l-3 3q-10 2-15-2z" fill="currentColor"/><path d="M10 20q-6-3-5-10M18 17q-3-5 0-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M72 30q5 5 3 14" fill="none" stroke="currentColor" stroke-width="2.500"/>',
deer:'<path d="M6 25q3-6 11-6l5-1l8 10q18-3 36 2q3 4 2 9l1 15h-5l-3-12q-9 3-20 1l-3 11h-5l1-14q-7-4-11-12l-7 1q-7 0-10-4z" fill="currentColor"/><path d="M19 18q-8-6-7-16M14 10l-7-3M22 17q4-7 2-15M24 9l7-4" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>',
horse:'<path d="M5 24q4-8 13-9l3-5l3 6q9 4 13 10q14-2 28 1q4 4 3 11l3 16h-6l-4-12q-10 3-19 1l-4 11h-6l2-13q-8-5-10-14l-9 3q-7 0-10-6z" fill="currentColor"/><path d="M67 28q9 2 8 18" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',
goat:'<path d="M9 27q4-7 12-7l8 8q16-3 33 1q5 5 3 11l1 14h-5l-3-11q-9 3-18 1l-2 10h-5l0-13q-7-3-10-10l-6 1q-6 0-8-5z" fill="currentColor"/><path d="M19 20q4-18 24-14M23 21q7-13 20-7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/>',
hunter:'<circle cx="38" cy="9" r="6" fill="currentColor"/><path d="M38 15v19M38 34l-9 19M38 34l11 18M38 21l-14 5M38 21l15-3" stroke="currentColor" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M4 33l66-19" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M4 33l9-7 2 6z" fill="currentColor"/>',
hand:'<path d="M28 54q-8-10-11-20q0-5 4-4l6 7l-3-24q1-5 5-1l4 19l1-24q3-5 6 0l1 24l5-20q4-4 5 1l-3 23l6-9q5-2 4 3q-4 16-11 25z" fill="currentColor"/>'};
const an=k=>`<svg viewBox="0 0 80 60" aria-hidden="true">${A2[k]}</svg>`;
const anI=(k,c)=>`<g transform="translate(-1 6) scale(.78)" color="${c}">${A2[k]}</g>`;
const I={
...Object.fromEntries(Object.entries(PT).map(([k,v])=>['pot_'+k,pot(v)])),
axe:'<path d="M30 4q16 14 17 32q-3 17-17 20q-15-3-17-20q2-20 17-32z" fill="#8d8f86"/><path d="M30 4q16 14 17 32q-3 17-17 20q6-14 3-26z" fill="#64675f"/><path d="M30 4l3 26-14 6M33 30l14 6M33 30l-8 20" fill="none" stroke="#b9bbb1" stroke-width="2"/>',
scraper:'<path d="M12 22q14-14 36-6q6 14-4 26q-18 10-30-2q-6-8-2-18z" fill="#8d8f86"/><path d="M44 42q-18 10-30-2l6-5q12 8 22 0z" fill="#b9bbb1"/><path d="M20 35l-3 6M28 38l-1 7M36 37l3 6" stroke="#64675f" stroke-width="2"/>',
iron:knife('#c3d0d6','#8fa2ab'),copper:knife('#ef9b5b','#c26a32'),
coin:'<circle cx="30" cy="30" r="21" fill="#dba321"/><circle cx="29" cy="29" r="17" fill="#ffc438"/><path d="M20 34q2-14 12-13q8 3 6 10q3 3 0 5h-5q-1 5-5 5q-6-1-8-7z" fill="#a8740d"/>',
bead:'<path d="M10 16q20 36 40 0" fill="none" stroke="#54331f" stroke-width="2.500"/><g fill="#2c5fc4"><circle cx="15" cy="25" r="6"/><circle cx="25" cy="33" r="6.500"/><circle cx="37" cy="33" r="6.500"/><circle cx="46" cy="24" r="6"/></g><g fill="#a9c6ff"><circle cx="13" cy="23" r="1.800"/><circle cx="23" cy="31" r="2"/><circle cx="35" cy="31" r="2"/><circle cx="44" cy="22" r="1.800"/></g>',
glass:'<circle cx="30" cy="30" r="17" fill="#38b48b"/><path d="M42 18q8 14-6 28q-14 2-20-6q18 2 26-22z" fill="#23866a"/><circle cx="30" cy="30" r="5" fill="#0f5f49"/><path d="M19 25q3-6 8-7" stroke="#e6fff5" stroke-width="3.500" fill="none" stroke-linecap="round"/>',
scroll:'<path d="M14 12h32v36h-32z" fill="#f3dfae"/><path d="M36 12h10v36h-10z" fill="#dcc083"/><rect x="9" y="7" width="42" height="8" rx="4" fill="#b8843f"/><rect x="9" y="45" width="42" height="8" rx="4" fill="#b8843f"/><path d="M19 22h22M19 29h18M19 36h21" stroke="#7a4a2c" stroke-width="2.500" stroke-linecap="round"/>',
rock:'<path d="M8 54l4-36 14-12 20 4 8 44z" fill="#b0a590"/><path d="M46 10l8 44h-14l-2-42z" fill="#8b816d"/><path d="M17 24h16M16 31h18M16 38h17M15 45h19" stroke="#5d5444" stroke-width="3" stroke-dasharray="4 3"/>',
bone:'<path d="M17 37l21-21q-3-7 3-9q6 0 6 6q7 0 6 7q-3 5-9 2l-21 21q3 7-3 9q-6 0-6-6q-7 0-6-7q3-5 9-2z" fill="#f4e7c6"/><path d="M44 22l-21 21q3 7-3 9q0-7-1-10l22-22z" fill="#d3bd8c"/>',
fire:'<path d="M30 4q-2 12 9 20q9 9 5 20q-4 9-14 9t-14-9q-3-9 4-17q2 5 5 5q-3-15 5-28z" fill="#f0652b"/><path d="M31 26q-1 7 5 11q3 5 1 9q-3 5-7 5q-6-1-8-7q0-5 4-9q1 3 3 3q-1-7 2-12z" fill="#ffc438"/><path d="M10 50l40 6M50 50l-40 6" stroke="#6b3f1f" stroke-width="5" stroke-linecap="round"/>',
cave:'<path d="M4 54q2-34 18-42q20-10 30 14q5 12 5 28z" fill="#9c8468"/><path d="M40 10q12 8 14 24q3 10 3 20h-12q4-26-5-44z" fill="#755f48"/><path d="M18 54q0-26 13-27q13 1 13 27z" fill="#33241a"/>',
together:'<g><circle cx="17" cy="21" r="7" fill="#a86b43"/><circle cx="43" cy="21" r="7" fill="#c98a5c"/><circle cx="30" cy="16" r="8" fill="#8d5836"/><path d="M6 52q0-22 11-22t11 22zM32 52q0-22 11-22t11 22z" fill="#8a6a4a"/><path d="M17 55q0-28 13-28t13 28z" fill="#6b4a30"/></g>',
alone:'<circle cx="36" cy="15" r="7" fill="#a86b43"/><path d="M26 48q0-24 10-24t10 24z" fill="#6b4a30"/><g fill="#8fb4c4"><ellipse cx="8" cy="51" rx="4" ry="2.500"/><ellipse cx="17" cy="54" rx="4" ry="2.500"/><ellipse cx="26" cy="52" rx="4" ry="2.500"/></g>',
wait:'<path d="M14 6h32v6h-32zM14 48h32v6h-32z" fill="#8a5a2c"/><path d="M18 12h24q0 12-9 18q9 6 9 18h-24q0-12 9-18q-9-6-9-18z" fill="#dff2f6"/><path d="M22 18h16q-3 7-8 10q-5-3-8-10zM20 48q2-9 10-9t10 9z" fill="#ffc438"/>',
berry:'<path d="M30 6q2 9-1 16M30 12q9-8 18-4q-5 9-18 4z" fill="#3f9150" stroke="#3f9150" stroke-width="3"/><g fill="#c81e4a"><circle cx="20" cy="29" r="9"/><circle cx="38" cy="29" r="9"/><circle cx="29" cy="43" r="10"/></g><g fill="#ff8fa8"><circle cx="17" cy="26" r="2.500"/><circle cx="35" cy="26" r="2.500"/><circle cx="26" cy="40" r="2.500"/></g>',
root:'<path d="M27 20q-6-8-14-9M30 19q-2-8 2-14M33 20q6-8 14-7" fill="none" stroke="#3f9150" stroke-width="4.500" stroke-linecap="round"/><path d="M18 24q12-9 24 0q4 9-6 18q-4 5-5 14q-3-8-7-13q-10-9-6-19z" fill="#d6a56a"/><path d="M36 21q12 6 1 20q-5 5-6 15q-1-20 5-35z" fill="#ab7a42"/>',
nut:'<g><circle cx="20" cy="36" r="13" fill="#a9713c"/><circle cx="41" cy="38" r="12" fill="#8a5a2c"/><circle cx="32" cy="21" r="12" fill="#bd8449"/><path d="M12 33q8-6 16 0M34 36q7-5 14 0M25 18q7-5 14 0" fill="none" stroke="#6b3f1f" stroke-width="2.500"/></g>',
egg:'<path d="M6 40q24 16 48 0q-4 15-24 15t-24-15z" fill="#8a5a2c"/><g fill="#f4ead2"><ellipse cx="21" cy="34" rx="9" ry="12"/><ellipse cx="39" cy="34" rx="9" ry="12"/></g><path d="M5 39q25 14 50 0" fill="none" stroke="#b8843f" stroke-width="4"/>',
deer:anI('deer','#9a5a34'),goat:anI('goat','#7d6a55'),horse:anI('horse','#8a5a2c'),
bread:'<ellipse cx="30" cy="33" rx="25" ry="17" fill="#c98643"/><ellipse cx="29" cy="30" rx="24" ry="15" fill="#edb872"/><ellipse cx="29" cy="30" rx="13" ry="7" fill="#d59a53"/><g fill="#8a5a2c"><circle cx="24" cy="29" r="1.500"/><circle cx="30" cy="31" r="1.500"/><circle cx="34" cy="28" r="1.500"/></g>',
cheese:'<path d="M6 40l34-24q14 4 14 24z" fill="#ffd35c"/><path d="M6 40h48v12h-48z" fill="#eab22e"/><circle cx="36" cy="32" r="4" fill="#d99c1d"/><circle cx="18" cy="46" r="3" fill="#c98a12"/><circle cx="42" cy="46" r="3.500" fill="#c98a12"/>',
wheat:'<g stroke="#b8843f" stroke-width="3" fill="none"><path d="M30 56v-38M18 56q0-20-6-32M42 56q0-20 6-32"/></g><g fill="#f0b63a"><ellipse cx="30" cy="12" rx="5" ry="10"/><ellipse cx="11" cy="20" rx="5" ry="10" transform="rotate(-14 11 20)"/><ellipse cx="49" cy="20" rx="5" ry="10" transform="rotate(14 49 20)"/></g>',
milk:'<path d="M14 16h32l-4 38h-24z" fill="#a9713c"/><path d="M38 16h8l-4 38h-9z" fill="#7d4f26"/><ellipse cx="30" cy="16" rx="16" ry="5" fill="#fff"/><path d="M14 16q16-22 32 0" fill="none" stroke="#54331f" stroke-width="3"/>',
house:'<path d="M8 54v-28h44v28z" fill="#e2d5bd"/><path d="M4 28l26-20 26 20z" fill="#b8843f"/><path d="M40 26h12v28h-12z" fill="#c2b08d"/><path d="M24 54v-16h11v16z" fill="#54331f"/>',
book:'<path d="M8 12q12-5 22 2q10-7 22-2v36q-12-5-22 2q-10-7-22-2z" fill="#fff"/><path d="M30 14q10-7 22-2v36q-12-5-22 2z" fill="#dfe6ea"/><path d="M14 22q6-2 11 1M14 30q6-2 11 1M35 23q6-3 11-1M35 31q6-3 11-1" stroke="#5b6c70" stroke-width="2.500" fill="none"/>',
antler:'<path d="M22 56q14-16 10-34M31 32q-14-2-17-18M32 24q12 0 16-18M29 42q12 2 20-8" fill="none" stroke="#c9a46a" stroke-width="6" stroke-linecap="round"/>',
stick:'<path d="M12 52l32-42" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M8 57l3-9 6 5z" fill="#54331f"/><path d="M40 15l5-6" stroke="#b8843f" stroke-width="7" stroke-linecap="round"/>',
club:'<path d="M12 54l20-26" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path d="M27 30q3-20 16-25q12 3 9 16q-5 14-18 16z" fill="#7a4a2c"/><path d="M50 12q6 14-16 25l-3-3q16-8 19-22z" fill="#54331f"/>',
hearth:'<g fill="#8d8f86"><ellipse cx="12" cy="48" rx="8" ry="6"/><ellipse cx="30" cy="52" rx="9" ry="6"/><ellipse cx="48" cy="48" rx="8" ry="6"/></g><path d="M16 42q14-10 28 0l-6 6h-16z" fill="#2b2b2b"/><path d="M21 38q-5-9 1-15M31 35q-5-9 1-16M40 38q-5-8 1-14" fill="none" stroke="#b9bbb1" stroke-width="3" stroke-linecap="round"/>',
mill:'<ellipse cx="30" cy="42" rx="25" ry="11" fill="#8b816d"/><ellipse cx="30" cy="38" rx="25" ry="11" fill="#b0a590"/><ellipse cx="32" cy="30" rx="13" ry="7" fill="#7b7261"/><g fill="#f0b63a"><circle cx="13" cy="37" r="2"/><circle cx="18" cy="42" r="2"/><circle cx="45" cy="42" r="2"/></g>',
net:'<g fill="#8b816d"><circle cx="16" cy="40" r="10"/><circle cx="42" cy="44" r="9"/><circle cx="32" cy="22" r="9"/></g><g fill="#efe0c2"><circle cx="16" cy="40" r="3.500"/><circle cx="42" cy="44" r="3"/><circle cx="32" cy="22" r="3"/></g>',
fishb:'<path d="M12 30h32M20 20v20M27 18v24M34 20v20" stroke="#d3bd8c" stroke-width="3.500" stroke-linecap="round"/><path d="M44 30l11-10v20z" fill="#d3bd8c"/><path d="M4 30q4-9 13-9v18q-9 0-13-9z" fill="#f4e7c6"/><circle cx="11" cy="28" r="1.800" fill="#54331f"/>',
arrow:'<g transform="rotate(-45 30 30)"><path d="M12 30h34" stroke="#8a5a2c" stroke-width="3.500"/><path d="M44 21l14 9-14 9 4-9z" fill="#8fa2ab"/></g><g transform="rotate(35 30 30)"><path d="M14 38h30" stroke="#b8843f" stroke-width="3.500"/><path d="M42 30l13 8-13 8 4-8z" fill="#64757d"/></g>',
wall:'<g fill="#c98f58"><path d="M6 22h14v10h-14zM22 22h16v10h-16zM40 22h14v10h-14zM6 34h22v9h-22zM30 34h24v9h-24zM6 45h14v9h-14zM22 45h18v9h-18zM42 45h12v9h-12z"/></g><path d="M6 10h10v11h-10zM25 10h10v11h-10zM44 10h10v11h-10z" fill="#e0ad76"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 60 60" aria-hidden="true">${I[k]}</svg>`;

/* камни: галька, оббитый чоппер и обманки */
const pebble=(kind,c=['#a39c8e','#7d766a'])=>`<path d="M14 40q-8-26 22-32q34-6 48 12q10 18-8 32q-24 14-48 6q-12-5-14-18z" fill="${c[0]}"/><path d="M84 20q10 18-8 32q-24 14-48 6q38 2 46-14q6-12 10-24z" fill="${c[1]}"/>`+({
chop:'<path d="M58 4l12 4 5 5 9 5 1 9 6 7-5 8 1 8-9 3-4 7-11 1-5-9 4-9-5-9 6-9-5-10z" fill="#d8d2c4"/><path d="M58 4l12 4-7 6zM84 18l-19 6 20 3zM91 34l-29-1 24 9zM87 50l-20-7 11 10zM74 60l-9-9-2 10z" fill="#5f594e"/>',
one:'<path d="M34 9q10 2 12 12q-10 4-18-4z" fill="#d8d2c4"/>',
crack:'<path d="M40 6l5 13-9 12 11 11-4 18" fill="none" stroke="#453f36" stroke-width="3.500" stroke-linejoin="round"/>',
vein:'<path d="M18 26q28 10 66-4M15 40q30 10 68 0" fill="none" stroke="#e9e2d3" stroke-width="5"/>',
plain:'<path d="M24 22q8-8 20-9" stroke="#d8d2c4" stroke-width="5" stroke-linecap="round" fill="none"/>'}[kind]);
const stoneI=(k,flip,c)=>`<svg viewBox="0 0 100 68" width="104" height="70" aria-hidden="true"><g transform="${flip?'translate(100 0) scale(-1 1)':''}">${pebble(k,c)}</g></svg>`;

/* ---------- сцена и герои ---------- */
const face=(x,y,h)=>`<circle cx="${x-11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-10}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+10}" cy="${y+1}" r="3" fill="#15323a"/><path d="M${x-8} ${y+(h?12:17)}q8 ${h?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`;
const cat=cape=>`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M62 158h24v20h-24z" fill="#3d3a4c"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,136,true)}<path d="M70 143h8l-4 5z" fill="#f2a3b3"/><path d="M50 146l-18-3M50 151l-17 4M98 146l18-3M98 151l17 4" stroke="#d9d3e6" stroke-width="1.6" stroke-linecap="round"/>`+(cape?`<path d="M40 180q34-22 68 0l3 30q-9-6-12 4q-9-8-16 2q-8-8-16 0q-8-10-15-2q-6-8-14-2z" fill="#a9713c"/><path d="M40 180q34-22 68 0l0 7q-34-18-68 0z" fill="#d6a56a"/>`:`<path d="M34 120q40-14 80 0q2 6-6 7q-34-10-68 0q-8-1-6-7z" fill="#d6b074"/><path d="M48 116q2-28 26-28t26 28q-26-8-52 0z" fill="#edd09a"/><path d="M48 116q26-8 52 0v-7q-26-8-52 0z" fill="#d92b57"/><path d="M98 196l24-20" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/><path d="M118 172l10-8 8 10-9 8z" fill="#fff1cf"/>`);
const WHO={
turtle:h=>`<path d="M292 232q-12-6-6-16h104q8 10-6 16z" fill="#7f9b4c"/><path d="M282 218q0-62 54-64q56 2 56 64z" fill="#9a6a34"/><path d="M336 154q56 2 56 64h-30q6-40-26-64z" fill="#754c22"/><path d="M308 178l28-14 28 14v24l-28 12-28-12zM308 178l-18 6M364 178l18 6M308 202l-24 8M364 202l26 8M336 164v-10" fill="none" stroke="#d6a56a" stroke-width="4" stroke-linejoin="round"/><path d="M306 186q-22-6-22-34h32q2 20 6 30z" fill="#8fae57"/><ellipse cx="300" cy="138" rx="31" ry="25" fill="#a5c468"/>${face(300,134,true)}<g fill="none" stroke="#6b3f1f" stroke-width="3"><circle cx="289" cy="134" r="10"/><circle cx="311" cy="134" r="10"/></g>`,
whirl:h=>{const s=h?.72:.76+.1*(view.n||3);return`<g transform="translate(336 236) scale(${s}) translate(-336 -236)"><g class="swirl"><path d="M276 118q60-34 120 0q8 14-10 24q10 14-10 26q4 14-12 24q2 16-14 24l-14 20l-12-20q-18-8-14-24q-16-8-12-24q-20-12-10-26q-20-10-12-24z" fill="${h?'#ead9b4':'#c58a43'}"/><path d="M396 118q8 14-10 24q10 14-10 26q4 14-12 24q2 16-14 24l-14 20q10-60 60-118z" fill="${h?'#d8c394':'#9a6528'}"/><path d="M280 126q56 18 112 0M290 178q44 16 84 0M306 202q30 10 58 0" fill="none" stroke="#fff1cf" stroke-width="4" stroke-linecap="round" opacity=".8"/>${face(334,146,h)}${h?'':'<path d="M312 132l14 6M356 132l-14 6" stroke="#15323a" stroke-width="4" stroke-linecap="round"/>'}</g></g>`},
man:h=>`<path d="M296 236q-6-60 42-64q48 4 42 64z" fill="#8a6a4a"/><path d="M344 172q42 8 36 64h-20q4-40-16-64z" fill="#6b4f35"/><path d="M302 196l74 30M300 214l40 20" stroke="#5d4630" stroke-width="4"/><path d="M302 160q-10-58 36-60q48 2 38 60l-10 10h-54z" fill="#54331f"/><ellipse cx="338" cy="140" rx="27" ry="26" fill="#c98a5c"/><path d="M310 130q8-22 28-20q22-2 28 20q-12-10-20-8q-20-4-36 8z" fill="#54331f"/>${face(338,138,true)}<path d="M334 145h8" stroke="#8a5a3a" stroke-width="3" stroke-linecap="round"/><path d="M388 236v-108" stroke="#8a5a2c" stroke-width="5" stroke-linecap="round"/><path d="M388 104l8 24-8 8-8-8z" fill="#8d8f86"/>`,
mammoth:h=>`<path d="M286 236v-50q4-46 52-48q50 2 52 50v48h-20v-24h-18v24h-26v-24h-18v24z" fill="#8a5232"/><path d="M362 146q28 10 28 42v48h-20v-24q6-40-8-66z" fill="#653a21"/><path d="M288 206l6 12 7-10 7 12 8-10 8 11 8-11 8 11 8-10 8 11 8-11 8 10 7-11v-20h-91z" fill="#734226"/><ellipse cx="322" cy="136" rx="37" ry="36" fill="#9a6040"/><path d="M302 104q18-20 40 0q-10-3-16 6q-8-8-24-6z" fill="#54331f"/><path d="M358 120q24 2 20 32q-14 6-24-10z" fill="#734226"/>${face(322,126,h)}<path d="M314 146h16q4 22 0 40q-2 12-14 12q-10 0-10-8q0-6 6-5q6 0 5-9z" fill="#824c2d"/><path d="M306 154q-6 16 6 22M338 154q6 16-6 22" fill="none" stroke="#fff1cf" stroke-width="6" stroke-linecap="round"/>`,
giant:h=>{const a=h?'#e6f7fb':'#8fc9de',b=h?'#bfe3ee':'#4f95b3';return`<path d="M286 236l-8-60 14-34-6-30 22 14 10-34 20 24 18-28 10 34 24-12-8 32 14 36-10 58z" fill="${a}"/><path d="M356 88l10 34 24-12-8 32 14 36-10 58h-28l12-60-18-40z" fill="${b}"/><path d="M296 180l16 14-8 24M330 196l10 26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${face(334,146,h)}${h?'<path d="M300 236q34-14 72 0z" fill="#7ad4ee"/>':'<path d="M312 130l14 7M356 130l-14 7" stroke="#15323a" stroke-width="4" stroke-linecap="round"/><path d="M322 176l4 12 5-12zM338 176l4 12 5-12z" fill="#fff"/>'}`}};
let th=0,view={who:'turtle',happy:false,n:0};
const put=h=>{const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',h)};
const svg=x=>`<svg data-m="${th?'peshchera':'pustynya'}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">${x}</svg>`;
const who=()=>`<g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>`;
function desert(){put(svg(`<defs><linearGradient id="hs" x2="0" y2="1"><stop stop-color="#f59a63"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient></defs>
<path d="M-600-700h1600v720h-1600z" fill="#f59a63"/><path d="M-600 0h1600v230h-1600z" fill="url(#hs)"/><circle cx="222" cy="62" r="26" fill="#fff1cf"/>
<path d="M-600 178q180-50 420-16q170-40 340-4q200-46 420 0q220-40 420 10v140h-1600z" fill="#e9b46c"/>
<path d="M128 204v-70h12v-10h10v10h10v-10h10v10h9v-10h10v80z" fill="#c98f58"/><path d="M174 134h5v-10h10v80h-15z" fill="#a56c3b"/><path d="M189 204v-46h12v-8h12v8h14v-8h12v14l8 6v34z" fill="#bb8049"/><path d="M148 204v-26q8-12 16 0v26z" fill="#6b3f1f"/>
<path d="M-600 200q300-30 620-6q180 14 380-2q300-20 600 8v110h-1600z" fill="#dc9d50"/>
<g transform="translate(200 236)"><path d="M-30-62h60v7h-60zM-30-3h60v8h-60z" fill="#7a4326"/><path d="M-22-55h44q-1 18-17 26q16 8 17 26h-44q1-18 17-26q-16-8-17-26z" fill="#e8f7fa" opacity=".9"/><path d="M-16-46h32q-4 11-16 16q-12-5-16-16z" fill="#ffc438"/><path d="M-19-3q3-13 19-13t19 13z" fill="#ffc438"/><path class="grain" d="M-1.500-32h3v8h-3z" fill="#ffc438"/></g>
<g class="live">${cat(0)}</g>${who()}
<path d="M-600 230q260-10 600 0q220 8 400 0q300-10 600 0v90h-1600z" fill="#c9853f"/><path d="M-600 230q260-10 600 0q220 8 400 0q300-10 600 0v6q-300-10-600 0q-180 8-400 0q-340-10-600 0z" fill="#f3c47d"/>
<g fill="none" stroke="#fff1cf" stroke-width="3" stroke-linecap="round"><path class="gust" d="M100 112q24-10 48 0t40 0"/><path class="gust" style="animation-delay:-2s" d="M140 178q20-8 40 0t30 0"/></g>`))}
function cave(){const lit=view.n?3-view.n+(view.happy?1:0):-1,f=(x,s,on)=>`<g transform="translate(${x} 232) scale(${s})"><path d="M-22-2l44-8M22-2l-44-8" stroke="#54331f" stroke-width="8" stroke-linecap="round"/>${on?`<ellipse cx="0" cy="-14" rx="46" ry="34" fill="#ffc438" opacity=".16"/><g class="flame"><path d="M0-62q-3 16 10 26q12 12 5 23q-5 8-15 8t-15-8q-6-11 4-21q2 7 6 7q-5-20 5-35z" fill="#f0652b"/><path d="M1-34q-1 8 6 13q3 6 0 10q-3 4-7 4q-7-1-8-7q0-6 4-10q1 4 3 4q-1-8 2-14z" fill="#ffc438"/></g>`:''}</g>`;
put(svg(`<path d="M-600-700h1600v1000h-1600z" fill="#5a4334"/><path d="M96 236q-16-150 66-196q60-28 120 6q92 50 84 190z" fill="#a9d5e6"/><path d="M110 236q40-70 84-86q26 14 40 40q30-36 60-30q40 30 60 76z" fill="#d9eef5"/><path d="M194 150q26 14 40 40l-10 12-14-14-8 10z" fill="#9cc6d8"/>
<g fill="#fff">${Array.from({length:12},(_,i)=>`<circle class="snow" style="animation-delay:${-i*.9}s" cx="${130+i*19}" cy="${-8+(i*37)%30}" r="${2+i%3}"/>`).join('')}</g>
<path d="M-600-700h1600v1000h-634q24-150-84-204q-60-32-120-2q-84 46-66 206h-696z" fill="#6f5441"/><path d="M96 236q-16-150 66-196q60-28 120 6q92 50 84 190h12q12-150-90-202q-66-34-132-2q-88 50-72 204z" fill="#8d6d54"/>
<g color="#c2502c" opacity=".9"><g transform="translate(-34 70) scale(1.100)">${A2.bison}</g><g transform="translate(-116 128)">${A2.deer}</g><g transform="translate(400 60) scale(1.100)">${A2.horse}</g><g transform="translate(20 20) scale(.7)">${A2.hand}</g><g transform="translate(410 140) scale(.9)">${A2.goat}</g></g>
<path d="M-600 226q300-12 640 0q200 8 360 0q300-10 600 0v90h-1600z" fill="#4a3528"/><path d="M-600 226q300-12 640 0q200 8 360 0q300-10 600 0v6q-300-10-600 0q-160 8-360 0q-340-12-640 0z" fill="#8d6d54"/>
<g class="live">${cat(1)}</g>${who()}${lit<0?f(198,1.15,true):[0,1,2].map(i=>f(146+i*52,.72,i<lit)).join('')}`))}
const scene=(o={})=>{Object.assign(view,o);th?cave():desert()};
const add=(h,ms)=>{const d=document.createElement('div');d.className='fx';d.innerHTML=h;$('scene').append(d);setTimeout(()=>d.remove(),ms)};
const party=n=>add(Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join(''),2200);

/* ---------- запасы карточек: каждый раз берутся другие ---------- */
const BIN={
src:[['Вещественные','предметы, которые нашли при раскопках'],['Письменные','всё, где о прошлом рассказывают слова']],
who:[['Археолог','раскапывает стоянки и поселения'],['Антрополог','изучает скелеты и черепа'],['Этнограф','изучает обычаи живущих народов']],
food:[['Собирательство','нашли, сорвали, выкопали'],['Охота','добыли зверя'],['Этого ещё не умели','нужно посеять, пасти или печь']],
people:[['Человек умелый','делал самые простые каменные орудия'],['Человек прямоходящий','делал орудия сложнее, пользовался огнём, уходил далеко']],
faith:[['Тотемизм','род считает зверя, растение или явление природы роднёй'],['Анимизм','в мире живут духи, у всего есть душа'],['Фетишизм','предмет приносит удачу или отводит беду']],
tool:[['Чоппер','оббитый камень с острым краем'],['Палка-копалка','заострённая палка'],['Дубинка','тяжёлая палка']]};
const c=(x,b,why,i)=>({x,b,why,i});
const P={
src0:[c('Глиняный кувшин',0,'Кувшин молчит, но его форма и глина рассказывают о мастерах. Это вещь.','pot_wave'),c('Каменное рубило',0,'Слов на рубиле нет. О прошлом говорит сама вещь.','axe'),c('Медный нож',0,'Это орудие, его нашли в земле. Значит, вещь.','copper'),c('Бусы из синего камня',0,'Украшение тоже вещь: по нему видно, что умели мастера.','bead'),
c('Древняя рукопись',1,'В рукописи главное не бумага, а слова на ней.','scroll'),c('Надпись на скале',1,'Скала каменная, но о прошлом рассказывают слова, которые на ней высекли.','rock'),c('Священная книга «Авеста»',1,'Это книга, о прошлом рассказывают её слова.','book'),c('«История» Геродота',1,'Геродот записал сведения словами в книге.','scroll')],
src1:[c('Как звали царя?',1,'Имя можно узнать, только если его кто-то записал.'),c('Что рассказал о нашем крае Геродот?',1,'Рассказ дошёл до нас словами, в книге.'),c('Какие страны перечислил царь Дарий?',1,'Перечень высекли словами на скале Бехистун.'),c('О каких походах писал историк Арриан?',1,'О походах он рассказал в книге.'),
c('Из какой глины лепили посуду?',0,'Нужно взять в руки сам черепок, слова тут не помогут.'),c('Чем рубили ветки?',0,'Ответит найденное орудие.'),c('Какой толщины была стена крепости?',0,'Стену можно раскопать и измерить.'),c('Какие бусы носили?',0,'Ответят сами бусы, найденные в земле.'),c('Где проходил древний канал?',0,'Русло канала найдут под песком при раскопках.')],
who:[c('Под песком показалась стена древней крепости.',0,'Стену нужно откопать. Кто ведёт раскопки?'),c('На берегу реки нашли стоянку с каменными ножами.',0,'Стоянку раскапывают слой за слоем. Чья это работа?'),c('Из земли торчит край старинного кувшина.',0,'Кувшин нужно осторожно освободить от земли при раскопках.'),
c('По черепу нужно понять, каким было лицо человека.',1,'Здесь изучают череп. Кто занимается останками людей?'),c('Нужно узнать рост древнего охотника по костям.',1,'Подсказка: кости. Кто изучает скелеты?'),c('Два скелета: чем древний человек отличался от нас?',1,'Сравнить нужно скелеты. Кто их изучает?'),
c('В горном селении поют песню, которую помнят от прадедов.',2,'Песню поют живые люди. Кто изучает обычаи народов?'),c('Племя и сегодня добывает огонь трением.',2,'Племя живёт сейчас и хранит старый обычай. Кто изучает обычаи?'),c('Мастерица ткёт узор, как ткали в старину.',2,'Мастерица хранит традицию своего народа. Кто изучает традиции?')],
food:[c('Набрать ягод',0,'Ягоды выросли сами, их только сорвали.','berry'),c('Выкопать съедобный корень',0,'Корень вырос сам, его нашли и выкопали.','root'),c('Найти орехи',0,'Орехи упали с дерева, их подобрали.','nut'),c('Взять яйца из гнезда',0,'Гнездо нашли, никого не ловили.','egg'),
c('Выследить оленя',1,'Олень убегает, его нужно выследить и добыть.','deer'),c('Добыть горного козла',1,'Козёл дикий, живёт в горах. За ним идут с оружием.','goat'),c('Загнать дикую лошадь',1,'Лошадь здесь дикая, на ней ещё не ездили, на неё охотились.','horse'),
c('Испечь лепёшку',2,'Для лепёшки нужны мука и поле. Хлеб древнейшие люди ещё не растили.','bread'),c('Посеять пшеницу',2,'Сеять люди научились гораздо позже.','wheat'),c('Надоить молока',2,'Для этого нужна домашняя скотина, а её ещё не было.','milk'),c('Сделать сыр',2,'Сыр делают из молока домашних животных, а их ещё не было.','cheese')],
people:[c('Останкам больше двух миллионов лет, найдены в Восточной Африке.',0,'Это самая древняя находка. Кто из двоих жил раньше?'),c('Рядом лежат самые простые каменные орудия.',0,'Самые простые орудия делал тот, кто жил раньше.'),c('Его имя говорит, что он научился мастерить.',0,'Прочитай имена ещё раз: кто из них «мастер»?'),
c('Возле костей следы костра.',1,'Кто из двоих умел пользоваться огнём?'),c('Останки нашли и в Африке, и в Европе, и в Азии.',1,'Чтобы попасть на разные материки, нужно ходить далеко. Кто уходил далеко?'),c('Его каменные орудия сложнее прежних.',1,'Сложнее работал тот, кто жил позже и уже многому научился.'),c('Он сберёг огонь от молнии, чтобы греться.',1,'Кто из двоих умел пользоваться огнём?')],
faith:[c('«Мы — род Волка, волк нам родня».',0,'Здесь говорят о родстве со зверем.'),c('«Орёл — наш предок, на него не охотимся».',0,'Орла называют предком, то есть роднёй всего рода.'),c('«Наш род пошёл от большого дерева».',0,'Роднёй рода может быть и растение.'),
c('«В реке живёт дух, не сердите его».',1,'Здесь говорят о духе.'),c('«У этого дерева есть душа».',1,'Здесь у дерева есть своя душа, но роднёй его не называют.'),c('«Гром гремит, это сердятся духи неба».',1,'Гром объясняют духами.'),
c('«Клык на шнурке отведёт беду».',2,'Помощи ждут от предмета, от клыка.'),c('«С этим камешком охота будет удачной».',2,'Удачу связывают с вещью, с камешком.'),c('«Костяная фигурка бережёт наш очаг».',2,'Беречь должен предмет, фигурка.')],
tool:[c('Разрубить толстую ветку',0,'Нужен острый твёрдый край.'),c('Расколоть большую кость',0,'Нужен твёрдый камень с острым краем.'),c('Разрезать шкуру',0,'Режет острый край.'),c('Выкопать сладкий корень',1,'Корень сидит в земле, её нужно рыхлить.'),c('Достать клубень из твёрдой земли',1,'Земля твёрдая: нужен длинный острый конец.'),c('Отогнать хищника от стоянки',2,'К хищнику лучше не подходить близко. Нужно то, чем можно замахнуться.'),c('Замахнуться на гиену у костра',2,'Замахиваются тяжёлым и длинным.')]};
const spread=(p,n,k)=>{const o=[];for(let b=0;b<k;b++)o.push(R(p.filter(x=>x.b==b)));return mixd(o.concat(take(p.filter(x=>!o.includes(x)),n-k)))};
const sort=(sk,p,n,x)=>({sk,t:'sort',bins:BIN[x.bin],cards:spread(P[p],n,BIN[x.bin].length),...x});
const AGES=[{n:'Палеолит',s:'древнекаменный',k:'палео'},{n:'Мезолит',s:'среднекаменный',k:'мезо'},{n:'Неолит',s:'новокаменный',k:'нео'},{n:'Энеолит',s:'меднокаменный',k:'энео'}];
const ROOT={палео:'древний',мезо:'средний',нео:'новый',энео:'медь'};
const PN={pot_wave:'Кувшин с волной',pot_dots:'Кувшин с точками',pot_line:'Кувшин с полосами',pot_zig:'Кувшин с зубцами',pot_fish:'Кувшин с рыбкой'};
const SOIL=['#c99a5e','#a9753f','#85552b','#613b1d'];
const o_=(n,ok,why,i)=>({n,ok,why,i});
const CL=[
{f:['hearth','mill','wheat'],x:'В раскопе нашли очаг, зернотёрку и обгоревшие зёрна.',o:[o_('Здесь жили люди',1),o_('Зерно здесь растирали',1),o_('Хозяйку звали Нана',0,'Имя без надписи не узнать.'),o_('Дом построили за один день',0,'Сколько строили дом, эти вещи не говорят.')],w:'Очаг и зернотёрка нужны там, где живут и готовят еду.'},
{f:['fishb','net'],x:'Нашли рыбьи кости, грузила для сети и старое сухое русло рядом.',o:[o_('Раньше здесь была река',1),o_('Люди ловили рыбу',1),o_('Люди ели только рыбу',0,'Слово «только» не доказано. Ягоды и зелень могли просто не сохраниться.'),o_('Река высохла за одну ночь',0,'Русло показывает, что река была. Как быстро она ушла, по нему сразу не скажешь.')],w:'Русло говорит о реке, кости и грузила говорят о рыбалке.'},
{f:['bead'],x:'Нашли бусы из синего камня. Такой камень есть только далеко в горах.',o:[o_('Камень принесли издалека',1),o_('Мастер умел сверлить камень',1),o_('Бусы подарил царь',0,'Кто их подарил, по бусам не видно. Тут нужна запись.'),o_('Бусы стоили десять монет',0,'Цена на бусах не написана.')],w:'Камень не местный, а в бусинах есть отверстия для нити.'},
{f:['wall','arrow','arrow'],x:'Нашли толстую стену, а под ней много наконечников стрел.',o:[o_('Поселение защищали стеной',1),o_('Здесь стреляли из лука',1),o_('Сражение шло три дня',0,'Наконечники не считают дни. Это мог бы рассказать письменный источник.'),o_('Защитники победили',0,'Кто победил, по стене и стрелам не видно.')],w:'Мы сказали только то, что показывают сами находки.'}];
const EXTRA=[o_('Монета',0,'',"coin"),o_('Железный нож',0,'','iron'),o_('Медный нож',0,'','copper'),o_('Стеклянная бусина',0,'','glass'),o_('Книга',0,'','book')];
const EWHY={Монета:'Деньги чеканили из металла гораздо позже.','Железный нож':'Железо люди освоили намного позже.','Медный нож':'Медными орудиями стали пользоваться гораздо позже.','Стеклянная бусина':'Стекло научились варить гораздо позже.',Книга:'Письменности в палеолите ещё не было.'};
const PAL=[o_('Каменное рубило',1,'','axe'),o_('Скребок из камня',1,'','scraper'),o_('Кость зверя',1,'','bone'),o_('Угли костра',1,'','hearth')];
const pots=n=>take(Object.keys(PN),n);
const potOrder=(n,rev,o={})=>{const p=pots(n),a=[...p].reverse().map(k=>({n:PN[k],i:k,d:p.indexOf(k)}));return{t:'order',sk:'layer',lay:p,items:rev?[...a].reverse():a,from:rev?'Самый поздний':'Самый древний',to:rev?'Самый древний':'Самый поздний',
hint:(x,y)=>`«${x.n}» лежит ${x.d<y.d?'выше':'глубже'}, чем «${y.n.toLowerCase()}». Значит, он ${x.d<y.d?'попал в землю позже':'древнее'}.`,why:'Нижний слой лёг первым, верхний последним.',...o}};

const G={
/* урок 1 */
who:()=>sort('who','who',5,{bin:'who',who:'turtle',h:'Кого позвать?',x:'Пришли новости из разных мест. Отправь каждую к нужному учёному.',why:'Археолог копает, антрополог изучает скелеты, этнограф изучает обычаи.'}),
src:()=>sort('src','src1',5,{bin:'src',who:'turtle',h:'Кто ответит на вопрос?',x:'Одни ответы хранят вещи, другие записаны словами. Реши, где искать.',why:'Вещи показывают, как жили и что умели. Имена и события чаще узнают из записей.'}),
word(){const a=R(AGES);return{sk:'word',t:'word',a,easy:1,who:'turtle',h:'Имя для века',x:`Учёный записал: «<b>${a.s} век</b>». Собери его научное имя из древних слов.`}},
word2(){const [a,x]=R([[AGES[0],'Самый ранний и самый долгий каменный век.'],[AGES[1],'Этот каменный век стоит между древним и новым.'],[AGES[2],'Каменный век, который назвали новым.'],[AGES[3],'Рядом с каменными орудиями появились первые медные.']]);return{sk:'word',t:'word',a,who:'whirl',h:'Стёртая подпись',x:`Подсказка: <b>${x}</b> Собери его имя.`}},
layer:()=>potOrder(4,false,{who:'turtle',h:'Четыре слоя',x:'Расставь кувшины <b>от самого древнего к самому позднему</b>.'}),
layerRev:()=>potOrder(4,true,{who:'whirl',h:'Порядок наоборот',x:'Теперь начни с того, что попал в землю <b>последним</b>.'}),
ages:()=>({sk:'ages',t:'order',who:'turtle',h:'Лента времени',x:'Каменный век очень долгий, его делят на части. Расставь их <b>от древней к поздней</b>.',items:AGES.map(a=>({n:a.n,s:a.s})),from:'Самый древний',to:'Самый поздний',hint:(x,y)=>`${x.n} — ${x.s} век, а ${y.n.toLowerCase()} — ${y.s}. Подумай, что идёт раньше. Медь появилась позже всего.`,why:'Древний, средний, новый, а потом рядом с камнем появилась медь.'}),
claim(){const a=R(CL);return{sk:'claim',t:'multi',one:1,f:a.f,o:mixd(a.o),why:a.w,who:'turtle',h:'Что доказывают находки?',x:a.x+' Выбери <b>все</b> выводы, которые можно доказать.'}},
extra(){const e=take(EXTRA,2).map(x=>({...x,ok:1,why:''})),p=take(PAL,4).map(x=>({...x,ok:0,why:'Это настоящая вещь палеолита: камень, кость и угли костра здесь на своём месте.'}));return{sk:'ages',t:'multi',pic:1,o:mixd([...e,...p]),why:e.map(x=>`${x.n}: ${EWHY[x.n][0].toLowerCase()+EWHY[x.n].slice(1)}`).join('<br>'),none:'Нажми на чужие вещи.',more:'Одна вещь ещё спряталась. Подумай, из чего она сделана.',who:'whirl',h:'Чужие вещи в слое',x:'Это слой <b>палеолита</b>. Всёзабудь подбросил сюда то, чего тогда быть не могло. Найди <b>все</b> чужие вещи.'}},
/* урок 2 */
stone(){const good=R([0,1]),cs=[['#a39c8e','#7d766a'],['#a9907a','#7f6751'],['#93a099','#6b7871']],nm={one:'Один скол мог появиться, когда камень упал. Человек бил много раз подряд.',crack:'Такую трещину может сделать мороз. Следов ударов по краю нет.',vein:'Это полосы самого камня, такие рождает природа.',plain:'Камень гладкий, его обкатала река.'};
const o=mixd([{k:'chop',ok:1},...Object.keys(nm).filter(k=>k!='plain'||good).slice(0,3).map(k=>({k,ok:0,why:nm[k]}))]).map((x,i)=>({...x,n:'Камень '+(i+1),svg:stoneI(x.k,N(0,1),R(cs))}));return{sk:'tool',t:'multi',pic:1,single:1,o,why:'Несколько сколов подряд идут по одному краю. Другой край гладкий, за него держались.',none:'Нажми на камень.',who:'man',h:'Который сделан руками?',x:'У реки лежат четыре камня. Один из них обработал человек. Найди его.'}},
tool:()=>sort('tool','tool',5,{bin:'tool',who:'man',h:'Чем работать?',x:'Дел на стоянке много. Подбери орудие для каждого.',why:'Острым краем рубят и режут, палкой копают, дубинкой отгоняют зверя.'}),
food:()=>sort('food','food',6,{bin:'food',who:'mammoth',h:'Откуда еда?',x:'Разложи дела. Осторожно: некоторые появились только тысячи лет спустя.',why:'Собирательство и охота вместе называются присваивающим хозяйством.'}),
foodB:()=>sort('food','food',5,{bin:'food',who:'giant',h:'Запасы у костра',x:'Великан перемешал все дела стоянки. Разложи их, и костёр разгорится.',why:'Люди брали у природы готовое. Сеять и пасти стада научились позже.'}),
people:()=>sort('people','people',4,{bin:'people',who:'man',h:'Кто здесь жил?',x:'Учёные дали древним людям имена. Прочитай описания и реши, о ком говорит находка.',why:'Человек умелый жил раньше. Человек прямоходящий освоил огонь и дошёл до Европы и Азии.'}),
peopleB:()=>({sk:'people',t:'order',who:'giant',h:'Кто появился раньше?',x:'Расставь древних людей <b>от самых ранних к поздним</b>.',items:[{n:'Человек умелый',s:'самые простые орудия',f:'жил больше двух миллионов лет назад'},{n:'Человек прямоходящий',s:'сберегал природный огонь',f:'появился после человека умелого и научился большему'},{n:'Неандерталец',s:'жил в пещере Тешикташ',f:'жил в Тешикташе между 100 и 40 тысячами лет до нашей эры'},{n:'Человек современного типа',s:'такой же, как мы',f:'появился позже остальных'}],from:'Раньше',to:'Позже',hint:(x,y)=>`${x.n} ${x.f}. ${y.n} ${y.f}.`,why:'Это порядок появления. Неандертальцы и люди современного типа какое-то время жили на Земле одновременно.'}),
faith:()=>sort('faith','faith',5,{bin:'faith',who:'man',h:'Во что верили',x:'Гром, болезни и удачу древние люди объясняли по-своему. Послушай их слова и узнай верование.',why:'Родня рода: тотемизм. Духи и души: анимизм. Вещь с особой силой: фетишизм.'}),
wall(){const a=take(['bison','deer','horse','goat'],2),nm={bison:'зубров',deer:'оленей',horse:'лошадей',goat:'козлов'},hunt=N(0,1),n=N(2,3),pics=mixd([...Array(n).fill(a[0]),a[1],...(hunt?['hunter']:['hand'])]);
return{sk:'read',t:'multi',one:1,wall:pics,o:mixd([o_(`Художник видел ${nm[a[0]]}`,1),hunt?o_('На зверей охотились с копьём',1):o_('Художник оставил рисунок руки',1),o_(`В племени было ${n==2?'двое':'трое'} людей`,0,'Сколько людей жило в племени, рисунок не говорит. Художник рисовал то, что его волновало.'),R([o_('Художник подписал своё имя',0,'Подписи нет: письменности тогда ещё не было.'),o_('Этих зверей держали в загоне',0,'Загона на рисунке нет. Звери дикие, на них охотились.')])]),why:'Рисунок показывает, каких зверей знали люди и как они жили.',who:'man',h:'Рисунки на стене',x:'Свет факела упал на стену пещеры. Выбери <b>всё</b>, что можно узнать по рисунку.'}},
teshik:()=>({sk:'read',t:'multi',one:1,f:['goat','horse','axe'],o:mixd([o_('Здесь жили люди',1),o_('Они охотились на горных козлов',1),R([o_('Они пасли коз в загоне',0,'Козы здесь горные, то есть дикие. Стада появились гораздо позже.'),o_('Они сеяли пшеницу',0,'Зерна среди находок нет. Сеять научились гораздо позже.')]),R([o_('Они оставили записи о своей жизни',0,'Записей нет: письменности ещё не было. О людях рассказывают только вещи и кости.'),o_('Они жили здесь всего одну зиму',0,'По этому списку находок время не узнать. Костей очень много.')])]),why:'Орудия говорят о людях, кости зверей об их добыче. Здесь нашли и останки неандертальца, ребёнка 8–9 лет.',who:'man',h:'Пещера Тешикташ',x:'В горах Байсуна нашли каменные орудия и много костей: горный козёл, олень, дикая лошадь. Выбери <b>все</b> верные выводы.'}),
ice(){const ok=[o_('Поддерживать огонь',1,'','fire'),o_('Укрыться в пещере',1,'','cave'),o_('Держаться вместе',1,'','together')],no=[o_('Подождать, пока лёд растает',0,'Лёд лежал тысячи лет. За одну жизнь его не переждать.','wait'),o_('Посеять пшеницу',0,'Земля промёрзла, да и сеять ещё не умели.','wheat'),o_('Построить дом из кирпича',0,'Кирпич ещё не умели делать, до него очень далеко.','house'),o_('Уйти одному',0,'Одному не добыть еду и не отогнать хищника. Сила была в том, чтобы держаться вместе.','alone')];return{sk:'ice',t:'multi',pic:1,o:mixd([...ok,...take(no,3)]),why:'Огонь грел, пещера закрывала от ветра, вместе было легче добыть еду и защититься.',none:'Нажми на то, что поможет.',more:'Выбранное верно, но поможет что-то ещё.',who:'giant',h:'Великое оледенение',x:'Ледник ползёт всё ближе. Что <b>на самом деле</b> помогало древним людям? Выбери <b>всё</b> верное.'}}};
const boss=(g,n)=>()=>({...g(),boss:n});
const LESSON1=[
()=>({t:'say',who:'turtle',h:'Ветер открыл город',x:'Ночью буря сдвинула песок, и показались стены. Черепаха-археолог зовёт кота на раскопки. Поможешь им?',btn:'Взять лопатку'}),
()=>({t:'dig',f:[R(['iron','coin','glass']),'copper',R(['axe','scraper'])],who:'turtle',h:'Первый раскоп',x:'В земле спрятаны три вещи. Снимай грунт сверху вниз, нажимая на клетки.'}),
()=>{const p=potOrder(3,false,{who:'turtle',h:'Кто пролежал дольше?',x:'Земля копится год за годом и ложится сверху. Расставь кувшины <b>от самого древнего к самому позднему</b>.'});delete p.sk;return p},
()=>{const p=sort('src','src0',5,{bin:'src',who:'turtle',h:'Два сундука',x:'Всё, что рассказывает о прошлом, называют <b>источником</b>. Разложи находки по сундукам.',why:'Вещи и записи дополняют друг друга.'});delete p.sk;return p},
()=>({t:'rule1',who:'turtle'}),
G.layer,G.who,G.src,G.word,G.ages,G.claim,
()=>({t:'say',who:'whirl',h:'Налетел Всёзабудь!',x:'Песчаный вихрь крадёт память о прошлом и путает века. Три верных ответа его успокоят.',btn:'Не отдадим!'}),
boss(G.extra,3),boss(G.word2,2),boss(G.layerRev,1),
()=>({t:'end',who:'whirl'})];
const LESSON2=[
()=>({t:'say',who:'man',h:'Кот в каменном веке',x:'Песочные часы перевернулись, и кота унесло в далёкое прошлое. Магазинов нет, холодает. Местный житель готов научить тебя всему.',btn:'Учиться'}),
()=>({t:'chip',who:'man',h:'Первое орудие',x:'Возьми речную гальку и сделай <b>чоппер</b>: оббей один край, чтобы он стал острым. За другой край ты держишь камень.'}),
()=>{const p=G.tool();delete p.sk;return p},
()=>{const g=take([o_('Ягоды',1,'','berry'),o_('Орехи',1,'','nut'),o_('Корень',1,'','root'),o_('Дикий олень',1,'','deer'),o_('Яйца из гнезда',1,'','egg')],4),b=take([o_('Лепёшка',0,'Лепёшке нужны мука и поле, а сеять ещё не умели.','bread'),o_('Сыр',0,'Сыру нужно молоко домашних животных, а их ещё не было.','cheese'),o_('Молоко',0,'Домашних коров и коз ещё не было.','milk')],2);return{t:'multi',pic:1,o:mixd([...g,...b]),why:'Всё это выросло или выжило само. Человек только взял готовое.',none:'Нажми на еду.',more:'Природа даёт что-то ещё.',who:'mammoth',h:'Ужин в каменном веке',x:'Мамонтёнок тоже голоден. Выбери <b>всё</b>, что можно добыть у природы готовым.'}},
()=>({t:'rule2',who:'man'}),
G.food,G.stone,G.people,G.faith,G.wall,G.teshik,
()=>({t:'say',who:'giant',h:'Идёт Ледяной великан!',x:'Началось Великое оледенение. Разожги три костра верными ответами, и великан отступит.',btn:'К кострам'}),
boss(G.ice,3),boss(G.foodB,2),boss(G.peopleB,1),
()=>({t:'end',who:'giant'})];
const POOL={layer:[G.layer,G.layerRev],src:[G.src],who:[G.who],word:[G.word,G.word2],ages:[G.ages,G.extra],claim:[G.claim],tool:[G.stone,G.tool],food:[G.food],people:[G.people,G.peopleB],faith:[G.faith],read:[G.wall,G.teshik],ice:[G.ice]};
const L=[
{n:INFO.les[0],d:'Как узнают о прошлом',st:LESSON1,sk:INFO.sk[0],hp:n=>'Чтобы вихрь утих, осталось: '+pl(n,'ответ','ответа','ответов'),end:['Память спасена!','Всёзабудь утих и превратился в лёгкий ветерок.']},
{n:INFO.les[1],d:'Как жили древнейшие люди',st:LESSON2,sk:INFO.sk[1],hp:n=>'Осталось разжечь: '+pl(n,'костёр','костра','костров'),end:['Костры горят!','Ледяной великан подтаял и отступил, стоянка в тепле.']}];
const SOON=[['Большая семья','Родовое общество'],['Камень встречает медь','Энеолит и бронзовый век']];

/* ---------- состояние ---------- */
const KEY='atlas-hist';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T,train=null,first=true,ti=0;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false};
const list=()=>train||LESSON, idx=()=>train?ti:S.i;
const open=n=>{train=null;A.c=n;if(n<0){save();return home()}th=n;S=A.L[n];LESSON=L[n].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;save();show()};
function home(){th=0;T=null;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'turtle',happy:true,n:0});$('panel').scrollTop=0;
$('in').innerHTML='<h2>Глава «Первые люди»</h2>'+L.map((l,i)=>{const p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден, с первой попытки ${e[0]} из ${e[1]}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520);open(+e.dataset.l)})}
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){T=list()[idx()]();first=true;$('dots').innerHTML=list().map((_,i)=>`<i class="${i<=idx()?'on':''}"></i>`).join('');
$('scene').className=/sort|order|multi|word|chip|dig/.test(T.t)?'sm':'';scene({who:T.who,happy:T.t=='end',n:T.boss||(T.t=='end'&&th?1:0)});$('panel').scrollTop=0;
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>${T.boss?`<p class="known">${L[A.c].hp(T.boss)}</p>`:''}`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
function fb(ok,head,txt){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?Zvuk.yes():Zvuk.no();if(ok)$('fb').append(btn('Дальше',next));$('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
const win=txt=>{mark(true);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt)};
const lose=(h,txt)=>{mark(false);fb(false,h,txt)};
const quiet=()=>{$('fb').innerHTML=''};
const all=(q,fn)=>$('w').querySelectorAll(q).forEach(fn);
const NAME={iron:'Железный нож',coin:'Монета',glass:'Стеклянная бусина',copper:'Медный нож',axe:'Каменное рубило',scraper:'Каменный скребок'};

const UI={
say(){$('w').append(btn(T.btn,next))},

/* раскоп: слой снимают только сверху вниз */
dig(){const col=T.f.map(()=>N(0,3)),op=new Set();T.col=col;let n=0;const id=(r,k)=>r*4+k;
const draw=(hot=-1)=>{$('w').innerHTML=`<div class="pit">${[0,1,2].map(r=>[0,1,2,3].map(k=>{const o=op.has(id(r,k)),f=o&&col[r]==k;return`<button data-g="${id(r,k)}" ${o?'disabled':''} aria-label="Слой ${r+1}, место ${k+1}${f?': '+NAME[T.f[r]]:o?': пусто':''}" style="background:${o?'#3f2712':SOIL[r]}">${f?`<span class="${hot==id(r,k)?'popi':''}">${ic(T.f[r])}</span>`:o?'':`<svg class="ic" viewBox="0 0 60 60" aria-hidden="true" fill="#fff" opacity=".22"><circle cx="${14+k*7}" cy="18" r="4"/><circle cx="42" cy="${30+r*5}" r="5"/><circle cx="20" cy="44" r="3"/></svg>`}</button>`}).join('')).join('')}</div>`;
all('[data-g]',e=>e.onclick=()=>{const g=+e.dataset.g,r=g/4|0,k=g%4;if(r&&!op.has(g-4))return fb(false,'Сначала верхний слой','Если копать сразу вглубь, земля осыплется и слои перепутаются.');
op.add(g);quiet();const hit=col[r]==k;if(hit){n++;Zvuk.tune([523,659+60*n])}else{Zvuk.splash();beep(230+30*r)}draw(g);add(`<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet"><g fill="${SOIL[r]}">${[0,1,2,3,4,5].map(i=>`<circle class="bit" style="--dx:${N(-60,60)}px;--dy:${N(-70,-20)}px" cx="${180+i*8}" cy="226" r="${N(3,6)}"/>`).join('')}</g></svg>`,650);
if(n==3){all('[data-g]',b=>b.disabled=true);win(`Сверху ${NAME[T.f[0]].toLowerCase()}, ниже ${NAME[T.f[1]].toLowerCase()}, глубже всего ${NAME[T.f[2]].toLowerCase()}. Подумай, какая из этих вещей попала в землю первой.`)}})};draw()},

/* расставить по порядку */
order(){const n=T.items.length;let sh;do sh=mixd([...T.items.keys()]);while(sh.every((x,i)=>x==i));let p=[],done=false;
const cell=x=>(x.i?ic(x.i):'')+`<div>${x.n}${x.s?`<span>${x.s}</span>`:''}</div>`;
const draw=()=>{if(T.lay){$('w').innerHTML=`<div class="lay">${T.lay.map((k,i)=>{const j=T.items.findIndex(x=>x.i==k),on=p.includes(j);return`<div style="background:${SOIL[i]};padding-left:${8+(i*37+13)%60}%"><button data-k="${j}" ${on||done?'disabled':''} aria-label="${PN[k]}, слой ${i+1} сверху">${ic(k)}</button></div>`}).join('')}</div><div class="ends"><span>${T.from}</span><span>${T.to}</span></div><div class="line row" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${T.items.map((_,i)=>{const x=T.items[p[i]];return`<button data-s="${i}" class="${x?'full':''}" ${done||!x?'disabled':''} aria-label="Место ${i+1}: ${x?x.n+', убрать':'пусто'}">${x?ic(x.i):`<i>${i+1}</i>`}</button>`}).join('')}</div>${p.length?'':'<p class="cnt">Нажимай на кувшины в земле.</p>'}`}
else $('w').innerHTML=`<div class="ends"><span>1. ${T.from}</span></div><div class="line">${T.items.map((_,i)=>{const x=T.items[p[i]];return`<button data-s="${i}" class="${x?'full':''}" ${done||!x?'disabled':''} aria-label="Место ${i+1}: ${x?x.n+', убрать':'пусто'}"><i>${i+1}</i>${x?(x.i?ic(x.i):'')+x.n:`<em>${i==n-1?T.to.toLowerCase():''}</em>`}</button>`}).join('')}</div>`+(done?'':`<div class="toks">${sh.filter(k=>!p.includes(k)).map(k=>`<button class="lt" data-k="${k}">${cell(T.items[k])}</button>`).join('')}</div>`);
all('[data-s]',e=>e.onclick=()=>{p.splice(+e.dataset.s,1);beep(300);quiet();draw()});
all('[data-k]',e=>e.onclick=()=>{p.push(+e.dataset.k);beep(360+70*p.length);quiet();draw()});
if(!done&&p.length==n)$('w').append(btn('Проверить',()=>{const j=p.findIndex((x,i)=>x!=i);
if(j<0){done=true;draw();return win(T.why)}
if(p.every((x,i)=>x==n-1-i))return lose('Порядок обратный',`Все стоят верно, только наоборот. Первое место здесь для того, кто ${T.from=='Раньше'?'появился раньше всех':T.from.toLowerCase()}.`);
lose('Почти',T.hint(T.items[p[j]],T.items[j]))}))};draw()},

/* разложить карточки: ошибочная вернётся в конце ещё раз */
sort(){const q=[...T.cards.keys()],back=new Set();let done=0,off=[];const total=()=>done+q.length;
const draw=(cl='turn')=>{if(!q.length){$('w').innerHTML='';return win(T.why)}const x=T.cards[q[0]];
$('w').innerHTML=`<p class="cnt">Карточка ${done+1} из ${total()}</p><div class="card ${cl}" data-card="${q[0]}">${x.i?ic(x.i):''}<span>${x.x}</span></div><div class="bins">${T.bins.map(([n,s],i)=>`<button data-b="${i}" style="--c:${BC[i]}" ${off.includes(i)?'disabled':''}><b>${n}</b><span>${s}</span></button>`).join('')}</div>`;
all('[data-b]',e=>e.onclick=()=>{const b=+e.dataset.b,k=q[0];if(b==x.b){q.shift();done++;if(off.length&&!back.has(k)){back.add(k);q.push(k)}off=[];beep(480+40*done);quiet();return draw()}
off.push(b);lose(`${T.bins[b][0]}? Посмотри ещё раз`,x.why);const s=$('panel').scrollTop;draw('shake');$('panel').scrollTop=s})};draw()},

/* выбрать всё верное */
multi(){const sel=new Set();const pre=T.wall?`<div class="wall">${T.wall.map(an).join('')}</div>`:T.f?`<div class="finds">${T.f.map(ic).join('')}</div>`:'';
$('w').innerHTML=pre+`<div class="opts ${T.pic?'pic':'one'}">${T.o.map((o,i)=>`<button data-o="${i}" aria-pressed="false">${o.svg||(o.i?ic(o.i):'')}<span>${o.n}</span></button>`).join('')}</div>`;
all('[data-o]',e=>e.onclick=()=>{const i=+e.dataset.o;if(T.single&&!sel.has(i)){sel.clear();all('[data-o]',b=>{b.classList.remove('sel');b.setAttribute('aria-pressed','false')})}sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle('sel',sel.has(i));e.setAttribute('aria-pressed',sel.has(i));beep(440);quiet()});
const b=btn('Проверить',()=>{if(!sel.size)return fb(false,'Пока ничего не выбрано',T.none||'Нажми на верные выводы.');const bad=[...sel].map(i=>T.o[i]).find(o=>!o.ok);
if(bad)return lose(T.single?'Этот сделала природа':`«${bad.n}»? Проверим`,bad.why);
if(T.o.some((o,i)=>o.ok&&!sel.has(i)))return lose('Есть ещё',T.more||'Выбранное верно, но можно доказать и другое.');
b.remove();all('button',x=>x.disabled=true);win(T.why)});$('w').append(b)},

/* собрать название века */
word(){let p=[null,null],at=0,done=false;const tk=mixd([...Object.keys(ROOT),'лит']);
const draw=()=>{$('w').innerHTML=`<div class="word">${[0,1].map(i=>`<button data-s="${i}" ${done?'disabled':''} aria-label="Часть ${i+1}" style="${!done&&at==i?'background:#e4f5fa':''}">${p[i]||'?'}</button>`).join('')}</div>`+(done?'':`<div class="toks">${tk.map(k=>`<button data-k="${k}"><div>${k}${T.easy?`<span>${k=='лит'?'камень':ROOT[k]}</span>`:''}</div></button>`).join('')}</div>`);
all('[data-s]',e=>e.onclick=()=>{at=+e.dataset.s;draw()});all('[data-k]',e=>e.onclick=()=>{p[at]=e.dataset.k;at=1-at;beep(420);quiet();draw()});
if(!done)$('w').append(btn('Проверить',()=>{const [a,b]=p;if(!a||!b)return fb(false,'Нужны две части','Нажми на слово, и оно встанет на место.');
if(a==T.a.k&&b=='лит'){done=true;draw();return win(`${T.a.n} значит ${T.a.s} век. ${T.a.k=='энео'?'«Энео» — медь':`«${T.a.k[0].toUpperCase()+T.a.k.slice(1)}» — ${ROOT[T.a.k]}`}, «лит» — камень.`)}
if(b==T.a.k&&a=='лит')return lose('Части поменялись местами','Слова выбраны верно. «Лит», то есть камень, стоит в конце.');
if(b!='лит'&&a!='лит')return lose('А где камень?','Речь о каменном веке, значит, в названии есть «лит» — камень.');
const w=a=='лит'?b:a;if(w=='лит')return lose('Два камня','«Лит» нужен один раз, в конце. Впереди должно стоять слово, которое отличает этот век.');
lose('Другой век',`«${w[0].toUpperCase()+w.slice(1)}» значит «${ROOT[w]}». Перечитай ${T.easy?'запись учёного':'подсказку'}.`)}))};draw()},

/* сделать чоппер: удары только по одному краю */
chip(){const PT2=[[262,42,1],[304,84,1],[292,144,1],[238,176,1],[50,70,0],[62,150,0]],hit=new Set();
const draw=(bits)=>{const cut=[['M225 6L262 14L250 50L214 44Z','#d8d2c4'],['M262 14L318 66L306 100L262 88L250 50Z','#c4bdad'],['M318 92L312 150L280 158L258 126L262 88Z','#d8d2c4'],['M300 158L246 204L206 190L222 150L262 136Z','#b5ad9c']];
$('w').innerHTML=`<div class="stone"><svg viewBox="0 0 330 230" aria-hidden="true"><path d="M30 130q-24-84 70-112q106-26 172 20q56 46 30 108q-34 62-136 68q-114 2-136-84z" fill="#a39c8e"/><path d="M302 146q-34 62-136 68q-70 2-108-32q130 26 190-40q38-46 24-104q56 46 30 108z" fill="#7d766a"/><path d="M58 86q18-38 62-48" stroke="#d8d2c4" stroke-width="10" stroke-linecap="round" fill="none"/>${cut.map(([d,c2],i)=>hit.has(i)?`<path d="${d}" fill="${c2}"/><path d="${d}" fill="none" stroke="#5f594e" stroke-width="3" stroke-linejoin="round"/>`:'').join('')}${bits!=null?[0,1,2,3,4].map(()=>`<path class="bit" style="--dx:${N(10,70)}px;--dy:${N(-60,60)}px" d="M${PT2[bits][0]} ${PT2[bits][1]}l14 6-10 10z" fill="#d8d2c4"/>`).join(''):''}</svg>${PT2.map(([x,y],i)=>hit.has(i)||hit.size==4?'':`<button data-h="${i}" aria-label="${i<4?'Ударить по правому краю':'Ударить по левому краю'}, место ${i%4+1}" style="left:${x/3.3}%;top:${y/2.3}%">✦</button>`).join('')}</div><p class="cnt" style="text-align:center">Нажимай на звёздочки, чтобы ударить. Сколов: ${hit.size}</p>`;
all('[data-h]',e=>e.onclick=()=>{const i=+e.dataset.h;if(!PT2[i][2])return hit.size?fb(false,'Стой, здесь рука!','Ты уже оббиваешь правый край. Если заострить оба, камень порежет ладонь.'):fb(false,'Начни справа','Левый край округлый и удобно лежит в ладони. Оставим его гладким.');
hit.add(i);Zvuk.knock();quiet();draw(i);if(hit.size==4)win('Чоппер готов: справа острый край, слева гладкий, его держит рука.')})};draw()},

rule1(){let k=0;const X=[['iron','Наверху железный нож. Он попал в землю позже всех.'],['copper','Ниже медный нож. Он старше железного.'],['axe','Глубже всех каменное рубило. Оно самое древнее.']];
const d=()=>{$('w').innerHTML=`<h2>Секрет раскопа</h2><p><b>Чем глубже нетронутый слой, тем он древнее.</b></p><div class="lay">${X.map((x,i)=>`<div style="background:${SOIL[i]};justify-content:center">${i<=k?`<span class="${i==k?'popi':''}">${ic(x[0])}</span>`:''}</div>`).join('')}</div><p>${X[k][1]}</p>`;
$('w').append(btn(k<2?'Копнуть глубже':'Посмотреть снова',()=>{k=(k+1)%3;beep(420-70*k);d()},'alt'),btn('Понятно, за работу',next))};d()},

rule2(){let k=0;const X=[['Собирательство',['berry','nut','root'],'Нашли и собрали то, что выросло само.'],['Охота',['deer','goat','horse'],'Выследили и добыли дикого зверя.'],['А этого ещё не было',['wheat','bread','milk'],'Сеять, печь хлеб и держать скот научились намного позже.']];
const d=()=>{$('w').innerHTML=`<h2>Секрет древней еды</h2><p><b>Первые люди брали у природы готовое.</b> Это называют присваивающим хозяйством.</p><div class="finds popi">${X[k][1].map(ic).join('')}</div><p><b>${X[k][0]}.</b> ${X[k][2]}</p>`;
$('w').append(btn('Показать другое',()=>{k=(k+1)%3;beep(380+90*k);d()},'alt'),btn('Понятно, к делу',next))};d()},

end(){const l=L[A.c];if(!S.d){S.d=1;save()}const e=l.sk.map(k=>[k,SK[k],...(S.s[k]||[0,0])]),ok=e.reduce((s,x)=>s+x[2],0),al=e.reduce((s,x)=>s+x[3],0),weak=e.filter(x=>x[3]&&x[2]<x[3]).sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0];
Zvuk.win();party(26);$('w').innerHTML=`<h2>${l.end[0]}</h2><p>${l.end[1]} С первой попытки решено ${ok} из ${al}.</p><div class="res">${e.map(x=>`<span>${x[1]}</span><b>${x[2]} из ${x[3]}</b><div><i style="width:${x[3]?x[2]/x[3]*100:0}%"></i></div>`).join('')}</div><p>${weak?`Стоит потренировать: <b>${weak[1].toLowerCase()}</b>.`:'Все умения на месте. Можно пройти ещё раз, находки будут другие.'}</p>`;
if(weak)$('w').append(btn('Потренировать',()=>{const p=POOL[weak[0]];train=[0,1,2].map(i=>p[i%p.length]);S.s[weak[0]]=[0,0];ti=0;save();show()}));
$('w').append(btn('На карту',()=>open(-1),weak?'alt':''),btn('Пройти заново',()=>{S=A.L[A.c]={i:0,s:{},d:1};save();show()},'alt'))}};

Zvuk.button($('snd'));
$('map').onclick=()=>{beep(520);A.c<0?opt.exit():open(-1)};
const good=p=>p&&p.s&&p.i>=0;
let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
o??=opt.data;if(o&&o.L)L.forEach((l,i)=>{const p=o.L[i];if(good(p)&&p.i<l.st.length)A.L[i]=p});
const go=opt.go=='last'?o&&o.c:opt.go;open(L[go]?go:-1);
window.__t=()=>T;
return()=>A
};
let get=()=>null;
Miry.hist={info:INFO,mount(root,opt){root.innerHTML=HTML;get=run(opt||{})},unmount(){delete window.__t},data:()=>get()};
}
