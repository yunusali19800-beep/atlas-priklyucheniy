/* Мир английского «Бюро путешествий». Загружается из index.html при входе на остров.
   Уроки по учебнику Guess What! 6: Seasons and weather (с. 6–7 и 8), Camping (с. 16–18), Talent show (с. 26–28). Фразы и рисунки свои.
   Ключ прогресса atlas-eng, порядок уроков и умений не менять: он записан в кодах переноса. */
{
/* ---------- готовые записи голоса ----------
   Сейчас читает голос телефона. Чтобы включить записи, впиши сюда: 'фраза':'путь к файлу',
   например 'storm':'eng/storm.mp3'. Уроки менять не нужно. Полный список фраз: Miry.eng.frazy().
   Если записи нет или она не открылась, фразу прочтёт голос телефона, а без него появится текст. */
const ZAPISI={};

const Golos=(()=>{
const sy=window.speechSynthesis;let v=null,run=0,au=null,keep=null;
const ODD=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|ralph|junior|kathy|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy/i;
const score=x=>(/en[-_]US/i.test(x.lang)?4:/en[-_]GB/i.test(x.lang)?2:0)+(x.localService?2:0)+(/natural|enhanced|premium|samantha|google/i.test(x.name)?1:0)-(ODD.test(x.name)?9:0);
const find=()=>{try{v=(sy?.getVoices()||[]).filter(x=>/^en([-_]|$)/i.test(x.lang)).sort((a,b)=>score(b)-score(a))[0]||null}catch{v=null}};
find();try{sy?.addEventListener?.('voiceschanged',find)}catch{}
const stop=()=>{run++;try{au?.pause();sy?.cancel()}catch{}au=null};
const synth=(t,slow)=>new Promise((ok,no)=>{if(!v)return no();const u=new SpeechSynthesisUtterance(t);keep=u;u.voice=v;u.lang=v.lang;u.rate=slow?.55:.85;
const w=setTimeout(no,4000);u.onstart=()=>clearTimeout(w);u.onend=()=>{clearTimeout(w);ok()};u.onerror=e=>{clearTimeout(w);/interrupted|canceled/.test(e.error)?ok():no()};try{sy.resume?.();sy.speak(u)}catch{clearTimeout(w);no()}});
const rec=(t,slow)=>new Promise((ok,no)=>{const a=au=new Audio(ZAPISI[t]);a.playbackRate=slow?.7:1;a.onended=ok;a.onerror=no;a.play().catch(no)});
return{stop,
can:l=>{if(!v)find();return Zvuk.on&&[].concat(l).every(t=>ZAPISI[t]||v)},
/* читает фразы подряд; fail зовётся, если услышать не получилось */
async say(l,{slow,fail}={}){stop();const me=run;if(!Zvuk.on)return fail?.();if(!v)find();
for(const t of [].concat(l)){try{ZAPISI[t]?await rec(t,slow).catch(()=>me==run&&synth(t,slow)):await synth(t,slow)}catch{if(me==run)fail?.();return}if(me!=run)return}}}})();

const HTML=`<style>
#app{height:100%;display:flex;flex-direction:column}
#top{display:flex;align-items:center;gap:12px;padding:8px 16px;color:#fff;background:#0d4d55}
#top h1{flex:1;font-size:18px;line-height:1.1;margin:0;font-weight:800}
#dots{flex:1;display:flex;gap:4px}#dots i{flex:1;height:8px;border-radius:4px;background:#2b7d86}#dots i.on{background:var(--gold)}
.tb{background:#2b7d86;color:#fff;border-radius:12px;height:44px;padding:0 12px;font-size:14px;font-weight:500}
#main{flex:1;min-height:0;display:flex;flex-direction:column}
#scene{position:relative;height:clamp(150px,31vh,300px);flex:none;overflow:hidden}#scene.sm{height:clamp(96px,19vh,220px)}
#scene svg{overflow:visible;display:block;width:100%;height:100%}#scene svg.wx,.wx{overflow:hidden!important;display:block}
.fx{position:absolute;inset:0;pointer-events:none}.fx i{position:absolute;top:-14px;width:10px;height:14px;border-radius:3px;animation:conf 1.5s forwards ease-in}
@keyframes conf{to{transform:translate(var(--dx),320px) rotate(var(--r));opacity:.2}}
.live{animation:live 3.4s infinite ease-in-out;transform-origin:50% 232px;transform-box:view-box}.l2{animation-duration:2.7s;animation-delay:-1s}@keyframes live{50%{transform:scaleY(1.025)}}
.hop{animation:hop .5s 4}@keyframes hop{50%{transform:translateY(-7px)}}
.turn{animation:turn .28s}@keyframes turn{from{transform:translateX(26px);opacity:0}}
.e-rain{animation:e-rain .7s infinite linear}@keyframes e-rain{to{transform:translate(-5px,20px)}}
.e-fall{animation:e-fall 3s infinite linear}@keyframes e-fall{0%{transform:translate(0,-6px);opacity:0}20%{opacity:1}100%{transform:translate(-9px,42px);opacity:0}}
.e-bolt{animation:e-bolt 2.2s infinite}@keyframes e-bolt{0%,62%,72%,100%{opacity:1}66%,78%{opacity:.25}}
.e-bend{animation:e-bend .8s infinite ease-in-out;transform-origin:50% 100%;transform-box:fill-box}@keyframes e-bend{50%{transform:skewX(-7deg)}}
.e-wave{animation:e-wave 2.4s infinite ease-in-out}@keyframes e-wave{50%{transform:translateX(5px)}}
.e-fire{animation:e-fire .5s infinite;transform-origin:50% 100%;transform-box:fill-box}@keyframes e-fire{50%{transform:scale(.9,1.12)}}
.e-in{animation:e-in .35s;transform-origin:50% 50%;transform-box:fill-box}@keyframes e-in{from{transform:scale(.6);opacity:0}}
#panel{flex:1;min-height:0;overflow:auto;background:var(--paper);border-radius:22px 22px 0 0;padding:18px 16px 24px}
#in{max-width:560px;margin:auto}
@media(min-width:820px){#main{flex-direction:row}#scene,#scene.sm{height:100%;width:50%}#panel{border-radius:0;padding:36px 32px}}
@media (prefers-reduced-motion:reduce){.fx{display:none}}
h2{font-size:clamp(23px,6vw,30px);line-height:1.12;margin:0 0 8px;font-weight:800}
p{margin:0 0 12px}
.go{display:block;width:100%;min-height:54px;border-radius:16px;background:var(--red);color:#fff;font-weight:700;font-size:19px;box-shadow:0 4px 0 #9d1a3b;margin-top:14px}
.go:active{transform:translateY(3px);box-shadow:0 1px 0 #9d1a3b}.go:disabled{background:#d9cdb6;color:#6b6250;box-shadow:none;transform:none;cursor:default}
.go.alt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line)}
.fb{border-radius:14px;padding:12px 14px;margin-top:12px;background:#ffe9b8}.fb.ok{background:#cfeef6}.fb>b:first-child{display:block;font-size:18px}
.known{font-weight:700;padding:7px 12px;background:#efe4cf;border-radius:10px;display:inline-block;font-size:16px}
.stop{display:grid;grid-template-columns:52px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;background:none;padding:10px 0;position:relative}
.stop+.stop::before{content:"";position:absolute;left:23px;top:-15px;height:30px;border-left:6px dotted var(--gold)}
.stop>i{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:22px;background:var(--red);color:#fff;z-index:1}
.stop.done>i{background:var(--blue)}.stop:disabled{cursor:default}.stop:disabled>i{background:#d9cdb6;color:#6b6250}
.stop b{display:block;font-size:19px}.stop span{font-size:15px;color:#4d5f64}
.res{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;margin:12px 0}
.res div{grid-column:1/-1;height:12px;border-radius:6px;background:#eadfca;overflow:hidden;margin-bottom:8px}.res div i{display:block;height:100%;background:var(--blue)}.res b{font-weight:700;white-space:nowrap}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.cards.c3{grid-template-columns:repeat(3,minmax(0,1fr))}.cards.c5{grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.cards button{background:#fff;border-radius:16px;padding:6px;box-shadow:inset 0 0 0 2px var(--line);line-height:1.2}
.cards button svg{width:100%;height:auto;border-radius:11px;pointer-events:none}
.cards button b{display:block;font-size:17px;margin-top:5px;overflow-wrap:anywhere}.cards.c3 button b{font-size:15px}
.cards button span{display:block;font-size:14px;color:#4d5f64;min-height:17px}
.cards button.sel{box-shadow:inset 0 0 0 4px var(--blue);background:#e4f5fa}.cards button.seen{background:#e4f5fa;box-shadow:inset 0 0 0 2px var(--blue)}.cards button:disabled{opacity:.35;cursor:default}
.gear svg{max-height:92px}
.voice{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.voice button{min-height:48px;border-radius:14px;background:#1d7f9f;color:#fff;font-weight:700;font-size:16px;padding:0 14px;display:flex;align-items:center;gap:8px}
.voice button.lo{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line);font-weight:500}.voice svg,.sp svg{width:24px;height:24px;flex:none}
.note{font-size:15px;color:#4d5f64;margin:0 0 8px}
.eng{font-size:21px;line-height:1.35;font-weight:700;background:#fff;border-radius:14px;padding:10px 14px;box-shadow:inset 0 0 0 2px var(--line);margin:0 0 12px}
.opts{display:grid;gap:10px}.opts button{font-size:18px;font-weight:500;min-height:54px;padding:8px 14px;text-align:left;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 2px var(--line);line-height:1.25}
.opts button:disabled{cursor:default}.opts button.good{background:#cfeef6;box-shadow:inset 0 0 0 4px var(--blue)}
.photo{background:#fff;padding:8px 8px 10px;border-radius:8px;box-shadow:0 2px 8px #0003;width:min(210px,62%);margin:0 auto 14px;transform:rotate(-1.500deg)}.photo svg{width:100%;height:auto;border-radius:4px}
.line{min-height:62px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 3px var(--blue);padding:8px;display:flex;flex-wrap:wrap;gap:7px;align-content:center;margin-bottom:12px}
.bank{display:flex;flex-wrap:wrap;gap:8px;min-height:50px}
.tile{min-height:46px;border-radius:12px;background:#1d7f9f;color:#fff;font-size:19px;font-weight:700;padding:4px 13px}.bank .tile{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 2px var(--line),0 2px 0 var(--line)}
.end{font-size:30px;font-weight:800;align-self:center;padding:0 4px}
.bill{display:grid;grid-template-columns:minmax(0,1fr) 84px;gap:10px;align-items:center;background:#fff;border-radius:16px;padding:9px 10px;margin-bottom:9px;box-shadow:inset 0 0 0 2px var(--line)}
.bill.bad{box-shadow:inset 0 0 0 3px #e9a100}.bill p{margin:0;font-size:17px;line-height:1.3}.bill small{font-size:14px;color:#4d5f64;font-weight:500}
.sp{background:none;padding:2px 6px 2px 0;color:#1d7f9f;vertical-align:middle;min-height:32px;min-width:38px}
.slot{width:84px;height:63px;border-radius:12px;background:#efe4cf;padding:0;font-size:26px;font-weight:800;overflow:hidden}.slot.at{box-shadow:0 0 0 4px var(--blue)}.slot svg{width:100%;height:100%}
.spots{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin:12px 0 0}
.spots button{background:#efe4cf;border-radius:16px;min-height:112px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:4px}
.spots button.on{box-shadow:0 0 0 4px var(--blue)}.spots .pl{height:54px;width:54px}.spots .got{display:flex;flex-wrap:wrap;justify-content:center;gap:2px;min-height:40px}.spots .got svg{width:38px;height:38px}
.spots.ord button{min-height:104px;justify-content:flex-end}.spots.ord .got{width:100%;align-items:end;min-height:44px}.spots.ord .got svg{width:auto;height:50px;max-width:100%;border-radius:8px}.spots.ord .got svg.wx{width:66px}
.heads button svg{height:54px;width:auto;margin:auto;display:block}
.gap{display:inline-block;min-width:74px;text-align:center;border-radius:9px;background:#e4f5fa;box-shadow:inset 0 0 0 2px var(--blue);color:#1d7f9f}
.half{background:#fff;border-radius:16px;padding:9px 12px;margin-bottom:9px;box-shadow:inset 0 0 0 2px var(--line)}.half.bad{box-shadow:inset 0 0 0 3px #e9a100}.half b{white-space:normal;font-size:17px;display:block;margin-bottom:5px}.half button{width:100%;min-height:46px;border-radius:12px;background:#efe4cf;text-align:left;padding:6px 12px;font-size:17px;line-height:1.25}.half button.at{box-shadow:inset 0 0 0 3px var(--blue);background:#e4f5fa}.half+.opts{margin-top:12px}
.board{background:#33203f;color:#fff;border-radius:16px;padding:9px 12px;margin-bottom:12px}.board>b{display:block;font-size:16px;color:#ffc438;margin-bottom:2px}.board>div{display:grid;grid-template-columns:38px 70px minmax(0,1fr);gap:8px;align-items:center;padding:3px 6px;border-radius:10px}.board>div.me{background:#7a4a8c}.board>div>svg{width:36px;height:36px}.board span{font-weight:700;font-size:16px}.board i{display:flex;gap:2px}.board i svg{width:22px;height:22px;fill:#ffc438}
.hl{color:var(--red)}
.swap{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0 12px}.swap .tile{display:grid;place-items:center;background:#1d7f9f}.swap .hot{background:var(--red)}
</style>
<div id="app"><div id="top"><button id="map" class="tb">Атлас</button><h1 id="ttl">Бюро путешествий</h1><div id="dots" aria-hidden="true"></div><button id="snd" class="z-btn"></button></div>
<div id="main"><div id="scene" aria-hidden="true"></div>
<div id="panel"><div id="in" aria-live="polite"><h2>Бюро путешествий</h2><p>Открываем дверь…</p></div></div></div></div>`;

/* ---------- картинки погоды 120×90 ---------- */
const sun=(x,y,r=10)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc438"/><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="#ffc438" opacity=".3"/>`;
const cloud=(x,y,c,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-26 8q-10 0-9-9q2-8 11-7q4-13 18-11q12 1 14 10q8-4 15 1q10 0 9 9q-1 7-10 7z" fill="${c}"/>`;
const rain=(n,c='#e8f6ff',y=34)=>`<g class="e-rain" stroke="${c}" stroke-width="2" stroke-linecap="round">${Array.from({length:n},(_,i)=>`<path d="M${(i*31+9)%124} ${y-14+(i*17)%56}l-3 9"/>`).join('')}</g>`;
const house=(x,y,c='#d92b57')=>`<path d="M${x} ${y}h24v26h-24z" fill="#fff1cf"/><path d="M${x-4} ${y}l16-15 16 15z" fill="${c}"/><path d="M${x+8} ${y+6}h8v8h-8z" fill="#2f7f9c"/>`;
const palm=(x,y,k='')=>`<g class="${k}"><path d="M${x} ${y}q-4-20 3-34" fill="none" stroke="#7a4326" stroke-width="4"/><g fill="#2f8f52"><path d="M${x+3} ${y-34}q-16-8-21 6q12-4 21-6zM${x+3} ${y-34}q-6-14-18-9q8 6 18 9zM${x+3} ${y-34}q4-14 17-10q-6 8-17 10zM${x+3} ${y-34}q15-4 19 9q-10-4-19-9z"/></g></g>`;
const tree=(x,y,c,d)=>`<path d="M${x-3} ${y}v-24h6v24z" fill="#7a4326"/><circle cx="${x}" cy="${y-32}" r="17" fill="${c}"/><circle cx="${x-9}" cy="${y-25}" r="10" fill="${d}"/>`;
const dots=(c,a)=>a.map(([x,y,r=2.500])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const WX={
spring:`<path d="M0 0h120v90h-120z" fill="#a9e2f2"/>${sun(98,17)}<path d="M0 64q50-16 120-2v28h-120z" fill="#7fcb62"/>${tree(38,68,'#f7b6cb','#f08fae')}${dots('#fff',[[32,30],[45,38],[40,22],[28,42]])}${dots('#ff7a9c',[[70,72],[86,68],[102,76],[58,82]])}${dots('#ffc438',[[78,80],[94,82],[110,68],[14,78]])}`,
summer:`<path d="M0 0h120v90h-120z" fill="#6fd0ee"/>${sun(60,20,13)}<path d="M0 46h120v20h-120z" fill="#1f93b8"/><path d="M8 52h18M44 56h20M86 51h20" stroke="#bfeaf5" stroke-width="2" stroke-linecap="round" class="e-wave"/><path d="M0 62q60-8 120 2v26h-120z" fill="#ffdf94"/><path d="M84 40l7 40" stroke="#7a4326" stroke-width="3"/><path d="M58 50q8-22 27-22q21 2 27 16z" fill="#d92b57"/><path d="M76 47q0-14 8-19q11 5 13 17z" fill="#fff"/><circle cx="34" cy="76" r="8" fill="#fff"/><path d="M34 68q6 8 0 16q-6-8 0-16z" fill="#2f9fc4"/>`,
fall:`<path d="M0 0h120v90h-120z" fill="#cfdde0"/>${cloud(94,18,'#eef4f5',.7)}<path d="M0 66q60-10 120 0v24h-120z" fill="#c98c45"/>${tree(36,72,'#ee8a2d','#d65a2a')}${tree(88,70,'#f0b52f','#e0931f')}<g fill="#d65a2a"><path class="e-fall" d="M56 40q6-5 8 1q-4 5-8-1z"/><path class="e-fall" style="animation-delay:-1s" d="M20 48q6-5 8 1q-4 5-8-1z"/><path class="e-fall" style="animation-delay:-2s" d="M104 46q6-5 8 1q-4 5-8-1z"/></g><g fill="#e8a02c"><path d="M52 80q6-5 9 0q-5 5-9 0zM16 82q6-5 9 0q-5 5-9 0zM74 84q6-5 9 0q-5 5-9 0z"/></g>`,
winter:`<path d="M0 0h120v90h-120z" fill="#9fc6dd"/><path d="M0 64q60-14 120 0v26h-120z" fill="#fff"/><path d="M94 68v-34M94 50l-12-10M94 44l11-10" stroke="#6d5140" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="68" r="15" fill="#fff" stroke="#c6dbe6" stroke-width="2"/><circle cx="42" cy="45" r="10" fill="#fff" stroke="#c6dbe6" stroke-width="2"/>${dots('#15323a',[[39,43,1.500],[45,43,1.500],[42,64,1.500],[42,70,1.500]])}<path d="M42 46l10 2-10 2z" fill="#f08a4b"/><path d="M34 37h16v-3h-3v-8h-10v8h-3z" fill="#d92b57"/><g fill="#fff">${[[14,12],[66,20],[108,16],[76,40],[22,34],[60,8]].map(([x,y],i)=>`<circle class="e-fall" style="animation-delay:${-i*.5}s" cx="${x}" cy="${y}" r="2.500"/>`).join('')}</g>`,
monsoon:`<path d="M0 0h120v90h-120z" fill="#5d8f8a"/><path d="M0 62q60-10 120 0v28h-120z" fill="#3f8a4b"/><ellipse cx="62" cy="80" rx="42" ry="7" fill="#8fc7d6"/>${palm(26,72)}${cloud(30,14,'#d9e4e6')}${cloud(82,12,'#c4d3d6')}${rain(16)}<rect x="78" y="34" width="36" height="32" rx="4" fill="#fffaf1"/><path d="M78 38q0-4 4-4h28q4 0 4 4v4h-36z" fill="#d92b57"/><g fill="#2f9fc4">${[0,1,2,3,4,5].map(i=>`<path d="M${86+i%3*10} ${46+(i/3|0)*10}q4 5 0 7q-4-2 0-7z"/>`).join('')}</g>`,
drought:`<path d="M0 0h120v90h-120z" fill="#ffd9a0"/>${sun(92,18,13)}<path d="M0 50h120v40h-120z" fill="#d49a5a"/><path d="M0 62l22 6 14-8 24 9 20-10 40 8M22 68l-6 22M60 69l6 21M80 59l14 31M36 60l-2-10M94 63l8-13" fill="none" stroke="#8f5a2c" stroke-width="2.500"/><path d="M36 58v-28M36 42l-11-9M36 37l10-10" stroke="#7a4f2f" stroke-width="4" stroke-linecap="round"/><path d="M62 80q10-6 22 0" fill="none" stroke="#fff1cf" stroke-width="4" stroke-linecap="round"/>`,
flood:`<path d="M0 0h120v90h-120z" fill="#c3dce4"/>${cloud(88,16,'#fff',.8)}${house(18,42)}${house(68,36,'#8a5a9a')}<path d="M54 60v-20" stroke="#7a4326" stroke-width="4"/><circle cx="54" cy="34" r="11" fill="#5fa85a"/><path d="M0 56q15-6 30 0t30 0t30 0t30 0v34h-120z" fill="#3f8fb0"/><path class="e-wave" d="M6 68q10-5 20 0M44 72q10-5 20 0M84 66q10-5 20 0M22 82q10-5 20 0M74 82q10-5 20 0" fill="none" stroke="#bfe4ef" stroke-width="2.500" stroke-linecap="round"/><path d="M90 74h18l-3 7h-12z" fill="#d92b57"/>`,
storm:`<path d="M0 0h120v90h-120z" fill="#7f95a3"/>${cloud(30,13,'#465966')}${cloud(88,15,'#546975',1.2)}<path d="M0 70q60-10 120 0v20h-120z" fill="#4b7350"/>${house(10,46)}<g class="e-bend"><path d="M66 74q2-20 22-30" fill="none" stroke="#5d3017" stroke-width="6" stroke-linecap="round"/><path d="M78 50q-2-16 14-17q8-8 16 0q14 2 8 11q-2 9-14 7q-14 8-24-1z" fill="#2f7a48"/></g><path d="M44 80l34-3" stroke="#5d3017" stroke-width="6" stroke-linecap="round"/><path d="M76 77q4-12 15-7q12 0 9 8q-10 8-24-1z" fill="#2f7a48"/><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" class="e-wave"><path d="M4 34h34q8 0 7-6t-7-3M42 44h22q7 0 6 6t-7 3"/></g><g fill="#2f7a48"><path d="M52 34q5-4 7 1q-4 4-7-1zM112 58q5-4 7 1q-4 4-7-1z"/></g>`,
thunder:`<path d="M0 0h120v90h-120z" fill="#343a5a"/><path d="M0 74q60-10 120 0v16h-120z" fill="#23304a"/>${cloud(38,20,'#6b7396',1.100)}${cloud(84,18,'#575f82',1.200)}<g class="e-bolt" fill="#ffd84a"><path d="M62 28l-14 24h10l-6 24 20-30h-11l8-18z"/><path d="M96 30l-7 13h6l-4 13 12-18h-7l5-8z"/></g><path d="M22 46q-6 6 0 12M14 42q-10 10 0 20M34 50q-3 3 0 6" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/>`};
/* воспоминания: фотографии в альбом */
const kid=(x,y,c,arms='M-9 14l-9 9M9 14l9 9',legs='M-4 32l-4 14M4 32l4 14',hair='#5d3017')=>`<g transform="translate(${x} ${y})"><path d="${arms}M0 0${legs}" stroke="#e8b98a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-9 12q9-6 18 0l2 21h-22z" fill="${c}"/><circle cy="0" r="9" fill="#f3cba0"/><path d="M-10 0q-1-12 10-12t10 12q-5-6-10-6t-10 6z" fill="${hair}"/><circle cx="-3" cy="1" r="1.200" fill="#15323a"/><circle cx="3" cy="1" r="1.200" fill="#15323a"/><path d="M-3 4q3 3 6 0" fill="none" stroke="#15323a" stroke-width="1.200" stroke-linecap="round"/></g>`;
const MEM={
sea:`<path d="M0 0h120v90h-120z" fill="#8fdcf0"/>${sun(20,18,11)}<path d="M0 40h120v28h-120z" fill="#1f93b8"/><path class="e-wave" d="M8 50h16M40 46h18M88 52h20M64 60h16" stroke="#bfeaf5" stroke-width="2" stroke-linecap="round"/><path d="M0 64q60-9 120 0v26h-120z" fill="#ffdf94"/>${kid(44,42,'#d92b57','M-9 14l-10-9M9 14l10-9')}${kid(74,46,'#3f9150')}<path d="M94 78h16l-3 9h-10z" fill="#d92b57"/><path d="M94 78q8-12 16 0" fill="none" stroke="#a81d42" stroke-width="2"/>`,
whale:`<path d="M0 0h120v90h-120z" fill="#a9e2f2"/>${cloud(94,16,'#fff',.7)}<path d="M20 60q4-26 42-24q26 2 32 22l16-14q6 16-8 22q-6 16-40 14q-40 0-42-20z" fill="#3a6ea5"/><path d="M22 66q30 12 62 8q-10 8-30 6q-28 0-32-14z" fill="#dcebf5"/><circle cx="36" cy="58" r="2.500" fill="#fff"/><g class="e-wave" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"><path d="M50 32v-14M50 18q-10-8-14 2M50 18q10-8 14 2"/></g><path d="M0 72q15-7 30 0t30 0t30 0t30 0v18h-120z" fill="#1f93b8"/>`,
key:`<path d="M0 0h120v90h-120z" fill="#cfe6b0"/><path d="M0 50q60-12 120 0v40h-120z" fill="#8a5a35"/>${dots('#6d4a2a',[[14,70,3],[100,64,3],[108,82,3],[20,84,3]])}<path d="M0 50q60-12 120 0v6q-60-12-120 0z" fill="#6cbb4a"/><g transform="rotate(-18 60 64)"><circle cx="36" cy="64" r="12" fill="none" stroke="#ffc438" stroke-width="7"/><path d="M48 64h40M76 64v12M86 64v10" stroke="#ffc438" stroke-width="7" stroke-linecap="round"/></g><g stroke="#fff" stroke-width="2.500" stroke-linecap="round" class="e-bolt"><path d="M60 28v8M56 32h8M94 34v6M91 37h6"/></g>`,
kitten:`<path d="M0 0h120v90h-120z" fill="#f6d7c0"/><path d="M0 66h120v24h-120z" fill="#d99c7a"/><path d="M28 54h64v30h-64z" fill="#c98350"/><path d="M28 54h64v8h-64z" fill="#a5623a"/><path d="M42 40l-4-18 14 9zM78 40l4-18-14 9z" fill="#f08a4b"/><ellipse cx="60" cy="43" rx="21" ry="17" fill="#f6a264"/><circle cx="53" cy="42" r="3" fill="#15323a"/><circle cx="67" cy="42" r="3" fill="#15323a"/><path d="M57 47h6l-3 3z" fill="#d92b57"/><path d="M40 46h-10M80 46h10" stroke="#fff" stroke-width="1.500"/><path d="M46 56q4-6 8 0zM66 56q4-6 8 0z" fill="#f6a264"/><path d="M54 62q-14-8-14 2t14 0q0 12 6 14q6-2 6-14q14 10 14 0t-14-2z" fill="#d92b57"/>`,
kite:`<path d="M0 0h120v90h-120z" fill="#8fd3ee"/>${cloud(28,16,'#fff',.7)}<path d="M0 72q60-12 120 0v18h-120z" fill="#7fcb62"/><path d="M50 58q22-4 32-30" fill="none" stroke="#fff" stroke-width="1.500"/><g class="e-wave"><path d="M88 6l16 18-22 20-10-26z" fill="#d92b57"/><path d="M88 6l-6 38-10-26z" fill="#ffc438"/><path d="M82 44q-6 8 2 12t0 12" fill="none" stroke="#d92b57" stroke-width="2.500"/></g>${kid(38,44,'#2f9fc4','M-9 14l-8 9M9 14l5-3')}`,
clown:`<path d="M0 0h120v90h-120z" fill="#7b4a8c"/><path d="M0 0l20 90h-20zM40 0l6 90h20l-6-90zM80 0l-8 90h22l8-90z" fill="#8f5aa3"/><path d="M34 90q0-24 26-24t26 24z" fill="#ffc438"/><circle cx="60" cy="72" r="3" fill="#d92b57"/><circle cx="60" cy="82" r="3" fill="#d92b57"/><circle cx="38" cy="38" r="12" fill="#f08a4b"/><circle cx="82" cy="38" r="12" fill="#f08a4b"/><circle cx="60" cy="44" r="21" fill="#fff1e2"/><circle cx="52" cy="40" r="3" fill="#15323a"/><circle cx="68" cy="40" r="3" fill="#15323a"/><circle cx="60" cy="47" r="5.500" fill="#d92b57"/><path d="M48 54q12 11 24 0" fill="none" stroke="#d92b57" stroke-width="3.500" stroke-linecap="round"/><path d="M50 24l10-20 10 20z" fill="#2f9fc4"/><circle cx="60" cy="4" r="4" fill="#ffc438"/>`};
/* таланты */
const stg=(c='#5d3a78')=>`<path d="M0 0h120v90h-120z" fill="${c}"/><path d="M60-10l44 92h-88z" fill="#fff" opacity=".16"/><path d="M0 74h120v16h-120z" fill="#c98350"/><path d="M0 74h120v4h-120z" fill="#e0a56f"/>`;
const TAL={
acrobatics:`${stg()}${kid(36,30,'#2f9fc4','M-9 14l-9-14M9 14l9-14')}${kid(84,30,'#2f9fc4','M-9 14l-9-14M9 14l9-14')}<path d="M36 6h48" stroke="#ffc438" stroke-width="4" stroke-linecap="round"/><g transform="rotate(180 60 12)">${kid(60,4,'#d92b57','M-9 14l-14-2M9 14l14-2','M-4 32l-16 8M4 32l16 8')}</g>`,
cartwheels:`${stg('#2c6c86')}<g opacity=".35" transform="rotate(-70 34 50)">${kid(34,36,'#ffc438','M-9 14l-12-10M9 14l12-10','M-4 32l-12 12M4 32l12 12')}</g><g transform="rotate(150 72 50)">${kid(72,36,'#ffc438','M-9 14l-12-10M9 14l12-10','M-4 32l-12 12M4 32l12 12')}</g><path d="M22 22q34-22 68 0M90 22l-10-1M90 22l-2-10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
tricks:`${stg('#3a3768')}${kid(34,30,'#20262f','M-9 14l-8 10M9 14l15-5')}<path d="M24 20h20v-4h-4v-13h-12v13h-4z" fill="#20262f"/><path d="M56 40l14-7" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M70 52h30l-4 24h-22z" fill="#20262f"/><path d="M64 50h42v5h-42z" fill="#48545a"/><path d="M78 36q-6-20 1-22q6 4 4 20zM90 36q6-20-1-22q-6 4-4 20z" fill="#fff"/><circle cx="84" cy="42" r="10" fill="#fff"/><circle cx="80" cy="41" r="1.700" fill="#15323a"/><circle cx="88" cy="41" r="1.700" fill="#15323a"/><path d="M64 50h42v5h-42z" fill="#48545a"/><path class="e-bolt" d="M66 18v8M62 22h8M106 26v8M102 30h8" stroke="#ffc438" stroke-width="2.500" stroke-linecap="round"/>`,
juggle:`${stg('#1f6f63')}${kid(60,38,'#d92b57','M-9 14l-14-4M9 14l14-4')}<g class="e-wave"><circle cx="34" cy="34" r="6" fill="#ffc438"/><circle cx="46" cy="14" r="6" fill="#7ad4ee"/><circle cx="74" cy="12" r="6" fill="#ff7a5c"/><circle cx="87" cy="32" r="6" fill="#9be08a"/></g>`,
sculptures:`${stg('#7a5a4a')}${kid(34,32,'#3f9150','M-9 14l-8 10M9 14l17-2')}<path d="M70 66h32v12h-32z" fill="#9aa5ab"/><path d="M76 66q-4-20 6-24q-8-14 6-20q16 2 10 18q10 8 4 26z" fill="#e8edf0"/><path d="M90 24q8 4 3 16q10 8 5 26h-8z" fill="#c3cdd3"/><path d="M60 44l10-4" stroke="#7a4326" stroke-width="4" stroke-linecap="round"/><path d="M68 36l6 2-2 7-6-2z" fill="#48545a"/>`,
portraits:`${stg('#3f6f9a')}${kid(32,32,'#8a5a9a','M-9 14l-8 10M9 14l16-3')}<path d="M72 78l8-60M104 78l-8-60" stroke="#7a4326" stroke-width="4"/><path d="M66 14h44v46h-44z" fill="#fffaf1"/><circle cx="88" cy="33" r="9" fill="#f3cba0"/><path d="M78 33q0-13 10-13t10 13q-5-6-10-6t-10 6z" fill="#d9822b"/><path d="M74 56q14-20 28 0z" fill="#2f9fc4"/><path d="M85 36q3 3 6 0" stroke="#15323a" fill="none" stroke-width="1.500"/><path d="M57 43l9-7" stroke="#ffc438" stroke-width="3.500" stroke-linecap="round"/>`,
instruments:`${stg('#8a3a4a')}${kid(34,32,'#ffc438','M-9 14l-2 10M9 14l4 6')}<path d="M24 54q2-10 11-8q10-2 9 7q2 11-9 10q-11 1-11-9z" fill="#b5613a"/><path d="M42 52l22-15" stroke="#5d3017" stroke-width="4"/><path d="M76 46h30v28h-30z" fill="#d92b57"/><ellipse cx="91" cy="46" rx="15" ry="5" fill="#fff1cf"/><path d="M76 50l10 24 10-24 10 24" fill="none" stroke="#ffc438" stroke-width="2"/><path d="M80 34l8 10M104 32l-8 12" stroke="#ffe9c4" stroke-width="3" stroke-linecap="round"/><path class="e-wave" d="M62 24v-14l12-3v13" fill="none" stroke="#fff" stroke-width="2.500"/><circle cx="59" cy="24" r="3.500" fill="#fff"/><circle cx="71" cy="21" r="3.500" fill="#fff"/>`,
dancing:`<path d="M0 0h120v90h-120z" fill="#48566a"/><path d="M0 10h120M0 26h120M0 42h120M20 0v10M60 0v10M100 0v10M40 10v16M80 10v16M20 26v16M60 26v16M100 26v16" stroke="#394557" stroke-width="2"/><path d="M0 66h120v24h-120z" fill="#8f9aa6"/><path d="M8 48h30v22h-30z" fill="#20262f"/><circle cx="16" cy="60" r="5" fill="#9aa5ab"/><circle cx="30" cy="60" r="5" fill="#9aa5ab"/><path d="M12 48q11-10 22 0" fill="none" stroke="#20262f" stroke-width="3"/><g transform="rotate(14 72 46)">${kid(72,30,'#ff7a5c','M-9 14l-14 6M9 14l10-14','M-4 32l-15 5M4 32l8 14')}</g><path d="M66 20q8-10 17 1l6 3-24 1z" fill="#2f9fc4"/>`,
poetry:`${stg('#4f7a52')}${kid(44,30,'#2f7f9c','M-9 14l4 12M9 14l3 12')}<path d="M34 54q9-4 14 1q6-5 15-1v14q-9-3-15 1q-6-4-14-1z" fill="#fffaf1"/><path d="M48 55v14" stroke="#c9bfa8" stroke-width="2"/><path d="M68 12h42q6 0 6 6v18q0 6-6 6h-30l-12 8 3-8q-9 0-9-6v-18q0-6 6-6z" fill="#fff"/><path d="M76 22h28M76 28h20M76 34h26" stroke="#8a5a9a" stroke-width="2.500" stroke-linecap="round"/>`,
jokes:`${stg('#a0522d')}${kid(30,32,'#3f9150','M-9 14l-10-3M9 14l9 0')}<path d="M52 78v-34" stroke="#20262f" stroke-width="3"/><circle cx="52" cy="40" r="5" fill="#48545a"/>${[[78,62,'#ffc438'],[102,62,'#7ad4ee']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x-6} ${y-3}l4 2-4 2M${x+6} ${y-3}l-4 2 4 2" fill="none" stroke="#15323a" stroke-width="1.800"/><path d="M${x-6} ${y+3}h12q-1 6-6 6t-6-6z" fill="#fff"/>`).join('')}<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" class="e-wave"><path d="M74 38q4-8 0-16M88 40v-18M102 38q-4-8 0-16"/></g>`};
Object.assign(WX,MEM,TAL);
const wx=(k,a='')=>`<svg class="wx" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice" ${a}>${WX[k]}</svg>`;

/* ---------- вещи для похода 60×60 ---------- */
const GEAR={
tent:`<path d="M4 50l26-38 26 38z" fill="#f08a4b"/><path d="M30 12l26 38h-16z" fill="#c9602a"/><path d="M30 24l-10 26h20z" fill="#5d3017"/><path d="M30 24l-10 26h7z" fill="#ffd9a0"/><path d="M2 50h56" stroke="#4b7350" stroke-width="4" stroke-linecap="round"/>`,
bag:`<path d="M16 16q0-13 14-13t14 13l4 14q0 16-6 23q-4 5-12 5t-12-5q-6-7-6-23z" fill="#2f9fc4"/><path d="M30 26v32q8 0 12-5q6-7 6-23l-2-8z" fill="#1d7f9f"/><ellipse cx="30" cy="16" rx="10" ry="9" fill="#d5ecf5"/><rect x="21" y="13" width="18" height="10" rx="5" fill="#fff"/><path d="M30 27v26" stroke="#ffc438" stroke-width="3" stroke-dasharray="3 2"/><path d="M13 34q17 5 34 0M14 44q16 5 32 0" fill="none" stroke="#bfe4ef" stroke-width="2"/>`,
blanket:`<path d="M6 18h44v32h-44z" fill="#d92b57"/><path d="M6 18h44v6h-44zM6 32h44v5h-44z" fill="#ffc438"/><path d="M16 18h5v32h-5zM36 18h5v32h-5z" fill="#fff" opacity=".7"/><path d="M50 50v-14h-16z" fill="#a81d42"/><path d="M8 50v5M15 50v5M22 50v5M29 50v5M36 50v5" stroke="#a81d42" stroke-width="2.500"/>`,
backpack:`<path d="M22 12q0-8 8-8t8 8" fill="none" stroke="#1f5f3f" stroke-width="4"/><path d="M12 24q0-14 18-14t18 14v26q0 6-6 6h-24q-6 0-6-6z" fill="#3f9150"/><path d="M12 24q18 10 36 0v7q-18 10-36 0z" fill="#2b6b3a"/><rect x="18" y="37" width="24" height="15" rx="4" fill="#6cbb6d"/><rect x="27" y="27" width="6" height="9" rx="2" fill="#ffc438"/><path d="M8 30v18M52 30v18" stroke="#2b6b3a" stroke-width="5" stroke-linecap="round"/>`,
map:`<path d="M5 14l16-5 18 5 16-5v38l-16 5-18-5-16 5z" fill="#fff1cf"/><path d="M21 9l18 5v38l-18-5z" fill="#ecd7a4"/><path d="M11 40q8-14 18-9t18-13" fill="none" stroke="#d92b57" stroke-width="3" stroke-dasharray="4 4"/><path d="M43 14l7 8M50 14l-7 8" stroke="#d92b57" stroke-width="3"/><path d="M10 20q6-3 8 3q-4 4-8-3z" fill="#2f9fc4"/>`,
flashlight:`<path d="M34 16l22-10v40l-22-10z" fill="#ffe27a" opacity=".75"/><path d="M24 14h10v24h-10z" fill="#d92b57"/><path d="M4 19h20v14h-20z" fill="#48545a"/><rect x="10" y="16" width="8" height="4" rx="2" fill="#ffc438"/><path d="M33 13h4v26h-4z" fill="#a81d42"/>`,
bottle:`<path d="M24 4h12v8h-12z" fill="#d92b57"/><path d="M20 16q0-4 4-4h12q4 0 4 4l3 6v28q0 6-6 6h-14q-6 0-6-6v-28z" fill="#bfeaf5"/><path d="M17 28h26v22q0 6-6 6h-14q-6 0-6-6z" fill="#2f9fc4"/><path d="M30 34q7 8 0 12q-7-4 0-12z" fill="#fff"/>`,
cup:`<path d="M12 16h30v26q0 10-10 10h-10q-10 0-10-10z" fill="#ffc438"/><path d="M42 22h5q7 0 7 8t-7 8h-5" fill="none" stroke="#e0a21c" stroke-width="5"/><ellipse cx="27" cy="16" rx="15" ry="4" fill="#7a4326"/><path d="M22 9q-3-3 0-6M31 9q-3-3 0-6" stroke="#9fb2b8" stroke-width="2.500" fill="none" stroke-linecap="round"/>`,
bowl:`<path d="M6 28h48q-2 26-24 26t-24-26z" fill="#2f9fc4"/><path d="M10 38q20 8 40 0" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="30" cy="28" rx="24" ry="7" fill="#1d7f9f"/><ellipse cx="30" cy="28" rx="19" ry="4.500" fill="#f3d08a"/>`,
plate:`<circle cx="30" cy="30" r="25" fill="#fff" stroke="#b9c9cf" stroke-width="2.500"/><circle cx="30" cy="30" r="16" fill="#eef5f7" stroke="#cfdde2" stroke-width="2"/><path d="M14 18q5-7 12-8" fill="none" stroke="#2f9fc4" stroke-width="3" stroke-linecap="round"/>`,
...Object.fromEntries([4,5,6,7,8,9,10].map(n=>['c'+n,`<path d="M12 16h36" stroke="#fff" stroke-width="0"/><g>${n>9?'':''}<path d="M8 34h44v20h-44z" fill="#f6b6cb"/><path d="M8 34h44v6q-5 7-11 0t-11 0t-11 0t-11 0z" fill="#fff"/><path d="M4 52h52v4h-52z" fill="#9fb2b8"/><text x="30" y="33" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="29" fill="#d92b57">${n}</text><path class="e-fire" d="M30 1q5 5 0 9q-5-4 0-9z" fill="#ffc438"/></g>`])),
...Object.fromEntries([1,2,3].map(n=>['p'+n,`<path d="M4 ${[14,24,34][n-1]}h52v${[42,32,22][n-1]}h-52z" fill="${['#ffc438','#b9c6cc','#d08a55'][n-1]}"/><path d="M4 ${[14,24,34][n-1]}h52v5h-52z" fill="#fff" opacity=".45"/><text x="30" y="${[44,48,54][n-1]}" text-anchor="middle" font-family="Rubik,sans-serif" font-weight="800" font-size="${[26,22,19][n-1]}" fill="#15323a">${n}</text>`])),
fox:`<path d="M8 26l2-22 16 12zM52 26l-2-22-16 12z" fill="#e0762f"/><path d="M12 18l1-8 7 5zM48 18l-1-8-7 5z" fill="#5d3017"/><path d="M6 28q2-16 24-16t24 16q-4 16-24 28q-20-12-24-28z" fill="#f08a4b"/><path d="M6 28q12 0 24 28q12-28 24-28q-4 17-24 28q-20-11-24-28z" fill="#fff"/><circle cx="21" cy="30" r="3" fill="#15323a"/><circle cx="39" cy="30" r="3" fill="#15323a"/><circle cx="30" cy="52" r="4" fill="#15323a"/>`,
owl:`<path d="M10 20l0-14 14 8zM50 20l0-14-14 8z" fill="#7a5a3a"/><rect x="8" y="10" width="44" height="46" rx="21" fill="#9c7650"/><circle cx="20" cy="28" r="12" fill="#fff1cf"/><circle cx="40" cy="28" r="12" fill="#fff1cf"/><circle cx="21" cy="28" r="6" fill="#15323a"/><circle cx="39" cy="28" r="6" fill="#15323a"/><circle cx="23" cy="26" r="2" fill="#fff"/><circle cx="41" cy="26" r="2" fill="#fff"/><path d="M25 35h10l-5 9z" fill="#ffc438"/>`,
rabbit:`<path d="M18 26q-8-24 0-25q9 2 9 23zM42 26q8-24 0-25q-9 2-9 23z" fill="#dfe5e8"/><path d="M20 22q-4-16 0-17q4 2 4 16zM40 22q4-16 0-17q-4 2-4 16z" fill="#f2a3b3"/><ellipse cx="30" cy="38" rx="21" ry="19" fill="#eef2f4"/><circle cx="22" cy="35" r="3" fill="#15323a"/><circle cx="38" cy="35" r="3" fill="#15323a"/><path d="M27 41h6l-3 4z" fill="#d92b57"/><path d="M27 48h6v6h-6z" fill="#fff" stroke="#b9c6cc"/>`,
frog:`<circle cx="17" cy="17" r="11" fill="#5aa845"/><circle cx="43" cy="17" r="11" fill="#5aa845"/><ellipse cx="30" cy="36" rx="26" ry="20" fill="#68b851"/><circle cx="17" cy="16" r="7" fill="#fff"/><circle cx="43" cy="16" r="7" fill="#fff"/><circle cx="18" cy="17" r="3.500" fill="#15323a"/><circle cx="42" cy="17" r="3.500" fill="#15323a"/><path d="M12 36q18 16 36 0" fill="none" stroke="#2f6b26" stroke-width="3" stroke-linecap="round"/>`,
rooster:`<path d="M20 14q-6-10 2-12q4 2 5 6q1-8 7-7q4 3 2 8q6-4 8 1q0 6-8 8z" fill="#d92b57"/><circle cx="30" cy="30" r="19" fill="#fff"/><circle cx="23" cy="27" r="3" fill="#15323a"/><circle cx="37" cy="27" r="3" fill="#15323a"/><path d="M22 34h16l-8 10z" fill="#ffc438"/><path d="M26 44q-3 12 4 12t4-12z" fill="#d92b57"/>`,
table:`<path d="M4 20h52l-5 9h-42z" fill="#c98350"/><path d="M4 20h52v5h-52z" fill="#e0a56f"/><path d="M12 29l-4 25M48 29l4 25" stroke="#7a4326" stroke-width="5" stroke-linecap="round"/>`};
const gear=(k,a='')=>`<svg viewBox="0 0 60 60" ${a}>${GEAR[k]}</svg>`;

/* ---------- слова и фразы. Всё, что звучит, собрано здесь, список отдаёт frazy() ---------- */
/* k: [слово, перевод, с артиклем, записка со словом, записка без слова, её перевод] */
const W={
spring:['spring','весна','','We went there in the spring.','There were new flowers everywhere.','Повсюду были новые цветы'],
summer:['summer','лето','','We went there in the summer.','It was very hot. We swam in the sea every day.','Было очень жарко, каждый день купались в море'],
fall:['fall','осень','','We went there in the fall.','The leaves were red and yellow.','Листья были красные и жёлтые'],
winter:['winter','зима','','We went there in the winter.','There was snow on the houses.','На домах лежал снег'],
monsoon:['monsoon','сезон дождей','a monsoon','It was the monsoon season.','It rained every day for three months.','Дождь шёл каждый день три месяца'],
drought:['drought','засуха','a drought','There was a drought.','It didn’t rain for months. The river was dry.','Дождя не было несколько месяцев, река высохла'],
flood:['flood','наводнение','a flood','There was a flood.','There was water in the streets and in the houses.','Вода была на улицах и в домах'],
storm:['storm','буря','a storm','There was a storm.','The wind was very strong. Trees fell down.','Ветер был очень сильный, падали деревья'],
thunder:['thunder and lightning','гром и молния','thunder and lightning','There was thunder and lightning.','There was a bright light in the sky and a loud boom.','В небе был яркий свет, потом громкий грохот']};
const SEAS=['spring','summer','fall','winter'],BAD=['drought','flood','storm','thunder'],ALLW=Object.keys(W);
/* эти картинки рядом не ставим: их честно можно спутать */
const CLASH={storm:['thunder','monsoon'],thunder:['storm','monsoon'],monsoon:['storm','thunder','flood'],flood:['monsoon'],summer:['drought','spring'],drought:['summer'],spring:['summer']};
/* k: [слово, перевод, загадка, перевод загадки] */
const I={
tent:['tent','палатка','You sleep in this small house. You can carry it.','В этом домике спят, и его можно нести с собой'],
bag:['sleeping bag','спальный мешок','You get into this at night and close it. It keeps you warm.','Ночью забираешься внутрь и застёгиваешь, в нём тепло'],
blanket:['blanket','одеяло','You put this over you when you are cold.','Им укрываются, когда холодно'],
backpack:['backpack','рюкзак','You carry your things in this on your back.','В нём носят вещи на спине'],
map:['map','карта','This shows you where to go.','Она показывает, куда идти'],
flashlight:['flashlight','фонарик','You need this when it is dark.','Он нужен в темноте'],
bottle:['water bottle','бутылка для воды','You are thirsty on a long walk. You open this.','В долгом пути хочется пить, и её открывают'],
cup:['cup','чашка','You drink hot tea from this.','Из неё пьют горячий чай'],
bowl:['bowl','миска','You eat soup from this.','Из неё едят суп'],
plate:['plate','тарелка','This is flat and round. You put a sandwich on it.','Она плоская и круглая, на неё кладут бутерброд']};
const KIT=Object.keys(I),SMALL=['map','flashlight','bottle','cup','bowl','plate'];
const PLACE={backpack:['into the backpack','в рюкзак'],tent:['into the tent','в палатку'],table:['on the table','на стол']};
const put=(i,p)=>`Put the ${I[i][0]} ${PLACE[p][0]}.`;
/* [кто, первое слово, начальная форма, прошедшая, дополнение, перевод] */
const TO=[['we','wanted','see','saw','the stars','Мы хотели увидеть звёзды.'],['we','tried','cook','cooked','dinner','Мы пытались приготовить ужин.'],['we','forgot','take','took','the map','Мы забыли взять карту.'],['we','needed','find','found','water','Нам нужно было найти воду.'],['we','started','sing','sang','songs','Мы начали петь песни.']];
const ASK=[['wash','washed','the plates','помыть тарелки'],['find','found','the flashlight','найти фонарик'],['bring','brought','the water bottle','принести бутылку с водой'],['close','closed','the tent','закрыть палатку'],['carry','carried','the backpack','нести рюкзак']];
const cap=s=>s[0].toUpperCase()+s.slice(1),toS=x=>cap(`${x[0]} ${x[1]} to ${x[2]} ${x[4]}.`),askS=x=>`You asked me to ${x[0]} ${x[2]}.`,doS=x=>`${cap(x[0])} ${x[2]}, please.`;
const WHATASK='What did I ask you to do?';
const TALK={
like:['What was the weather like?','«Какая была погода?»','Ответ начинается с It was…',['It was hot and sunny.','It was cold and windy.','It was warm and rainy.']],
did:['Did you like the weather?','«Вам понравилась погода?»','Ответ: Yes, I did или No, I didn’t.',['Yes, I did.','No, I didn’t.']],
was:['Was there a storm?','«Была ли буря?»','Ответ: Yes, there was или No, there wasn’t.',['Yes, there was.','No, there wasn’t.']],
where:['Where did you go?','«Куда вы ездили?»','В ответе будет место: I went to…',['I went to the mountains.','I went to the sea.']]};
const wasQ=k=>`Was there ${W[k][2]}?`,wasS=k=>`There was ${W[k][2]}.`;
/* воспоминания. k: [начальная, прошедшая, так не говорят, дополнение, перевод, перевод действия, возможный возраст] */
const D={
sea:['go','went','goed','to the sea','мы поехали на море','ехать',[4,6,9]],
whale:['see','saw','seed','a whale','мы увидели кита','видеть',[5,7,10]],
key:['find','found','finded','an old key','мы нашли старый ключ','находить',[6,8,10]],
kitten:['get','got','getted','a kitten','мы получили в подарок котёнка','получать',[4,7,9]],
kite:['make','made','maked','a kite','мы сделали воздушного змея','делать',[5,8,9]],
clown:['meet','met','meeted','a clown','мы встретили клоуна','встречать',[6,7,8]]};
const NUM={4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten'},RUN={4:'четыре года',5:'пять лет',6:'шесть лет',7:'семь лет',8:'восемь лет',9:'девять лет',10:'десять лет'};
const did=k=>`we ${D[k][1]} ${D[k][3]}`,memS=(k,n)=>`When I was ${NUM[n]}, ${did(k)}.`,memR=(k,n)=>cap(`${did(k)} when I was ${NUM[n]}.`),howQ=k=>`How old were you when you ${D[k][1]} ${D[k][3]}?`;
/* две половинки: [когда, что было дальше, перевод] */
const HALF=[['When it started to rain,','we opened our umbrellas.','Когда пошёл дождь, мы раскрыли зонты'],['When the lights went out,','we found a flashlight.','Когда погас свет, мы нашли фонарик'],['When the cake was ready,','we ate it all.','Когда торт был готов, мы съели его весь'],['When the baby fell asleep,','we spoke very quietly.','Когда малыш уснул, мы говорили очень тихо'],['When our dog saw a cat,','it started to bark.','Когда наша собака увидела кошку, она залаяла'],['When the river froze,','we went ice skating.','Когда река замёрзла, мы пошли кататься на коньках']];
/* таланты. k: [слово, перевод, загадка, её перевод, после good at] */
const X={
acrobatics:['do acrobatics','показывать акробатику','You climb, jump and stand on your friends’ arms.','Прыгают и стоят на руках у друзей','doing acrobatics'],
cartwheels:['do cartwheels','делать колесо','You turn like a wheel on your hands and feet.','Крутятся, как колесо, на руках и ногах','doing cartwheels'],
tricks:['do tricks','показывать фокусы','You take a rabbit out of a hat.','Достают кролика из шляпы','doing tricks'],
juggle:['juggle','жонглировать','You throw four balls and catch them again and again.','Подбрасывают и ловят четыре мяча','juggling'],
sculptures:['make sculptures','делать скульптуры','You work with stone, sand or snow.','Работают с камнем, песком или снегом','making sculptures'],
portraits:['paint portraits','рисовать портреты','You look at a face and use a brush.','Смотрят на лицо и берут кисть','painting portraits'],
instruments:['play instruments','играть на инструментах','You need a guitar or a drum for this.','Нужна гитара или барабан','playing instruments'],
dancing:['do street dancing','танцевать уличные танцы','You move to loud music in the street.','Двигаются под громкую музыку на улице','doing street dancing'],
poetry:['read poetry','читать стихи','You open a book and say beautiful lines.','Открывают книгу и произносят красивые строки','reading poetry'],
jokes:['tell jokes','рассказывать шутки','You say something funny, and people laugh.','Говорят смешное, и люди смеются','telling jokes']};
const Z={fox:['fox','лиса','лисы'],owl:['owl','сова','совы'],rabbit:['rabbit','кролик','кролика'],frog:['frog','лягушка','лягушки'],rooster:['rooster','петух','петуха']},ZOO=['fox','owl','rabbit','frog'];
const theK=(a,w)=>`The ${a} is the ${w}.`,than=(a,w,b)=>`The ${a} is ${w} than the ${b}.`,goodAt=k=>`I’m good at ${X[k][4]}.`,brag=k=>`I’m the best at ${X[k][4]}!`,whoQ=(w,a,b)=>a?`Who’s ${w}, the ${a} or the ${b}?`:`Who’s the ${w}?`;
/* сравнения для сборки: кто, слово, с кем, в чём */
const CMP=[['fox','better','owl','juggle'],['frog','better','rabbit','jokes'],['owl','better','frog','poetry'],['rabbit','better','fox','cartwheels'],['owl','worse','rabbit','dancing'],['fox','worse','frog','instruments'],['rabbit','worse','owl','portraits'],['frog','worse','fox','tricks']];
const cmpS=x=>`The ${x[0]} is ${x[1]} than the ${x[2]} at ${X[x[3]][4]}.`,cmpR=x=>`The ${x[0]} is ${x[1]} at ${X[x[3]][4]} than the ${x[2]}.`;
const PAR=ZOO.flatMap(a=>ZOO.filter(b=>b!=a).map(b=>[a,b]));
const frazy=()=>[...new Set([...Object.keys(D).flatMap(k=>[D[k][0],D[k][1],howQ(k),...D[k][6].flatMap(n=>[memS(k,n),memR(k,n)])]),...Object.values(NUM).map(n=>`I was ${n}.`),...HALF.map(x=>x[0]+' '+x[1]),...Object.keys(X).flatMap(k=>[X[k][0],X[k][2],goodAt(k),brag(k)]),...ZOO.flatMap(a=>[theK(a,'best'),theK(a,'worst'),`The ${a} is.`,`No, the ${a} is better than you.`]),...PAR.flatMap(([a,b])=>['better','worse'].flatMap(w=>[than(a,w,b),...(ZOO.indexOf(a)<ZOO.indexOf(b)?[whoQ(w,a,b)]:[])])),whoQ('best'),whoQ('worst'),'Yes, you’re the best.',...CMP.flatMap(x=>[cmpS(x),cmpR(x)]),...ALLW.flatMap(k=>[W[k][0],W[k][3],W[k][4]]),...BAD.flatMap(k=>[wasQ(k),wasS(k),`Yes, there was ${W[k][2]}.`]),...KIT.flatMap(k=>[I[k][0],I[k][2]]),...SMALL.flatMap(i=>Object.keys(PLACE).map(p=>put(i,p))),...TO.map(toS),...ASK.flatMap(x=>[askS(x),doS(x)]),WHATASK,...Object.values(TALK).flatMap(x=>[x[0],...x[3]]),'Yes, there was.','No, there wasn’t.'])];
const LES=['Бюро погоды','Рюкзак в поход','Альбом воспоминаний','Шоу талантов'];
const SKL=[['word','hear','ask','ans','talk'],['gear','do','to','asked'],['past','age','when','join'],['tal','ing','cmp','who']];

/* всё состояние живёт внутри run: каждый вход начинается чисто, прогресс читается из памяти телефона */
const run=(root,opt,stop)=>{
const $=i=>document.getElementById(i),N=(a,b)=>a+(Math.random()*(b-a+1)|0),R=a=>a[Math.random()*a.length|0];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},some=(a,n)=>mix(a).slice(0,n);
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>1&&d<5&&(h<12||h>14)?b:c)};
const SK={word:'Слова о погоде и временах года',hear:'Узнавать слово на слух',ask:'Спрашивать: Was there…?',ans:'Отвечать: there was, there wasn’t',talk:'Понимать вопросы о поездке',gear:'Слова для похода',do:'Выполнять просьбы',to:'Говорить: wanted to, tried to',asked:'Пересказывать просьбу',past:'Говорить о прошлом: went, saw, found',age:'Понимать, сколько было лет',when:'Рассказывать: When I was six…',join:'Соединять два события',tal:'Слова о талантах',ing:'Говорить: good at juggling',cmp:'Сравнивать: better, worse, the best',who:'Понимать, кто лучше'};
const E=t=>`<span lang="en">${t}</span>`,B=t=>`<b lang="en">${t}</b>`;
const beep=f=>Zvuk.tap(f);

/* ---------- сцена ---------- */
const face=(x,y,happy)=>`<circle cx="${x-11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x+11}" cy="${y}" r="6" fill="#fff"/><circle cx="${x-10}" cy="${y+1}" r="3" fill="#15323a"/><circle cx="${x+10}" cy="${y+1}" r="3" fill="#15323a"/>`+(happy===null?'':`<path d="M${x-8} ${y+(happy?12:17)}q8 ${happy?9:-7} 16 0" fill="none" stroke="#15323a" stroke-width="2.5" stroke-linecap="round"/>`);
const CAT=`<path d="M40 232q-6-58 34-64q42 6 34 64z" fill="#3d3a4c"/><path d="M62 158h24v20h-24z" fill="#3d3a4c"/><path d="M44 134l-9-32 26 14zM104 134l9-32-26 14z" fill="#4c485e"/><path d="M46 122l-5-13 11 6zM102 122l5-13-11 6z" fill="#f2a3b3"/><ellipse cx="74" cy="138" rx="32" ry="27" fill="#4c485e"/>${face(74,136,true)}<path d="M70 143h8l-4 5z" fill="#f2a3b3"/><path d="M50 146l-18-3M50 151l-17 4M98 146l18-3M98 151l17 4" stroke="#d9d3e6" stroke-width="1.6" stroke-linecap="round"/><path d="M62 178l12 7 12-7v14l-12-7-12 7z" fill="#ffc438"/><path d="M42 118q32-14 64 0l-6 5q-26-10-52 0z" fill="#d92b57"/><path d="M54 114q6-34 32-46q-4 20 10 46q-22-6-42 0z" fill="#d92b57"/><path d="M53 108q22-7 41 0l2 6q-22-6-42 0z" fill="#ffc438"/>`;
const WHO={
parrot:h=>`<path d="M326 236l-8 20h40l-8-20z" fill="#1d7f9f"/><path d="M302 236q-8-84 36-108q44 24 36 108z" fill="#d92b57"/><path d="M302 236q-10-44 6-66q14 26 8 66zM374 236q10-44-6-66q-14 26-8 66z" fill="#2f9fc4"/><path d="M320 236q-2-44 18-52q20 8 18 52z" fill="#ffc438"/><path d="M330 112q-10-20 4-26q0 12 6 16q2-14 14-14q-8 10-6 24z" fill="#ffc438"/><ellipse cx="338" cy="138" rx="31" ry="28" fill="#ef5179"/><ellipse cx="338" cy="138" rx="24" ry="14" fill="#fff"/>${face(338,136,null)}<path d="M327 146q11-8 22 0q-1 ${h?16:20}-11 24q-10-8-11-24z" fill="#48545a"/>`,
penguin:h=>`<path d="M300 236q-10-92 38-120q48 28 38 120z" fill="#26384a"/><path d="M302 176q-20 16-18 40q14-4 20-20zM374 176q20 16 18 40q-14-4-20-20z" fill="#26384a"/><path d="M314 236q-8-56 24-64q32 8 24 64z" fill="#fff"/><path d="M314 142q0-18 24-10q24-8 24 10q0 22-24 24q-24-2-24-24z" fill="#fff"/>${face(338,140,null)}<path d="M329 150h18l-9 ${h?13:9}z" fill="#f08a4b"/><path d="M306 168q32 14 64 0v11q-32 14-64 0z" fill="#d92b57"/><path d="M356 174l12 28-12 2-8-26z" fill="#a81d42"/>`,
magpie:h=>`<path d="M366 200l56-34 4 12-46 44z" fill="#1d6f86"/><path d="M302 236q-10-76 34-104q46 22 40 104z" fill="#20262f"/><path d="M318 236q-6-48 18-58q24 10 20 58z" fill="#fff"/><path d="M366 176q16 22 8 56l-14-20z" fill="#2f7f9c"/><ellipse cx="334" cy="136" rx="30" ry="27" fill="#2a323d"/>${face(334,132,null)}<path d="M304 138l-36 ${h?6:-2} 36 8z" fill="#ffc438"/>${h?'':'<path d="M306 146l-28 12 32-2z" fill="#e0a21c"/><g fill="none" stroke="#ffc438" stroke-width="4" stroke-linecap="round"><path d="M254 132l-12-6M252 146h-14M256 160l-12 8"/></g>'}<path d="M314 116q20-22 42 0l6 6q-28-10-54 0z" fill="#8a5a9a"/><circle cx="335" cy="103" r="5" fill="#8a5a9a"/>`,
bear:h=>`<path d="M288 236q-8-66 50-74q58 8 50 74z" fill="#8a5a35"/><path d="M314 236q-4-44 24-50q28 6 24 50z" fill="#d9b184"/><circle cx="309" cy="116" r="12" fill="#8a5a35"/><circle cx="367" cy="116" r="12" fill="#8a5a35"/><circle cx="309" cy="116" r="6" fill="#d9b184"/><circle cx="367" cy="116" r="6" fill="#d9b184"/><ellipse cx="338" cy="138" rx="36" ry="32" fill="#9c6840"/><ellipse cx="338" cy="152" rx="17" ry="13" fill="#ecd0a8"/>${face(338,134,true)}<ellipse cx="338" cy="144" rx="6" ry="4" fill="#15323a"/><path d="M296 112q42-14 84 0l-4 6q-38-11-76 0z" fill="#3f7d4a"/><path d="M314 109q0-26 24-26t24 26q-24-7-48 0z" fill="#3f7d4a"/><path d="M314 103q24-7 48 0v6q-24-7-48 0z" fill="#ffc438"/><path d="M318 170l20 12 20-12-4 16-16 14-16-14z" fill="#d92b57"/>`,
coon:h=>`<g transform="rotate(${h?0:8} 380 220)"><path d="M366 220q46 4 44-40q-4-22-20-18q8 34-26 36z" fill="#8c979e"/><path d="M390 164q14-2 18 14l-16 4zM394 194l15 2q-4 10-10 14l-12-8z" fill="#2b3338"/></g><path d="M296 236q-6-60 42-68q48 8 42 68z" fill="#8c979e"/><path d="M316 236q-2-40 22-46q24 6 22 46z" fill="#dfe5e8"/><path d="M308 122l-6-24 24 12zM368 122l6-24-24 12z" fill="#6f7a81"/><ellipse cx="338" cy="138" rx="35" ry="29" fill="#a3adb3"/><path d="M304 138q12-18 34-6q22-12 34 6q-8 16-26 8h-16q-18 8-26-8z" fill="#2b3338"/><path d="M320 152q18-12 36 0q-6 15-18 15t-18-15z" fill="#fff"/>${face(338,136,h)}<ellipse cx="338" cy="148" rx="5" ry="4" fill="#15323a"/>${h?'':`<g transform="translate(262 176)"><svg width="54" height="54" viewBox="0 0 60 60">${GEAR.flashlight}</svg></g><path d="M308 200q-12-4-16 6" stroke="#6f7a81" stroke-width="13" stroke-linecap="round" fill="none"/>`}`};
Object.assign(WHO,{
turtle:h=>`<path d="M286 236q-6-70 52-78q58 8 52 78z" fill="#7a5a35"/><path d="M296 232q-2-56 42-62q44 6 42 62z" fill="#a5803f"/><g fill="none" stroke="#7a5a35" stroke-width="4"><path d="M338 170v62M300 200l38 10 38-10M312 180l-10 52M364 180l10 52"/></g><path d="M318 236q-2-34 20-38q22 4 20 38z" fill="#e8d9a0"/><ellipse cx="338" cy="138" rx="30" ry="29" fill="#8fb36a"/><path d="M312 126q26-24 52 0q-8-26-26-26t-26 26z" fill="#7ba058"/>${face(338,136,true)}<g fill="none" stroke="#7a4326" stroke-width="2.500"><circle cx="327" cy="136" r="9.500"/><circle cx="349" cy="136" r="9.500"/><path d="M336.500 135h3"/></g><path d="M314 168q24 12 48 0l2 9q-26 13-52 0z" fill="#8a5a9a"/>`,
moth:h=>`<path d="M334 180q-54-54-60-18q-2 30 38 38q-26 18-8 30q22 6 32-26z" fill="#c9a77a"/><path d="M342 180q54-54 60-18q2 30-38 38q26 18 8 30q-22 6-32-26z" fill="#b8945f"/><circle cx="296" cy="170" r="8" fill="#8a5a9a"/><circle cx="380" cy="170" r="8" fill="#8a5a9a"/><path d="M324 236q-6-60 14-66q20 6 14 66z" fill="#8a6f4d"/><path d="M325 192q13 6 26 0M324 208q14 6 28 0M325 224q13 5 26 0" stroke="#e8d3ae" stroke-width="4" fill="none"/><path d="M326 118q-6-22-22-22M350 118q6-22 22-22" fill="none" stroke="#6d5638" stroke-width="4" stroke-linecap="round"/><circle cx="303" cy="96" r="5" fill="#ffc438"/><circle cx="373" cy="96" r="5" fill="#ffc438"/><ellipse cx="338" cy="140" rx="30" ry="26" fill="#a98a5f"/>${face(338,136,h)}<path d="M312 164q26 14 52 0l-4 10q-22 10-44 0z" fill="#fff1cf"/>`,
lion:h=>`<path d="M296 236q-6-56 42-62q48 6 42 62z" fill="#20262f"/><path d="M320 236l18-54 18 54z" fill="#fff"/><path d="M324 184l14 7 14-7v15l-14-7-14 7z" fill="#d92b57"/><path d="M338 92q14-8 20 6q16-2 16 13q14 6 8 19q10 12-2 21q0 15-15 15q-8 12-27 9q-19 3-27-9q-15 0-15-15q-12-9-2-21q-6-13 8-19q0-15 16-13q6-14 20-6z" fill="#b5613a"/><circle cx="312" cy="116" r="8" fill="#f0b04a"/><circle cx="364" cy="116" r="8" fill="#f0b04a"/><ellipse cx="338" cy="138" rx="28" ry="27" fill="#f6c25f"/><ellipse cx="338" cy="150" rx="14" ry="10" fill="#fff1cf"/>${face(338,134,true)}<path d="M331 141h14l-7 7z" fill="#7a4326"/>`,
rooster:h=>`<path d="M376 210q34-14 34-66q18 34 2 66q12-6 20-2q-14 28-44 26z" fill="#1d7f9f"/><path d="M380 214q24-22 22-50q12 34-12 62z" fill="#3f9150"/><path d="M298 236q-10-70 38-84q50 14 48 84z" fill="#e8752f"/><path d="M312 176q26 22 54 0l8 22q-34 24-68 0z" fill="#ffc438"/><path d="M318 114q-10-16 2-20q8 2 9 10q0-16 12-15q8 5 5 15q8-10 15-3q2 11-10 16z" fill="#d92b57"/><ellipse cx="338" cy="138" rx="27" ry="27" fill="#fff"/>${face(338,132,null)}<path d="M326 143h24l-12 ${h?13:9}z" fill="#ffc438"/>${h?'':'<path d="M330 154h16l-8 7z" fill="#e0a21c"/>'}<path d="M330 162q-5 17 5 18q7-3 5-17z" fill="#d92b57"/>`});
let view={who:'parrot',happy:false,pic:'spring'},les=0;
const add=(h,ms)=>{const d=document.createElement('div');d.className='fx';d.innerHTML=h;$('scene').append(d);setTimeout(()=>d.remove(),ms)};
const party=n=>add(Array.from({length:n},(_,i)=>`<i style="left:${N(8,92)}%;background:${['#ffc438','#d92b57','#7ad4ee','#fffaf1'][i%4]};--dx:${N(-50,50)}px;--r:${N(-500,500)}deg;animation-delay:${i*.03}s"></i>`).join(''),2200);
/* окно закрыто шторой, пока погода не выбрана: не подсказывает и не сбивает */
const CURT='<path d="M0 0h120v90h-120z" fill="#2b7d86"/><path d="M12 0v90M36 0v90M60 0v90M84 0v90M108 0v90" stroke="#1f646d" stroke-width="7"/><path d="M0 0h120v9h-120z" fill="#ffc438"/>';
const bureau=()=>`<path d="M-600-600h1600v900h-1600z" fill="#e9b872"/><path d="M-600 150h1600v150h-1600z" fill="#d99c55"/><path d="M-600 146h1600v7h-1600z" fill="#b97a3c"/>
<g fill="#c98a48" opacity=".6"><path d="M-160 20h92v64h-92zM-260 40h70v54h-70zM470 26h92v64h-92z"/></g><rect x="112" y="10" width="176" height="134" rx="12" fill="#7a4326"/><svg class="wx e-in" x="120" y="18" width="160" height="118" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice">${WX[view.pic]||CURT}</svg><path d="M104 142h192v9h-192z" fill="#9a5a34"/>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v7h-1600z" fill="#c07a4a"/><path d="M184 228h36l-6-9h-24z" fill="#7a4326"/><path d="M202 220v-7" stroke="#7a4326" stroke-width="4"/><circle cx="202" cy="190" r="23" fill="#2f9fc4"/><path d="M186 182q8-14 20-10q2 10-6 12q-2 10-10 8zM206 196q10-8 15-2q-3 12-13 14q-6-6-2-12z" fill="#6cbb6d"/><path d="M190 171a23 23 0 1 0 31 32" fill="none" stroke="#ffc438" stroke-width="4" stroke-linecap="round"/>`;
const camp=()=>`<path d="M-600-600h1600v900h-1600z" fill="#1f3c5c"/><defs><linearGradient id="nk" x2="0" y2="1"><stop stop-color="#1f3c5c"/><stop offset="1" stop-color="#3a6f86"/></linearGradient></defs><path d="M-600-30h1600v260h-1600z" fill="url(#nk)"/>${dots('#fff',[[30,20,2],[80,44,1.500],[130,16,2],[180,40,1.500],[236,14,2],[286,36,1.500],[352,20,2],[-60,30,2],[-140,60,1.500],[450,40,2],[540,20,2]])}<path d="M203 26a17 17 0 1 0 21 23a15 15 0 0 1-21-23z" fill="#ffe9b8"/>
<g fill="#173f45">${[-420,-330,-250,-170,-90,-20,110,150,250,290,400,480,570,660,750].map((x,i)=>`<path d="M${x} 232l${28+i%3*4}-${96+i%4*18} ${28+i%3*4} ${96+i%4*18}z"/>`).join('')}</g><path d="M-600 214q400-26 800-8t800 0v110h-1600z" fill="#3b6b45"/>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g><path d="M-600 232q600-8 1600 0v90h-1600z" fill="#4b8253"/>
${view.item?`<g class="e-in"><circle cx="202" cy="138" r="54" fill="#fffaf1"/><svg x="164" y="100" width="76" height="76" viewBox="0 0 60 60">${GEAR[view.item]}</svg></g>`:`<path d="M168 236l66-14M168 222l66 14" stroke="#7a4326" stroke-width="9" stroke-linecap="round"/><g class="e-fire"><path d="M180 226q-10-24 12-40q0 12 8 14q2-18-2-28q26 18 26 40q0 8-6 14z" fill="#f08a4b"/><path d="M190 226q-4-14 10-22q12 8 12 22z" fill="#ffc438"/></g>`}`;
const album=()=>`<path d="M-600-600h1600v900h-1600z" fill="#6f8f8a"/><path d="M-600 160h1600v140h-1600z" fill="#5b7a76"/><path d="M-600 156h1600v7h-1600z" fill="#4a6562"/>
<path d="M-300 20h210v136h-210zM490 20h210v136h-210z" fill="#7a4326"/><g fill="#d9a15f">${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${-290+i*24} ${34+i%3*6}h16v${46-i%3*6}h-16zM${500+i*24} ${36+i%2*8}h16v${44-i%2*8}h-16z"/>`).join('')}</g>
<path d="M100 26q50-14 100 0q50-14 100 0v118q-50-12-100 2q-50-14-100-2z" fill="#a5623a"/><path d="M106 22q48-12 94 2v116q-46-14-94-2z" fill="#fffaf1"/><path d="M294 22q-48-12-94 2v116q46-14 94-2z" fill="#f0e4cc"/><path d="M200 24v116" stroke="#cdbb97" stroke-width="3"/>
<svg class="wx e-in" x="128" y="28" width="144" height="102" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice">${WX[view.pic]||'<path d="M0 0h120v90h-120z" fill="#e6d8ba"/><path d="M4 4h112v82h-112z" fill="none" stroke="#bfa979" stroke-width="2.500" stroke-dasharray="7 6"/><path d="M36 64l18-22 12 13 9-9 14 18z" fill="#cdbb97"/><circle cx="76" cy="32" r="7" fill="#cdbb97"/>'}</svg><path d="M122 38l20-16 8 9-20 16zM278 38l-20-16-8 9 20 16z" fill="#ffc438" opacity=".85"/>
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 228h1600v80h-1600z" fill="#9a5a34"/><path d="M-600 228h1600v7h-1600z" fill="#c07a4a"/><path d="M184 200h30v20q0 9-9 9h-12q-9 0-9-9z" fill="#2f9fc4"/><path d="M214 205q13 0 11 9t-13 7" fill="none" stroke="#1d7f9f" stroke-width="5"/><path d="M194 194q-4-6 0-11M205 194q-4-6 0-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
const stage=()=>`<path d="M-600-600h1600v900h-1600z" fill="#5a1f3c"/><g fill="#6f294b">${Array.from({length:20},(_,i)=>`<path d="M${-600+i*80}-600h40v830h-40z"/>`).join('')}</g><path d="M60-300l-70 540h190zM340-300l-120 540h200z" fill="#ffe9b8" opacity=".13"/>
<path d="M112 6h176v130h-176z" fill="#ffc438"/><path d="M119 13h162v116h-162z" fill="#2b1830"/><svg class="wx e-in" x="122" y="16" width="156" height="110" viewBox="0 0 120 90" preserveAspectRatio="xMidYMid slice">${WX[view.pic]||'<path d="M0 0h120v90h-120z" fill="#3a2145"/><path d="M60 16l8 19 21 2-16 14 5 20-18-11-18 11 5-20-16-14 21-2z" fill="#ffc438"/>'}</svg>${[...Array(9)].map((_,i)=>`<circle class="e-bolt" style="animation-delay:${-i*.4}s" cx="${115.500+i*21.100}" cy="9.500" r="3" fill="#fff6d8"/>`).join('')}
<g class="live">${CAT}</g><g class="${view.happy?'hop':'live l2'}">${WHO[view.who](view.happy)}</g>
<path d="M-600 226h1600v90h-1600z" fill="#b5703f"/><path d="M-600 226h1600v7h-1600z" fill="#e0a56f"/><path d="M200 222v-44" stroke="#2b3338" stroke-width="5"/><path d="M182 226q18-10 36 0z" fill="#2b3338"/><rect x="190" y="156" width="20" height="28" rx="10" fill="#9fb2b8"/><path d="M190 166h20M190 173h20" stroke="#6f7a81" stroke-width="2"/>`;
/* места новых уроков для живой сцены: что висит наверху, свет и частицы */
if(window.Scena?.M){Scena.M.albom??={v:`<path d="M-600-46h1600v10h-1600z" fill="#4a6562"/>${[[-40,40],[64,26],[336,30],[440,44]].map(([x,h],i)=>`<g class="z-sway" style="transform-origin:${x}px -40px;animation-delay:${-i}s"><path d="M${x}-40v${h}" stroke="#3a2a1e" stroke-width="2"/><path d="M${x-19} ${h-40}h38v30h-38z" fill="#fffaf1"/><path d="M${x-15} ${h-36}h30v19h-30z" fill="${['#7cc8e4','#f6b6cb','#ffc438','#8fc96a'][i]}"/></g>`).join('')}`,sv:'255,225,160',at:'50% 32%',p:'pyl'};
Scena.M.podmostki??={v:`<path d="M-600-420h1600v350${Array.from({length:16},()=>'q-50 56-100 0').join('')}z" fill="#d92b57"/><path d="M-600-420h1600v336${Array.from({length:16},()=>'q-50 56-100 0').join('')}z" fill="#a81d42"/>${Array.from({length:17},(_,i)=>`<circle class="z-bulb" style="animation-delay:${-i*.4}s" cx="${-200+i*50}" cy="-30" r="5" fill="#ffc438"/>`).join('')}`,sv:'255,235,180',at:'50% 45%',p:'pyl'}}
const PLC=[['byuro',bureau],['lager',camp],['albom',album],['podmostki',stage]];
function scene(o={}){Object.assign(view,o);const s=$('scene');s.querySelector(':scope>svg')?.remove();s.insertAdjacentHTML('afterbegin',`<svg data-m="${PLC[les][0]}" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax meet">${PLC[les][1]()}</svg>`)}

/* ---------- задания: каждый раз другие ---------- */
const TOWN=['Rosebay','Oldbridge','Foxhill','Starport','Silverton','Appleford'];
const near=(k,all,n)=>{const o=[k];for(const x of mix(all))if(o.length<n&&!o.includes(x)&&!o.some(y=>(CLASH[x]||[]).includes(y)||(CLASH[y]||[]).includes(x)))o.push(x);return mix(o)};
/* не повторять то, что уже выпадало этому заданию, пока не кончатся варианты */
const used=new Map(),fresh=(a,f=x=>x,g='')=>{const k=g+a.map(f),u=used.get(k)||[];let left=a.filter(x=>!u.includes(f(x)));if(!left.length){left=a.filter(x=>f(x)!=u.at(-1));u.length=0}const x=R(left);u.push(f(x));used.set(k,u);return x};
const G={
hear(){const k=fresh(ALLW);return{sk:'hear',t:'hear',kind:'wx',k,o:near(k,ALLW,4),ear:1,txt:W[k][0],who:'parrot',h:'Что передают по радио?',x:'Послушай слово и найди нужную картинку.',why:`${B(W[k][0])} — ${W[k][1]}.`}},
place(clue){const o=near(R(BAD),ALLW,4),ks=some(o,3),tn=some(TOWN,3);return{sk:'word',t:'place',o,clue,rows:ks.map((k,i)=>({k,town:tn[i],txt:W[k][clue?4:3]})),who:'penguin',h:clue?'Записки без подсказок':'Погода на карте',x:clue?'Самого слова в записках нет. Прочитай и догадайся, что там было.':'Прочитай записки путешественников и поставь на карту погоду.'}},
ask(){const k=fresh(BAD),w=k=='thunder'?['thunder','and','lightning']:['a',W[k][0]];return{sk:'ask',t:'build',ans:['was','there',...w],extra:['did'],end:'?',say:wasQ(k),pic:k,secret:1,reply:'Yes, there was.',who:'penguin',h:'Задай вопрос',x:`Спроси путешественника, ${{drought:'была ли там засуха',flood:'было ли там наводнение',storm:'была ли там буря',thunder:'были ли там гром и молния'}[k]}.`,
bad:p=>p[0]=='there'?`Так начинают рассказ: ${B('There was…')} В вопросе ${B('was')} выходит вперёд.`:p.includes('did')?`${B('Did')} нужен, когда спрашивают о действии: Did you swim? Здесь спрашиваем, что там было, поэтому начинаем с ${B('was')}.`:p[0]!='was'?`Вопрос начинается с ${B('was')}.`:`Начало верное. Сразу после ${B('was')} идёт ${B('there')}, а потом погода${w[0]=='a'?` вместе с ${B('a')}`:''}.`}},
ans(){const real=fresh(BAD,x=>x,'ans'),yes=Math.random()<.5,q=yes?real:R(BAD.filter(k=>k!=real&&!(CLASH[real]||[]).includes(k)));return{sk:'ans',t:'pick',pic:real,say:wasQ(q),yes,who:'parrot',h:'Ответь по снимку',x:'На снимке видно, что было на самом деле.',
o:mix([['Yes, there was.',yes,`На снимке ${W[real][1]}. А спросили про ${acc(q)}.`],['No, there wasn’t.',!yes,`Посмотри на снимок: ${W[real][1]}. Именно об этом и спросили.`],[yes?'Yes, it did.':'No, it didn’t.',0,`${B('Did')} отвечает на вопрос, который начинался с did. Здесь вопрос начинался с ${B('Was there')}, в ответе те же слова.`]]),
why:yes?`Спросили ${B('Was there…?')}, отвечаем ${B('Yes, there was.')}`:`${B('Wasn’t')} — это короткое ${B('was not')}, «не было».`}},
talk(){const k=fresh(Object.keys(TALK)),a=R(TALK[k][3]);return{sk:'talk',t:'pick',say:a,said:1,who:'penguin',h:'О чём спросили?',x:'Радио шипело, и вопрос не расслышали. Остался только ответ. Найди вопрос.',o:mix(Object.keys(TALK)).map(j=>[TALK[j][0],j==k,`Это значит ${TALK[j][1]} ${TALK[j][2]}`]),why:`${B(TALK[k][0])} — ${TALK[k][1]}${k=='like'?` Слово ${B('like')} здесь не значит «нравиться».`:''}`}},
lie(){const real=fresh(BAD,x=>x,'ans'),oth=BAD.filter(k=>k!=real&&!(CLASH[real]||[]).includes(k)),tr=Math.random()<.35,q=tr?real:R(oth),z=R(oth.filter(k=>k!=q))||q;return{sk:'ans',t:'pick',pic:real,say:wasS(q),said:1,who:'magpie',h:tr?'Сорока клянётся, что не врёт':'Сорока несёт новость',x:'Сверь её слова со снимком и ответь.',
o:mix([[`Yes, there was ${W[q][2]}.`,tr,`На снимке ${W[real][1]}, а Сорока говорит про ${acc(q)}.`],[`No, there wasn’t. There was ${W[tr?z:real][2]}.`,!tr,`На этот раз Сорока права: на снимке ${W[real][1]}.`],tr?[`Yes, there did.`,0,`После ${B('there')} нужно ${B('was')}. ${B('Did')} говорит о действиях.`]:[`No, there didn’t. There was ${W[real][2]}.`,0,`Погода верная, но после ${B('there')} нужно ${B('wasn’t')}, а не ${B('didn’t')}.`]]),why:tr?`Сорока сказала правду: ${W[real][1]}.`:`Было не ${W[q][1]}, а ${W[real][1]}.`}},
item(){const k=fresh(KIT);return{sk:'gear',t:'hear',kind:'gear',k,o:mix([k,...some(KIT.filter(x=>x!=k),3)]),ear:1,txt:I[k][0],who:'bear',h:'Что назвал Медведь?',x:'Послушай слово и найди вещь.',why:`${B(I[k][0])} — ${I[k][1]}.`}},
riddle(){const k=fresh(KIT),no={blanket:['bag'],bag:['blanket','tent'],tent:['bag'],cup:['bottle','bowl'],bottle:['cup'],bowl:['plate','cup'],plate:['bowl']}[k]||[];return{sk:'gear',t:'hear',kind:'gear',k,o:mix([k,...some(KIT.filter(x=>x!=k&&!no.includes(x)),3)]),txt:I[k][2],who:'bear',h:'Загадка у костра',x:'Прочитай или послушай, о какой вещи говорит Медведь.',why:`${B(I[k][0])} — ${I[k][1]}. ${I[k][3]}.`}},
doit(o={}){const its=some(SMALL,5),n=o.n||2,ps=o.ps||some(Object.keys(PLACE),2),cmd=its.slice(0,n).map((i,j)=>[i,ps[j%ps.length]]);return{sk:'do',t:'do',its:mix(its),ps:mix(ps),cmd,who:'bear',h:'Лагерь перед сном',x:'Медведь просит навести порядок. Нажми на вещь, потом на место.',...o}},
to(){const x=fresh(TO,x=>x[1]);return{sk:'to',t:'build',ans:[x[0],x[1],'to',x[2],...x[4].split(' ')],extra:[x[3]],end:'.',say:toS(x),who:'bear',h:'Рассказ у костра',x:`Скажи по-английски: <b>«${x[5]}»</b>`,
bad:p=>p.includes(x[3])?`Прошлое уже показало слово ${B(x[1])}. После ${B('to')} берём простое действие: ${B(x[2])}, а не ${B(x[3])}.`:!p.includes('to')?`Между ${B(x[1])} и ${B(x[2])} нужно ${B('to')}.`:p[0]!=x[0]?`Начни с того, кто это делал: ${B(cap(x[0]))}.`:p[1]!=x[1]?`Сразу после ${B(cap(x[0]))} идёт ${B(x[1])}.`:`Действие стоит сразу после ${B('to')}: ${B('to '+x[2])}.`}},
asked(){const x=fresh(ASK,x=>x[0]);return{sk:'asked',t:'build',ans:['you','asked','me','to',x[0],...x[2].split(' ')],extra:[x[1]],end:'.',say:askS(x),before:[doS(x),WHATASK],who:'bear',h:'Медведь проверяет',x:'Он попросил, а теперь спрашивает, о чём. Ответь ему.',
bad:p=>p.includes(x[1])?`Прошлое уже показало слово ${B('asked')}. После ${B('to')} берём простое действие: ${B(x[0])}, а не ${B(x[1])}.`:!p.includes('to')?`Перед действием нужно ${B('to')}: ${B('to '+x[0])}.`:p[0]!='you'?`Просил Медведь, и ты говоришь это ему. Начни с ${B('You')}, «ты».`:p[2]!='me'?`Кого попросили? Меня. После ${B('asked')} сразу ${B('me')}.`:`После ${B('me')} идёт ${B('to')} и действие: ${B('to '+x[0])}.`}},
twist(){const x=fresh(ASK,x=>x[0]);return{sk:'asked',t:'pick',before:[doS(x)],say:WHATASK,who:'coon',h:'Енот путает просьбы',x:`Медведь попросил: «${x[3]}». Енот подсовывает неверные ответы. Найди правильный.`,
o:mix([[askS(x),1],[`You asked me ${x[0]} ${x[2]}.`,0,`Потерялось ${B('to')}: просят ${B('to '+x[0])}.`],[`You asked me to ${x[1]} ${x[2]}.`,0,`Прошлое уже показало слово ${B('asked')}. После ${B('to')} нужно простое ${B(x[0])}.`],[`I asked you to ${x[0]} ${x[2]}.`,0,'Это значит «я попросил тебя». А просил Медведь, и отвечают ему: You asked me.']]),why:`${B(askS(x))} — «Ты попросил меня ${x[3]}»`}}};
const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l3.200 7.200 7.800.8-5.900 5.200 1.700 7.800-6.800-4-6.800 4 1.700-7.800-5.900-5.200 7.800-.8z"/></svg>';
/* табло жюри: у всех разное число звёзд */
const board=(o,k)=>`<div class="board">${k?`<b lang="en">${cap(X[k][4])}</b>`:''}${Object.keys(o).map(a=>`<div aria-label="${Z[a][1]}: ${o[a]} из 5">${gear(a)}<span lang="en">${a}</span><i>${star.repeat(o[a])}</i></div>`).join('')}</div>`;
const st=n=>pl(n,'звезда','звезды','звёзд'),mems=n=>{for(;;){const ks=some(Object.keys(D),n),as=ks.map(k=>R(D[k][6]));if(new Set(as).size==n)return ks.map((k,i)=>[k,as[i]])}};
const rowS=(o)=>mix(Object.keys(o)).reduce((s,k)=>({...s,[k]:o[k]}),{});
Object.assign(G,{
past(){const k=fresh(Object.keys(D)),d=D[k],n=R(d[6]);return{sk:'past',t:'pick',pic:k,line:`When I was ${NUM[n]}, we <span class="gap">?</span> ${d[3]}.`,voice:memS(k,n),who:'turtle',h:'Подпиши фотографию',x:'Одно слово стёрлось. Какое подойдёт?',o:mix([[d[1],1],[d[0],0,`${B(d[0])} говорят о том, что бывает сейчас. А это уже прошло, об этом сказало ${B('was')}.`],[d[2],0,(k=='whale'?`${B('Seed')} — это «семя». `:`Слова ${B(d[2])} нет. `)+`${cap(B(d[0]).replace(/>(.)/,(m,c)=>'>'+c.toUpperCase()))} в прошедшем времени меняется целиком. Вспомни карточку.`]]),why:`${B(d[0])} сейчас, ${B(d[1])} в прошлом. Когда мне было ${RUN[n]}, ${d[4]}.`}},
age(n=3){const m=mems(n);return{sk:'age',t:'sort',lines:m.map(([k,a])=>memS(k,a)),its:mix(m).map(([k])=>({k,art:wx(k),ru:did(k)})),ps:m.map(x=>x[1]).sort((a,b)=>a-b).map(a=>({k:a,art:gear('c'+a,'class="pl"'),ru:RUN[a]})),ans:Object.fromEntries(m),who:'turtle',h:'Разложи альбом',x:'Прочитай подписи. Нажми на снимок, потом на торт с нужным возрастом.',hint:k=>{const a=m.find(x=>x[0]==k)[1];return`${B(cap(did(k)))}: ${D[k][4]}. В подписи сказано ${B('I was '+NUM[a])}. Сколько это лет?`},full:k=>`${B(NUM[m.find(x=>x[0]==k)[1]])} — это ${m.find(x=>x[0]==k)[1]}.`,why:[...m].sort((x,y)=>x[1]-y[1]).map(([k,a])=>`${cap(RUN[a])}: ${D[k][4]}.`).join('<br>')}},
old(){const [[k,a],[j,b]]=mems(2);return{sk:'age',t:'pick',pic:k,before:mix([memS(k,a),memS(j,b)]),say:howQ(k),who:'turtle',h:'Сколько лет было?',x:'Прочитай две подписи и ответь на вопрос под ними.',o:mix([[`I was ${NUM[a]}.`,1],[`I was ${NUM[b]}.`,0,`Столько было, когда ${D[j][4]}. А спросили про другое: ${B(D[k][1]+' '+D[k][3])}.`],[cap(did(k))+'.',0,`Это ответ на вопрос «что было?». А ${B('How old')} значит «сколько лет».`]]),voice:`I was ${NUM[a]}.`,why:`${B('How old were you?')} — «Сколько тебе было лет?» Ответ: ${B('I was '+NUM[a]+'.')}`}},
when(){const k=fresh(Object.keys(D)),d=D[k],n=R(d[6]),w=NUM[n],x=R(['me',d[0]]);return{sk:'when',t:'build',ans:['when','i','was',w,',','we',d[1],d[3]],alt:['we',d[1],d[3],'when','i','was',w],extra:[x],end:'.',say:memS(k,n),altSay:memR(k,n),pic:k,who:'turtle',h:'Расскажи историю',x:`Скажи по-английски: <b>«Когда мне было ${RUN[n]}, ${d[4]}.»</b> Запятая здесь тоже карточка.`,
bad:p=>{const c=p.indexOf(','),q=p.indexOf('when');return p.includes('me')?`О возрасте по-английски говорят от «я»: ${B('I was '+w)}. Слово ${B('me')} не нужно.`:p.includes(d[0])?`Это уже прошло, поэтому не ${B(d[0])}, а ${B(d[1])}.`:q<0?`Нужно слово ${B('when')}, «когда».`:q==0&&c<0?`${B('When')} стоит впереди, значит, между частями нужна запятая.`:q>0&&c>=0?`${B('When')} стоит в середине, запятая здесь не нужна.`:q==0&&p.slice(0,4).join(' ')=='when i was '+w&&c!=4?`Запятая ставится там, где кончилась часть с ${B('when')}: после ${B(w)}.`:`В каждой части сначала кто, потом действие: ${B('I was '+w)}, ${B('we '+d[1])}.`}}},
join(){const m=some(HALF,3);return{sk:'join',t:'join',rows:m,o:mix(m.map(x=>x[1])),who:'turtle',h:'Склей половинки',x:'Подписи порвались пополам. Нажми на вторую половинку, и она встанет к первой.'}},
talent(){const k=fresh(Object.keys(X));return{sk:'tal',t:'hear',kind:'tal',k,o:mix([k,...some(Object.keys(X).filter(x=>x!=k),3)]),ear:1,txt:X[k][0],who:'lion',h:'Кто следующий?',x:'Послушай, что объявил Лев, и найди номер на афише.',why:`${B(X[k][0])} — ${X[k][1]}.`}},
guess(){const k=fresh(Object.keys(X)),no={acrobatics:['cartwheels','dancing'],cartwheels:['acrobatics','dancing'],dancing:['instruments','acrobatics'],instruments:['dancing'],sculptures:['portraits'],portraits:['sculptures'],poetry:['jokes'],jokes:['poetry','tricks'],tricks:['jokes']}[k]||[];return{sk:'tal',t:'hear',kind:'tal',k,o:mix([k,...some(Object.keys(X).filter(x=>x!=k&&!no.includes(x)),3)]),txt:X[k][2],who:'lion',h:'Загадка ведущего',x:'О каком номере говорит Лев?',why:`${B(X[k][0])} — ${X[k][1]}. ${X[k][3]}.`}},
ing(){const k=fresh(Object.keys(X)),[b,...rest]=X[k][0].split(' '),g=X[k][4].split(' ')[0],t=rest.join(' ');return{sk:'ing',t:'pick',pic:k,line:`I’m good at <span class="gap">?</span>${t?' '+t:''}.`,voice:goodAt(k),who:'lion',h:'Представь артиста',x:`Артист хочет сказать, что хорошо умеет ${X[k][1]}.`,o:mix([[g,1],[b,0,`После ${B('good at')} к действию добавляем <b lang="en" style="white-space:nowrap">-ing</b>: не ${B(b)}, а ${B(g)}.`],['to '+b,0,`${B('To')} здесь лишнее. После ${B('at')} действие получает <b lang="en" style="white-space:nowrap">-ing</b>: ${B(g)}.`]]),why:`${B(goodAt(k))} После ${B('good at')} действие с <b lang="en" style="white-space:nowrap">-ing</b>.`}},
pod(){const [a,b,c]=some(ZOO,3),k=R(Object.keys(X)),v=N(0,2),cl=[[theK(a,'best'),than(c,'worse',b)],[theK(c,'worst'),than(a,'better',b)],[than(b,'better',c),than(b,'worse',a)]][v],ord={[a]:1,[b]:2,[c]:3};return{sk:'cmp',t:'sort',lines:mix(cl),its:mix([a,b,c]).map(z=>({k:z,art:gear(z),ru:Z[z][1]})),ps:[1,2,3].map(n=>({k:n,art:gear('p'+n,'class="pl"'),ru:n+' место'})),ans:ord,who:'lion',h:'Кому какое место?',x:`Лев подвёл итог в номере «${X[k][1]}». Поставь артистов на пьедестал.`,
hint:()=>[`${B('The best')} — лучше всех, это первое место. ${B('Worse than')} значит «хуже, чем».`,`${B('The worst')} — слабее всех, это третье место. ${B('Better than')} значит «лучше, чем».`,`Здесь дважды говорят про одного артиста: ${Z[b][1]} лучше, чем ${Z[c][1]}, но хуже, чем ${Z[a][1]}. Где тогда ${Z[b][1]}?`][v],full:z=>`Место для артиста ${B(z)}: ${ord[z]}.`,why:`1 место: ${Z[a][1]}, 2 место: ${Z[b][1]}, 3 место: ${Z[c][1]}.`}},
who(){const zs=some(ZOO,3),sc=some([1,2,3,4,5],3),o=Object.fromEntries(zs.map((z,i)=>[z,sc[i]])),w=fresh(['better','worse','best','worst']),two=/er|se$/.test(w)&&w!='worst',up=w=='better'||w=='best',c=(two?zs.slice(0,2):zs).sort((x,y)=>ZOO.indexOf(x)-ZOO.indexOf(y)),a=[...c].sort((x,y)=>up?o[y]-o[x]:o[x]-o[y])[0],ru={better:'лучше из двоих',worse:'слабее из двоих',best:'лучше всех',worst:'слабее всех'}[w];return{sk:'who',t:'pick',board:board(o,R(Object.keys(X))),say:two?whoQ(w,...c):whoQ(w),who:'lion',h:'Вопрос из зала',x:'Посмотри на звёзды жюри и ответь.',o:zs.map(z=>[`The ${z} is.`,z==a,!c.includes(z)?`Спросили только про двоих: ${c.map(x=>B(x)).join(' и ')}.`:`${B((two?'':'the ')+w)} значит «${ru}». У ${Z[z][2]} ${st(o[z])}, посмотри на остальных.`]),why:`${B((two?'':'the ')+w)} — ${ru}. У ${Z[a][2]} ${st(o[a])}.`}},
cmp(){const x=fresh(CMP,x=>x.join()),[a,w,b,k]=x,hi=N(4,5),lo=N(1,3),s=w=='better'?[hi,lo]:[lo,hi],e=w=='better'?'good':'bad';return{sk:'cmp',t:'build',board:board(rowS({[a]:s[0],[b]:s[1]}),k),ans:['the '+a,'is',w,'than','the '+b,'at '+X[k][4]],alt:['the '+a,'is',w,'at '+X[k][4],'than','the '+b],extra:[e],end:'.',say:cmpS(x),altSay:cmpR(x),who:'lion',h:'Сравни артистов',x:'Посмотри на звёзды жюри и собери фразу для афиши.',
bad:p=>p.includes(e)?`Когда сравнивают двоих, ${B(e)} превращается в ${B(w)}.`:!p.includes('than')?`Чтобы сказать «чем», нужно ${B('than')}.`:p[0]=='the '+b?`Проверь звёзды: у ${Z[b][2]} ${st(s[1])}, у ${Z[a][2]} ${st(s[0])}. ${B(cap(w))} значит «${w=='better'?'лучше':'хуже'}».`:`Порядок такой: кто, ${B('is '+w)}, ${B('than')} и с кем сравниваем.`}},
brag(){const [a,b]=some(ZOO,2),k=fresh(Object.keys(X),x=>x,'brag'),tr=Math.random()<.35,s=tr?[N(1,2),3,5]:[5,N(1,2),N(3,4)],o=rowS({[a]:s[0],[b]:s[1],rooster:s[2]});if(tr)o[a]=s[0];return{sk:'cmp',t:'pick',board:board(o,k),say:brag(k),said:1,who:'rooster',h:tr?'Петух опять хвастается':'Петух выходит на сцену',x:'Проверь его слова по звёздам и ответь.',
o:tr?mix([['Yes, you’re the best.',1],[`No, the ${a} is better than you.`,0,`У ${Z[a][2]} ${st(o[a])}, а у петуха ${st(5)}. На этот раз он прав.`],['Yes, you’re the better.',0,`${B('Better')} сравнивает двоих. Лучший из всех — ${B('the best')}.`]]):mix([[`No, the ${a} is better than you.`,1],['Yes, you’re the best.',0,`У петуха ${st(o.rooster)}, но у кого-то больше.`],[`No, the ${a} is good than you.`,0,`Перед ${B('than')} нужно ${B('better')}, а не ${B('good')}.`]]),voice:tr?'Yes, you’re the best.':`No, the ${a} is better than you.`,why:tr?`${B('The best')} — лучше всех. У петуха ${st(5)}.`:`У ${Z[a][2]} ${st(5)}, у петуха ${st(o.rooster)}.`}}});
const acc=k=>({drought:'засуху',flood:'наводнение',storm:'бурю',thunder:'гром и молнию'})[k];
const boss=(g,n,o)=>()=>({...g(),...o,boss:n});
const LESSON1=[
()=>({t:'say',who:'parrot',pic:'storm',h:'Ветер в бюро путешествий',x:'Ветер влетел в окно и сдул с карты всю погоду. Туристы ждут, а записки путешественников написаны по-английски. Поможешь разобраться?',btn:'Помочь'}),
()=>({t:'touch',kind:'wx',ks:SEAS,who:'parrot',h:'Времена года',x:'Нажми на каждую картинку. За окном сменится время года.',note:`Осень в учебнике ${B('fall')}. В Британии говорят ${B('autumn')}.`}),
()=>({t:'touch',kind:'wx',ks:['monsoon','drought','flood','storm','thunder'],who:'parrot',h:'Трудная погода',x:'Теперь то, о чём путешественников надо предупреждать.'}),
()=>({...G.place(),sk:'',h:'Первые записки'}),
()=>({t:'flip',who:'penguin',pic:'storm'}),
G.hear,()=>G.place(),G.ask,G.ans,G.talk,G.ask,
()=>({t:'say',who:'magpie',pic:'thunder',h:'Прилетела Сорока!',x:'Она разносит по городу новости о погоде, но половину выдумывает. Три верных ответа, и ей придётся говорить правду.',btn:'Проверить Сороку'}),
boss(G.lie,3),boss(G.ask,2,{who:'magpie'}),boss(()=>G.place(1),1,{who:'magpie'}),
()=>({t:'end',who:'magpie',pic:'summer'})];
const LESSON2=[
()=>({t:'say',who:'bear',h:'Завтра в поход',x:'Медведь-вожатый собирает отряд. Говорит он только по-английски, а рюкзак ещё пустой. Соберём его вместе?',btn:'Собираться'}),
()=>({t:'touch',kind:'gear',ks:['tent','bag','blanket','backpack','map'],who:'bear',h:'Для ночёвки',x:'Нажми на каждую вещь, и Медведь её назовёт.'}),
()=>({t:'touch',kind:'gear',ks:['flashlight','bottle','cup','bowl','plate'],who:'bear',h:'Посуда и свет',x:'Ещё пять вещей, без которых в лесу трудно.'}),
()=>({...G.doit({ps:['backpack']}),sk:'',h:'Собери рюкзак',x:'Нажми на вещи, которые просит Медведь, потом на рюкзак.'}),
()=>({t:'to',who:'bear'}),
G.item,G.riddle,G.to,()=>G.doit(),G.asked,G.to,
()=>({t:'say',who:'coon',h:'Енот унёс фонарик!',x:'Енот-проказник прячет вещи и путает просьбы. Он всё вернёт, если дать три верных ответа.',btn:'Догнать Енота'}),
boss(G.twist,3),boss(()=>G.doit({n:3,ear:1,h:'Команды в темноте',x:'Енот погасил свет. Послушай Медведя и разложи вещи.'}),2,{who:'coon'}),boss(G.to,1,{who:'coon',h:'Последнее слово'}),
()=>({t:'end',who:'coon'})];
const LESSON3=[
()=>({t:'say',who:'turtle',h:'Рассыпался альбом',x:'Старая Черепаха хранит снимки с самого детства. Альбом упал, фотографии перемешались, а подписи написаны по-английски. Поможешь собрать?',btn:'Собирать'}),
()=>({t:'touch',kind:'mem',ks:Object.keys(D),who:'turtle',h:'Слова, которые меняются',x:'Нажми на снимок. Слово на нём уйдёт в прошлое.'}),
()=>({...G.age(2),sk:'',h:'Первая страница'}),
()=>({t:'half',who:'turtle',pic:'sea'}),
G.past,()=>G.age(),G.when,G.join,G.past,G.old,G.when,
()=>({t:'say',who:'moth',h:'Прилетела Моль!',x:'Она грызёт бумагу, и в подписях уже дырки. Моль улетит, если вернуть на место три подписи.',btn:'Спасать альбом'}),
boss(G.past,3,{who:'moth',h:'Моль съела слово',x:'Верни его на место.'}),boss(G.join,2,{who:'moth'}),boss(G.when,1,{who:'moth',h:'Последняя подпись'}),
()=>({t:'end',who:'moth',pic:'kite'})];
const LESSON4=[
()=>({t:'say',who:'lion',h:'Сегодня шоу талантов',x:'Лев ведёт концерт на английском, а афиша ещё пустая. Познакомимся с артистами и поможем жюри?',btn:'На сцену'}),
()=>({t:'touch',kind:'tal',ks:['juggle','tricks','jokes','poetry','instruments'],who:'lion',h:'Первое отделение',x:'Нажми на номер, и Лев его объявит.'}),
()=>({t:'touch',kind:'tal',ks:['portraits','sculptures','dancing','cartwheels','acrobatics'],who:'lion',h:'Второе отделение',x:'Ещё пять номеров.'}),
()=>({...G.pod(),sk:'',h:'Первый пьедестал'}),
()=>({t:'deg',who:'lion'}),
G.talent,G.ing,G.pod,G.who,G.cmp,G.guess,
()=>({t:'say',who:'rooster',h:'Петух-хвастун!',x:'Он выбежал на сцену без очереди и кричит, что он лучший во всём. Три верных ответа, и шоу пойдёт дальше.',btn:'Проверить Петуха'}),
boss(G.brag,3),boss(G.pod,2,{who:'rooster'}),boss(G.cmp,1,{who:'rooster',h:'Последняя афиша'}),
()=>({t:'end',who:'rooster'})];
const POOL={past:[G.past],age:[()=>G.age(),G.old],when:[G.when],join:[G.join],tal:[G.talent,G.guess],ing:[G.ing],cmp:[G.pod,G.cmp],who:[G.who],word:[()=>G.place(),()=>G.place(1)],hear:[G.hear],ask:[G.ask],ans:[G.ans,G.lie],talk:[G.talk],gear:[G.item,G.riddle],do:[()=>G.doit()],to:[G.to],asked:[G.asked,G.twist]};

/* ---------- состояние ---------- */
const L=[
{n:LES[0],d:'Погода и вопросы о поездке',st:LESSON1,hp:n=>'Сорока ещё спорит: '+pl(n,'ответ','ответа','ответов'),end:['Погода снова на карте!','Сорока теперь сначала смотрит в окно, а потом рассказывает.']},
{n:LES[1],d:'Вещи для похода и просьбы',st:LESSON2,hp:n=>'До фонарика осталось: '+pl(n,'ответ','ответа','ответов'),end:['Отряд готов!','Енот вернул фонарик и попросился в поход.']},
{n:LES[2],d:'When I was six и слова о прошлом',st:LESSON3,hp:n=>'Моль ещё грызёт: '+pl(n,'подпись','подписи','подписей'),end:['Альбом собран!','Моль получила старую газету и больше не трогает снимки.']},
{n:LES[3],d:'Кто что умеет и кто лучше',st:LESSON4,hp:n=>'Петух ещё спорит: '+pl(n,'ответ','ответа','ответов'),end:['Шоу удалось!','Петух понял, что хвалить других тоже приятно, и объявил следующий номер.']}];
const SOON=[['Кухни мира','Что едят в разных странах'],['Большой оркестр','Как звучат инструменты']];
const KEY='atlas-eng';let A={c:-1,L:L.map(()=>({i:0,s:{}}))},LESSON=LESSON1;
let S=A.L[0],T={},train=null,first=true,ti=0,miss=0,after=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch{}};
const mark=ok=>{if(T.sk&&first){const m=S.s[T.sk]??=[0,0];m[1]++;if(ok)m[0]++;save()}first=false;if(!ok)miss++};
const list=()=>train||LESSON,idx=()=>train?ti:S.i;
const open=c=>{train=null;A.c=c;if(c<0){save();return home()}les=c;S=A.L[c];LESSON=L[c].st;$('ttl').hidden=true;$('map').textContent='Карта';$('dots').hidden=false;save();show()};
function home(){Golos.stop();T={t:'map'};les=0;$('ttl').hidden=false;$('map').textContent='Атлас';$('dots').hidden=true;$('scene').className='';scene({who:'parrot',happy:true,pic:'summer',item:0});$('panel').scrollTop=0;
$('in').innerHTML='<h2>Бюро путешествий</h2>'+L.map((l,i)=>{const p=A.L[i],n=l.st.length-1,e=Object.values(p.s).reduce((s,x)=>[s[0]+x[0],s[1]+x[1]],[0,0]);return`<button class="stop ${p.d?'done':''}" data-l="${i}"><i>${i+1}</i><div><b>${l.n}</b><span>${l.d}. ${p.i==n?`Пройден${e[1]?`, с первой попытки ${e[0]} из ${e[1]}`:''}`:p.i?`Продолжить, шаг ${p.i+1} из ${n+1}`:p.d?'Пройден, можно ещё раз':'Начать'}</span></div></button>`}).join('')+SOON.map((l,i)=>`<button class="stop" disabled><i>${L.length+i+1}</i><div><b>${l[0]}</b><span>${l[1]}. Скоро</span></div></button>`).join('');
$('in').querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>{beep(520);open(+e.dataset.l)})}
function next(){if(train){ti++;if(ti>=train.length){train=null;S.i=LESSON.length-1}}else S.i=Math.min(S.i+1,LESSON.length-1);save();show()}
function show(){Golos.stop();clearTimeout(after);T=list()[idx()]();first=true;miss=0;$('dots').innerHTML=list().map((_,i)=>`<i class="${i<=idx()?'on':''}"></i>`).join('');
$('scene').className=/say|end|touch/.test(T.t)?'':'sm';scene({who:T.who,happy:T.t=='end',pic:T.t=='say'||T.t=='end'||T.t=='flip'?T.pic:'',item:0});$('panel').scrollTop=0;
const hp=T.boss?`<p><span class="known">${L[A.c].hp(T.boss)}</span></p>`:'';
$('in').innerHTML=(T.h?`<h2>${T.h}</h2><p>${T.x}</p>${hp}`:'')+'<div id="w"></div><div id="fb"></div>';UI[T.t]();$('in').classList.remove('turn');void $('in').offsetWidth;$('in').classList.add('turn')}
const btn=(txt,fn,cls='')=>{const b=document.createElement('button');b.className='go '+cls;b.textContent=txt;b.onclick=fn;return b};
const el=(tag,cls,html='')=>{const e=document.createElement(tag);e.className=cls;e.innerHTML=html;return e};
function fb(ok,head,txt){$('fb').innerHTML=`<div class="fb ${ok?'ok':''}"><b>${head}</b>${txt}</div>`;ok?Zvuk.yes():Zvuk.no();if(ok)$('fb').append(btn('Дальше',next));$('fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
/* голос звучит чуть позже сигнала «верно», чтобы не накладываться */
const later=l=>{clearTimeout(after);after=setTimeout(()=>Golos.say(l),450)};
const win=(txt,voice)=>{mark(true);scene({happy:true});party(T.boss?18:9);fb(true,R(['Получилось!','Верно!','Точно!']),txt);if(voice)later(voice)};
const lose=(h,txt)=>{mark(false);fb(false,h,txt)};
const clr=()=>$('fb').innerHTML='';

/* предмет перелетает на новое место: rect снят до перерисовки, el уже на месте */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,glide=(rect,el)=>{if(calm||!rect||!el)return;const b=el.getBoundingClientRect();if(!b.width)return;const x=rect.x+rect.width/2-b.x-b.width/2,y=rect.y+rect.height/2-b.y-b.height/2,k=Math.max(.6,Math.min(1.800,rect.width/b.width));
el.style.position='relative';el.style.zIndex=3;el.animate([{transform:`translate(${x}px,${y}px) scale(${k})`},{transform:`translate(${x*.35}px,${y*.35-26}px) scale(${(k+1)/2}) rotate(${x>0?6:-6}deg)`,offset:.55},{transform:'none'}],{duration:380,easing:'cubic-bezier(.3,.7,.3,1)'})};
/* ---------- голос на экране ---------- */
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h4l5 4.500v-14l-5 4.500z" fill="currentColor"/><path d="M16.500 9q2 3 0 6M19.500 6.500q3.500 5.500 0 11"/></svg>';
/* строка с кнопками. hide: слова спрятаны, пока их можно услышать. Нет голоса или звук выключен: слова видны сразу */
function voice(lines,hide,auto=true){const box=el('div',''),txt=el('p','eng',[].concat(lines).map(E).join('<br>')),row=el('div','voice'),note=el('p','note');
const reveal=why=>{txt.hidden=false;row.querySelector('.show')?.remove();note.textContent=why||'';note.hidden=!why};
const play=slow=>Golos.say(lines,{slow,fail:()=>reveal(Zvuk.on?'Голос сейчас не слышно, поэтому слова написаны.':'Звук выключен, поэтому слова написаны.')});
const b=(t,fn,c='')=>{const x=el('button',c,t);x.onclick=fn;row.append(x);return x};
txt.hidden=!!hide;note.hidden=true;b(SPK+'Послушать',()=>play());b('Медленно',()=>play(true),'lo');if(hide)b('Текст',()=>reveal(),'lo show');box.append(txt,note,row);
if(!Golos.can(lines)){reveal(Zvuk.on?hide?'Голоса на этом устройстве нет, поэтому слова написаны.':'':hide?'Звук выключен, поэтому слова написаны.':'');if(Zvuk.on)row.remove()}else if(auto)play();
return box}
const sp=t=>Golos.can(t)?`<button class="sp" data-say="${t}" aria-label="Послушать">${SPK}</button>`:'';
const spOn=()=>$('w').querySelectorAll('[data-say]').forEach(e=>e.onclick=()=>Golos.say(e.dataset.say));
const art=(kind,k)=>kind=='gear'?gear(k):wx(k),word=(kind,k)=>kind=='mem'?[[D[k][0],D[k][1]],`${D[k][0]}, ${D[k][5]}`]:({wx:W,gear:I,tal:X})[kind][k];
const NOISE={monsoon:()=>Zvuk.pour(2),flood:()=>Zvuk.pour(0),storm:Zvuk.sail,thunder:Zvuk.knock};

const UI={
say(){$('w').append(btn(T.btn,next))},

touch(){const seen=new Set(),g=el('div','cards '+(T.ks.length>4?'c3 ':'')+(T.kind=='gear'?'gear':''),T.ks.map(k=>`<button data-o="${k}">${art(T.kind,k)}<b lang="en">${T.kind=='mem'?D[k][0]:word(T.kind,k)[0]}</b><span></span></button>`).join(''));$('w').append(g);
const go=btn('',next),paint=()=>{const n=T.ks.length-seen.size;go.disabled=n>0;go.textContent=n?`Осталось: ${n}`:'Дальше'};paint();
if(T.note)$('w').append(el('p','note',T.note));$('w').querySelector('.note')?.style.setProperty('margin-top','10px');$('w').append(go);
g.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const k=e.dataset.o;seen.add(k);e.classList.add('seen');e.querySelector('span').textContent=word(T.kind,k)[1];if(T.kind=='mem')e.querySelector('b').textContent=D[k][1];scene(T.kind=='gear'?{item:k}:{pic:k});if(Golos.can(word(T.kind,k)[0]))Golos.say(word(T.kind,k)[0]);else(NOISE[k]||(()=>beep(440)))();paint()})},

hear(){$('w').append(voice(T.txt,T.ear));const g=el('div','cards '+(T.kind=='gear'?'gear':''),T.o.map((k,i)=>`<button data-o="${k}" aria-label="Картинка ${i+1}">${art(T.kind,k)}</button>`).join(''));$('w').append(g);
g.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const k=e.dataset.o,w=word(T.kind,k);if(k==T.k){g.querySelectorAll('button').forEach(b=>b.disabled=b!=e);e.onclick=null;e.classList.add('sel');scene(T.kind=='gear'?{item:k}:{pic:k});return win(T.why,w[0])}
e.disabled=true;lose('Это другое',`Здесь ${B(w[0])}, ${w[1]}. ${T.ear?'Послушай ещё раз.':'Прочитай ещё раз.'}`)})},

place(){const p=T.rows.map(()=>null);let at=0,done=false,bad=[];const draw=()=>{const y=$('w');y.innerHTML=T.rows.map((r,i)=>`<div class="bill ${bad.includes(i)?'bad':''}"><p><small lang="en">${r.town}</small><br>${sp(r.txt)}${E(r.txt)}</p><button class="slot ${!done&&at==i?'at':''}" data-s="${i}" ${done?'disabled':''} aria-label="${r.town}: ${p[i]?W[p[i]][1]:'погода не выбрана'}">${p[i]?wx(p[i]):'?'}</button></div>`).join('')+(done?'':`<div class="cards c5" style="grid-template-columns:repeat(4,minmax(0,1fr))">${T.o.map(k=>`<button data-o="${k}" aria-label="${W[k][1]}" ${p.includes(k)?'class="seen"':''}>${wx(k)}</button>`).join('')}</div>`);spOn();
y.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{at=+e.dataset.s;beep(420);draw()});
y.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const k=e.dataset.o,was=p.indexOf(k);if(was>=0)p[was]=null;const to=at,q=e.getBoundingClientRect();p[at]=k;bad=[];const n=p.indexOf(null);if(n>=0)at=n;(NOISE[k]||(()=>beep(480)))();clr();scene({pic:k});draw();glide(q,y.querySelector(`[data-s="${to}"]`))});
if(!done)y.append(btn('Проверить',()=>{if(p.includes(null))return fb(false,'Не все записки разобраны','Нажми на картинку, и она встанет к записке.');
bad=T.rows.map((r,i)=>i).filter(i=>T.rows[i].k!=p[i]);if(!bad.length){done=true;draw();return win(T.rows.map(r=>T.clue?`${B(r.town)}: ${W[r.k][5]}. Это ${B(W[r.k][0])}.`:`${B(W[r.k][0])} — ${W[r.k][1]}.`).join('<br>'))}
const r=T.rows[bad[0]];at=bad[0];draw();lose(bad.length>1?'Две записки спорят с картой'.replace('Две',bad.length>2?'Три':'Две'):'Одна записка спорит с картой',T.clue?miss?`${r.town}: ${W[r.k][5].toLowerCase()}. Какая это погода?`:`Перечитай записку из ${r.town}. Что там видели?`:`В записке из ${r.town} есть слово ${B(W[r.k][0])}. Это ${W[r.k][1]}.`)}))};draw()},

build(){if(T.board)$('w').append(el('div','',T.board));if(T.before)$('w').append(voice(T.before));const box=el('div','');$('w').append(box);
const tiles=mix([...T.ans,...T.extra].map((w,i)=>({w,i})));let p=[],done=false;
const draw=()=>{const shown=w=>w=='i'?'I':w;box.innerHTML=`<div class="line" aria-label="Твоя фраза">${p.map((t,i)=>`<button class="tile" lang="en" data-p="${i}" ${done?'disabled':''}>${i?shown(t.w):cap(t.w)}</button>`).join('')}${p.length?`<span class="end">${T.end}</span>`:'<span class="note" style="margin:0;padding:0 6px">Нажимай на слова по порядку</span>'}</div>`+(done?'':`<div class="bank">${tiles.filter(t=>!p.includes(t)).map(t=>`<button class="tile" lang="en" data-t="${t.i}" data-w="${t.w}">${shown(t.w)}</button>`).join('')}</div>`);
box.querySelectorAll('[data-t]').forEach(e=>e.onclick=()=>{const q=e.getBoundingClientRect();p.push(tiles.find(t=>t.i==e.dataset.t));beep(380+30*p.length);clr();draw();glide(q,box.querySelector(`[data-p="${p.length-1}"]`))});
box.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const q=e.getBoundingClientRect(),[t]=p.splice(+e.dataset.p,1);beep(320);clr();draw();glide(q,box.querySelector(`[data-t="${t.i}"]`))});
if(!done)box.append(btn('Сказать',()=>{const w=p.map(t=>t.w);if(!w.length)return fb(false,'Пока тишина','Нажимай на слова, и они встанут в строку.');
const alt=T.alt&&w.join(' ')==T.alt.join(' ');if(alt||w.join(' ')==T.ans.join(' ')){done=true;draw();if(T.pic)scene({pic:T.pic});return win((T.reply?`${E(T.say)}<br>Путешественник отвечает: ${B(T.reply)}`:B(alt?T.altSay:T.say)),T.reply?[T.say,T.reply]:alt?T.altSay:T.say)}
const odd=w.some(x=>T.extra.includes(x)),short=!odd&&[T.ans,T.alt||[]].some(a=>w.length<a.length&&a.slice(0,w.length).join(' ')==w.join(' '));
if(short)return fb(false,'Начало верное','Фраза ещё не закончена, добавь слова.');
const hint=T.bad(w);lose(miss>1?'Вот как это звучит':'Почти',miss>1?`${hint}<br>Собери так: ${B(T.say)}`:hint)}))};draw()},

pick(){if(T.pic)$('w').append(el('div','photo',wx(T.pic)));
if(T.board)$('w').append(el('div','',T.board));$('w').append(T.line?el('p','eng',E(T.line)):voice(T.before?[...T.before,T.say]:T.say));const g=el('div','opts',T.o.map((o,i)=>`<button data-o="${i}" lang="en">${o[0]}</button>`).join(''));$('w').append(g);if(T.pic)scene({pic:T.pic});
g.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const o=T.o[e.dataset.o];if(o[1]){g.querySelectorAll('button').forEach(b=>b.disabled=true);e.classList.add('good');return win(T.why,T.voice?T.voice:/did\.$/.test(o[0])&&!/I did/.test(o[0])?null:o[0].match(/^No, there wasn’t\. .+/)?['No, there wasn’t.',o[0].slice(18)]:o[0])}
e.disabled=true;e.style.opacity=.5;lose('Пока не то',o[2])})},

/* разложить по местам: у каждой вещи своё место, на месте одна вещь */
sort(){$('w').append(voice(T.lines));const box=el('div','');$('w').append(box);const p={};let cur=null,done=false;const it=k=>T.its.find(x=>x.k==k);
const draw=()=>{box.innerHTML=`<div class="cards c3 ${T.its[0].art.includes('class="wx"')?'':'heads'}">${T.its.map(x=>`<button data-o="${x.k}" class="${cur==x.k?'sel':''}" ${p[x.k]||done?'disabled':''} aria-label="${x.ru}">${x.art}</button>`).join('')}</div><div class="spots ord">${T.ps.map(s=>{const x=T.its.find(x=>p[x.k]==s.k);return`<button data-p="${s.k}" class="${cur?'on':''}" ${done?'disabled':''} aria-label="${s.ru}${x?': '+x.ru:''}"><div class="got">${x?x.art:''}</div>${s.art}</button>`}).join('')}</div>`;
box.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const k=e.dataset.o;cur=cur==k?null:k;beep(460);clr();if(WX[k])scene({pic:k});draw()});
box.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const s=T.ps.find(s=>s.k==e.dataset.p).k,was=T.its.find(x=>p[x.k]==s);clr();if(!cur&&!was)return fb(false,'Сначала картинка','Нажми на неё, потом на место.');const q=(cur?box.querySelector(`[data-o="${cur}"] svg`):e.querySelector('.got svg')).getBoundingClientRect(),mv=cur;if(was)delete p[was.k];if(cur){p[cur]=s;cur=null;Zvuk.tap(300)}else beep(260);draw();glide(q,box.querySelector(mv?`[data-p="${s}"] .got svg`:`[data-o="${was.k}"] svg`))});
if(!done)box.append(btn('Проверить',()=>{if(Object.keys(p).length<T.its.length)return fb(false,'Разложено не всё','Нажми на картинку, потом на её место.');
const bad=T.its.find(x=>p[x.k]!=T.ans[x.k]);if(!bad){done=true;draw();return win(T.why)}
lose('Пока не сходится',T.hint(bad.k)+(miss>1?'<br>'+T.full(bad.k):''))}))};draw()},

join(){const p=T.rows.map(()=>null);let at=0,done=false,bad=[];const draw=()=>{const y=$('w');y.innerHTML=T.rows.map((r,i)=>`<div class="half ${bad.includes(i)?'bad':''}"><b lang="en">${r[0]}</b><button class="${!done&&at==i?'at':''}" data-s="${i}" lang="en" ${done?'disabled':''}>${p[i]||'…'}</button></div>`).join('')+(done?'':`<div class="opts">${T.o.filter(o=>!p.includes(o)).map(o=>`<button data-o="${T.o.indexOf(o)}" lang="en">${o}</button>`).join('')}</div>`);
y.querySelectorAll('[data-s]').forEach(e=>e.onclick=()=>{at=+e.dataset.s;p[at]=null;bad=[];beep(420);clr();draw()});
y.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{const to=at,q=e.getBoundingClientRect();p[at]=T.o[e.dataset.o];bad=[];const n=p.indexOf(null);if(n>=0)at=n;beep(480);clr();draw();glide(q,y.querySelector(`[data-s="${to}"]`))});
if(!done&&!p.includes(null))y.append(btn('Проверить',()=>{bad=T.rows.map((r,i)=>i).filter(i=>p[i]!=T.rows[i][1]);if(!bad.length){done=true;draw();return win(T.rows.map(r=>r[2]+'.').join('<br>'),T.rows.map(r=>r[0]+' '+r[1]))}
const r=T.rows[bad[0]];draw();lose('Половинки от разных историй',miss?`${r[2]}. Найди такое продолжение.`:`Начало ${B(r[0])} значит «${r[2].split(',')[0]}…». Что могло быть дальше?`)}))};draw()},

half(){let q=false;$('w').innerHTML=`<h2>Секрет слова when</h2><p>${B('When')} — это «когда». Стоит впереди, ставь запятую. Стоит в середине, запятая не нужна.</p><div class="swap" id="ru"></div><p style="text-align:center">Когда мне было шесть лет, мы поехали на море.</p><p>О возрасте говорят ${B('I was six')}, без слова «лет».</p>`;
const d=()=>$('ru').innerHTML=(q?['We went to the sea','*when I was six.']:['*When I was six,','we went to the sea.']).map(w=>`<span class="tile ${w[0]=='*'?'hot':''}" lang="en">${w.replace('*','')}</span>`).join('');d();
$('w').append(btn('Поменять местами',()=>{q=!q;beep(q?620:440);d();Golos.say(q?memR('sea',6):memS('sea',6))},'alt'),btn('Понятно, к альбому',next))},

deg(){let i=0;const o={fox:5,owl:3,frog:1},V=[['owl','better',than('owl','better','frog'),'Сова лучше, чем лягушка. Сравнили двоих.'],['fox','the best',theK('fox','best'),'Лиса лучше всех. Выбрали из всех.'],['owl','worse',than('owl','worse','fox'),'Сова хуже, чем лиса. Сравнили двоих.'],['frog','the worst',theK('frog','worst'),'Лягушка сегодня слабее всех. Выбрали из всех.']];
$('w').innerHTML=`<h2>Секрет сравнения</h2><p>Сравниваешь двоих: ${B('better than')} или ${B('worse than')}. Выбираешь из всех: ${B('the best')} или ${B('the worst')}.</p>${board(o)}<p class="eng" id="ru"></p><p id="rr"></p>`;
const d=()=>{const v=V[i];$('ru').innerHTML=E(v[2].replace(v[1],`<span class="hl">${v[1]}</span>`));$('rr').textContent=v[3];$('w').querySelectorAll('.board>div').forEach((e,j)=>e.classList.toggle('me',Object.keys(o)[j]==v[0]))};d();
$('w').append(btn('Другое сравнение',()=>{i=(i+1)%4;beep(400+50*i);d();Golos.say(V[i][2])},'alt'),btn('Понятно, к жюри',next))},

do(){const lines=T.cmd.map(([i,p])=>put(i,p));$('w').append(voice(lines,T.ear));const box=el('div','');$('w').append(box);const p={};let cur=null,done=false;
const draw=()=>{box.innerHTML=`<div class="cards c5 gear">${T.its.map(k=>`<button data-o="${k}" class="${cur==k?'sel':''}" ${p[k]||done?'disabled':''} aria-label="${I[k][1]}">${gear(k)}</button>`).join('')}</div><div class="spots">${T.ps.map(s=>`<button data-p="${s}" class="${cur?'on':''}" ${done?'disabled':''} aria-label="${PLACE[s][1]}">${gear(s,'class="pl"')}<div class="got">${T.its.filter(k=>p[k]==s).map(k=>gear(k)).join('')}</div></button>`).join('')}</div>`;
box.querySelectorAll('[data-o]').forEach(e=>e.onclick=()=>{cur=cur==e.dataset.o?null:e.dataset.o;beep(460);clr();draw()});
box.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>{const s=e.dataset.p;clr();let q,mv;if(cur){q=box.querySelector(`[data-o="${cur}"]`).getBoundingClientRect();mv=T.its.filter(k=>p[k]==s||k==cur).indexOf(cur);p[cur]=s;cur=null;Zvuk.tap(300)}else{const k=T.its.filter(k=>p[k]==s).pop();if(!k)return fb(false,'Сначала вещь','Нажми на вещь, потом на место.');delete p[k];beep(260)}draw();if(q)glide(q,box.querySelectorAll(`[data-p="${s}"] .got svg`)[mv])});
if(!done){if(Object.keys(p).length)box.append(el('p','note','Нажми на место, чтобы достать последнюю вещь.'));box.append(btn('Готово',()=>{const got=Object.keys(p);if(!got.length)return fb(false,'Всё ещё на полке','Нажми на вещь, потом на место.');
const extra=got.find(k=>!T.cmd.some(c=>c[0]==k)),wrong=T.cmd.find(c=>p[c[0]]&&p[c[0]]!=c[1]),lack=T.cmd.find(c=>!p[c[0]]);
if(!extra&&!wrong&&!lack){done=true;draw();return win(T.cmd.map(([i,s])=>`${B(I[i][0])}: ${I[i][1]}, ${PLACE[s][1]}.`).join('<br>'))}
if(extra)return lose('Этого не просили',`${B(I[extra][0])} — ${I[extra][1]}. Достань эту вещь и ${T.ear?'послушай':'прочитай'} просьбу ещё раз.`);
if(wrong)return lose('Вещь та, место другое',`${B(PLACE[wrong[1]][0])} значит «${PLACE[wrong[1]][1]}». Туда нужно положить ${B(I[wrong[0]][0])}.`);
lose('Просили ещё кое-что',miss?`Не хватает ${B(I[lack[0]][0])}. Это ${I[lack[0]][1]}.`:`Вещей в просьбе ${T.cmd.length}, а на месте ${got.length}. ${T.ear?'Послушай':'Прочитай'} до конца.`)}))}};draw()},

flip(){let q=false;$('w').innerHTML=`<h2>Секрет вопроса</h2><p>Чтобы спросить, выведи ${B('was')} вперёд.</p><div class="swap" id="ru"></div><p id="rr" style="text-align:center"></p><p>Ответ короткий: ${B('Yes, there was.')} или ${B('No, there wasn’t.')} Слово ${B('wasn’t')} — это ${B('was not')}, «не было».</p>`;
const d=()=>{$('ru').innerHTML=(q?['*Was','there','a storm?']:['There','*was','a storm.']).map(w=>`<span class="tile ${w[0]=='*'?'hot':''}" lang="en">${w.replace('*','')}</span>`).join('');$('rr').textContent=q?'Вопрос: была ли там буря?':'Рассказ: там была буря.';go.textContent=q?'Рассказать':'Спросить'};
const go=btn('',()=>{q=!q;beep(q?620:440);d();Golos.say(q?wasQ('storm'):wasS('storm'))},'alt');d();$('w').append(go,btn('Понятно, к путешественникам',next))},

to(){let i=0;const V=[...TO,...ASK.slice(3,4)];$('w').innerHTML=`<h2>Секрет слова to</h2><p>Кто-то захотел, попробовал, забыл или попросил? Дальше идёт ${B('to')} и простое действие.</p><div class="swap" id="ru"></div><p id="rr" style="text-align:center"></p><p>О прошлом уже сказало первое слово, поэтому действие не меняется.</p>`;
const d=()=>{const x=V[i],a=i<TO.length;$('ru').innerHTML=(a?[cap(x[0])+' '+x[1],'*to '+x[2],x[4]]:['You asked me','*to '+x[0],x[2]]).map(w=>`<span class="tile ${w[0]=='*'?'hot':''}" lang="en">${w.replace('*','')}</span>`).join('');$('rr').textContent=a?x[5]:'Ты попросил меня закрыть палатку.'};d();
$('w').append(btn('Другой пример',()=>{i=(i+1)%V.length;beep(380+40*i);d();Golos.say(i<TO.length?toS(V[i]):askS(V[i]))},'alt'),btn('Понятно, к костру',next))},

end(){const l=L[A.c],sk=SKL[A.c];if(!S.d){S.d=1;save()}const e=sk.map(k=>[k,SK[k],...(S.s[k]||[0,0])]),ok=e.reduce((s,x)=>s+x[2],0),all=e.reduce((s,x)=>s+x[3],0),weak=e.filter(x=>x[3]&&x[2]<x[3]).sort((a,b)=>a[2]/a[3]-b[2]/b[3])[0];
Zvuk.win();party(26);$('w').innerHTML=`<h2>${l.end[0]}</h2><p>${l.end[1]} С первой попытки решено ${ok} из ${all}.</p><div class="res">${e.map(x=>`<span>${x[1]}</span><b>${x[2]} из ${x[3]}</b><div><i style="width:${x[3]?x[2]/x[3]*100:0}%"></i></div>`).join('')}</div><p>${weak?`Стоит потренировать: <b>${weak[1][0].toLowerCase()+weak[1].slice(1)}</b>.`:'Все умения на месте. Можно пройти ещё раз, задания будут другие.'}</p>`;
if(weak)$('w').append(btn('Потренировать',()=>{const p=POOL[weak[0]];train=[0,1,2].map(i=>p[i%p.length]);S.s[weak[0]]=[0,0];ti=0;save();show()}));
$('w').append(btn('На карту',()=>open(-1),weak?'alt':''),btn('Пройти заново',()=>{S=A.L[A.c]={i:0,s:{},d:1};save();show()},'alt'))}};

Zvuk.button($('snd'));$('snd').addEventListener('click',()=>{if(!Zvuk.on)Golos.stop()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)Golos.stop()},{signal:stop.signal});
stop.signal.addEventListener('abort',()=>{clearTimeout(after);Golos.stop()});
$('map').onclick=()=>{beep(520);A.c<0?opt.exit():open(-1)};
const good=p=>p&&p.s&&p.i>=0;
let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch{}
o??=opt.data;if(o&&o.L)L.forEach((l,i)=>{const p=o.L[i];if(good(p)&&p.i<l.st.length)A.L[i]=p});
const c=opt.go=='last'?o&&o.c:opt.go;open(L[c]?c:-1);
window.__t=()=>T;
return()=>A
};
let get=()=>null,stop;
Miry.eng={mount(root,opt={}){root.innerHTML=HTML;stop=new AbortController();get=run(root,opt,stop)},unmount(){stop?.abort()},data:()=>get(),
info:{les:LES,steps:[16,16,16,16],sk:SKL},frazy};
}
