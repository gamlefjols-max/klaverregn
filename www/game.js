{
const $=i=>document.getElementById(i),BLK=new Set([1,3,6,8,10]),isB=m=>BLK.has(m%12);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let store={};try{store=JSON.parse(localStorage.getItem('klaverregn')||'{}')}catch{}
const S=Object.assign({song:'stjerne',mode:'ov',hands:'R',speed:80,size:innerWidth<620?'big':'std',names:'H',metro:'0',pedal:'0',best:{}},store);
const save=()=>{try{localStorage.setItem('klaverregn',JSON.stringify(S))}catch{}};
const nm=m=>S.names=='H'?['C','C♯','D','D♯','E','F','F♯','G','G♯','A','B','H'][m%12]:['C','C♯','D','D♯','E','F','F♯','G','G♯','A','B♭','B'][m%12];

/* ---------- sound: each key is computed once as a struck string ---------- */
let ac,out,bufs={};
function audio(){
 if(!ac){ac=new(window.AudioContext||webkitAudioContext)({latencyHint:'interactive'});
  out=ac.createGain();out.gain.value=.75;const cp=ac.createDynamicsCompressor();cp.threshold.value=-14;cp.ratio.value=4;
  const cv=ac.createConvolver(),wet=ac.createGain(),n=ac.sampleRate*1.1|0,ir=ac.createBuffer(2,n,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**4*.25}
  cv.buffer=ir;wet.gain.value=.16;out.connect(cp);out.connect(cv).connect(wet).connect(cp);cp.connect(ac.destination);warm()}
 if(ac.state!='running')ac.resume()}
function buf(m){
 if(bufs[m])return bufs[m];
 const sr=ac.sampleRate,f=440*2**((m-69)/12),N=sr*3.4|0,b=ac.createBuffer(1,N,sr),d=b.getChannelData(0);
 for(let p=1;p<=14;p++){const fr=p*f*Math.sqrt(1+.0004*p*p);if(fr>9000)break;
  const amp=Math.abs(Math.sin(Math.PI*p/8.3))/p**1.15,tau=(2.6*2**((60-m)/22))/(1+.38*p);
  for(const det of[1,1.0007]){const w=2*Math.PI*fr*det/sr,k=2*Math.cos(w);let a=0,z=Math.sin(-w);
   const r1=Math.exp(-1/(tau*sr)),r2=Math.exp(-1/(tau*.22*sr));let e1=amp*.45,e2=amp*.55;
   for(let i=0;i<N;i++){d[i]+=a*(e1+e2);const nx=k*a-z;z=a;a=nx;e1*=r1;e2*=r2}}}
 let lp=0;for(let i=0;i<sr*.035;i++){lp+=(Math.random()*2-1-lp)*.12;d[i]+=lp*.5*(1-i/(sr*.035))**2}
 let mx=0;for(let i=0;i<N;i++){const v=Math.abs(d[i]);if(v>mx)mx=v}
 for(let i=0;i<N;i++)d[i]*=.8/mx*Math.min(1,i/60)*Math.min(1,(N-i)/4000);
 return bufs[m]=b}
function warm(){const q=[];for(let m=lo;m<=hi;m++)q.push(m);(function go(){if(!q.length)return;buf(q.shift());setTimeout(go,4)})()}
const voices={};
function on(m,v=.8,id='u'){if(!ac)return;const k=id+m;off(m,id,.03);const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf(m);g.gain.value=v*.55;s.connect(g).connect(out);s.start();voices[k]={s,g}}
function off(m,id='u',rel){const k=id+m,v=voices[k];if(!v)return;delete voices[k];const t=ac.currentTime,r=rel||(S.pedal=='1'?.9:.09);v.g.gain.setTargetAtTime(0,t,r);v.s.stop(t+r*7)}
function quiet(){for(const k in voices)if(k[0]=='a')off(+k.slice(1),'a',.05)}
function click(hiP){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=hiP?1500:1000;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g).connect(out);o.start();o.stop(t+.06)}

/* ---------- state ---------- */
let song,notes=[],t=0,playing=false,waiting=false,loop=null,ok=0,wrong=0,miss=0,streak=0,pts=0,lastBeat=-99;
let lo=48,hi=72,W=0,H=0,kw=0,kh=0,ky=0,keys=[],byM={};
const held=new Map(),bad={},lit={},sparks=[];let word=null;
const mine=n=>S.mode!='lyt'&&(S.hands=='B'||S.hands==n.h);
const bps=()=>song.bpm*S.speed/6000;

function range(){
 const wUp=(m,k)=>{while(k){m++;if(!isB(m))k--}return m};
 lo=song.lo;hi=wUp(lo,S.size=='wide'?21:14);
 if(S.size=='big'){const u=notes.filter(n=>S.mode=='lyt'||mine(n)).map(n=>n.m);
  lo=Math.min(...u);hi=Math.max(...u);if(isB(lo))lo--;if(isB(hi))hi++;
  while(keysIn(lo,hi)<8){hi++;if(isB(hi))hi++}}
 lay()}
const keysIn=(a,b)=>{let c=0;for(let m=a;m<=b;m++)if(!isB(m))c++;return c};
function lay(){
 const nW=keysIn(lo,hi);kw=W/nW;kh=Math.round(Math.min(H*.44,kw*4.6));ky=H-kh;keys=[];byM={};let i=0;
 for(let m=lo;m<=hi;m++){let k;
  if(isB(m)){const o={1:-.1,3:.1,6:-.13,8:0,10:.13}[m%12]*kw,w=kw*.58;k={m,b:1,x:i*kw+o-w/2,w,h:kh*.63}}
  else{k={m,b:0,x:i*kw,w:kw,h:kh};i++}
  keys.push(k);byM[m]=k}
 if(ac)warm()}

function load(id){
 song=SONGS.find(s=>s.id==id)||SONGS[2];S.song=song.id;notes=song.notes.map(n=>({...n}));loop=null;save();reset();ui();idle()}
function reset(){seek(-song.bar,true);ok=wrong=miss=streak=pts=0;waiting=false}
function seek(to,all){quiet();t=to;lastBeat=Math.ceil(to)-1;for(const n of notes)if(all||n.s>=to-1e-6){n.hit=n.miss=n.on=n.done=false}else{n.on=n.done=true;n.hit=n.hit||'skip'}
 waiting=false}
function start(){audio();$('go').hidden=true;if(t>=song.len)reset();playing=true;ui();try{navigator.wakeLock?.request('screen').catch(()=>{})}catch{}}
function pause(){playing=false;quiet();notes.forEach(n=>{if(n.on&&!n.done)n.done=true});ui()}
const TXT={lyt:'Læn dig tilbage og se, hvilke tangenter der bliver spillet.',ov:'Noderne venter på dig. Ram den tangent, der lyser.',spil:'Ram tangenten, når noden når klaveret.'};
function idle(){$('go').hidden=false;$('st').hidden=true;$('gt').textContent=song.t;$('gp').textContent=TXT[S.mode];$('gb').textContent='Start'}
const star=n=>[1,2,3].map(i=>`<svg width="34" height="34" viewBox="0 0 24 24" fill="${i<=n?'#ffd23f':'#45474b'}"><path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6l-6.4 3.7 1.6-7.1L1.8 9.4 9 8.6z"/></svg>`).join('');
function finish(){
 playing=false;quiet();
 if(S.mode=='lyt'){reset();ui();idle();$('gb').textContent='Hør igen';return}
 const acc=ok/Math.max(1,ok+wrong+miss),n=acc>=.95?3:acc>=.8?2:acc>=.5?1:0,p=Math.round(acc*100);
 if(S.mode=='spil'&&n>(S.best[song.id]||0)){S.best[song.id]=n;save()}
 $('go').hidden=false;$('st').hidden=false;$('st').innerHTML=star(n);
 $('gt').textContent=`${p}% rigtigt`;
 $('gp').textContent=`${ok} ramt, ${S.mode=='spil'?miss+' missede, ':''}${wrong} forkerte tryk.`+(S.mode=='spil'?` ${pts} point.`:n==3?' Prøv nu i Spil.':'');
 $('gb').textContent='Igen';reset();ui()}

/* ---------- playing ---------- */
function press(m){
 audio();on(m);lit[m]=1;if(!playing||S.mode=='lyt')return;
 const b=bps(),win=.3*b,lead=.4*b;let c=null;
 for(const n of notes){if(n.m!=m||n.hit||n.miss||!mine(n))continue;const e=n.s-t;if(S.mode=='ov'?e<lead:Math.abs(e)<win){c=n;break}}
 if(c){c.hit='ja';ok++;streak++;const e=Math.abs(c.s-t)/b;let w='';
  if(S.mode=='spil'){const q=e<.09?3:e<.18?2:1;pts+=q*50+Math.min(streak,20)*5;w=['','Lige ved','Godt','Perfekt'][q]}
  if(w)word={w,x:byM[m].x+byM[m].w/2,a:1};
  if(!calm)for(let i=0;i<12;i++)sparks.push({x:byM[m].x+byM[m].w*Math.random(),y:ky,vx:(Math.random()-.5)*160,vy:-90-Math.random()*220,a:1,h:c.h});
  lit[m]=c.h}
 else{wrong++;streak=0;bad[m]=performance.now()}}
function lift(m){off(m);delete lit[m]}

function step(dt){
 let nt=t+dt*bps();waiting=false;
 if(S.mode=='ov'){const n=notes.find(n=>!n.hit&&mine(n));if(n&&nt>=n.s){nt=Math.max(t,n.s);waiting=true}}
 t=nt;
 for(const n of notes){if(n.s>t)break;
  if(!mine(n)){
   if(!n.on&&(!waiting||n.s<t-1e-6)){n.on=true;on(n.m,n.h=='L'?.5:.65,'a')}
   if(n.on&&!n.done&&t>=n.s+n.d*.96){n.done=true;off(n.m,'a')}}
  else if(S.mode=='spil'&&!n.hit&&!n.miss&&t>n.s+.3*bps()){n.miss=true;miss++;streak=0}}
 const bt=Math.floor(t+1e-6);if(bt>lastBeat&&!waiting){lastBeat=bt;if(S.metro=='1'||(t<0&&S.mode=='spil'))click(((bt%song.bar)+song.bar)%song.bar==0)}
 if(loop&&t>=loop[1]&&!waiting){seek(loop[0]-1);for(const n of notes)if(n.s<loop[0]-1e-6){n.on=n.done=true;n.hit='skip'}}
 else if(t>song.len+.5)finish()}

/* ---------- drawing ---------- */
const c=$('c'),g=c.getContext('2d'),rc=$('roll'),rg=rc.getContext('2d');let dpr=1;
const COL={R:['#8be02c','#56a512','#d6ffa0'],L:['#55b0ff','#1f74c4','#c9e6ff']};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,Math.max(h,1),r)};
function size(){dpr=Math.min(devicePixelRatio||1,2);const r=c.getBoundingClientRect();W=r.width;H=r.height;c.width=W*dpr;c.height=H*dpr;rc.width=rc.clientWidth*dpr;rc.height=rc.clientHeight*dpr;if(song)range()}
function draw(now,dt){
 g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#2a2b2e';g.fillRect(0,0,W,ky);
 for(const k of keys){
  if(k.b){g.fillStyle='#232427';g.fillRect(k.x,0,k.w,ky)}}
 g.lineWidth=1;for(const k of keys)if(!k.b&&(k.m%12==0||k.m%12==5)){g.strokeStyle=k.m%12?'#38393d':'#56585d';g.beginPath();g.moveTo(k.x+.5,0);g.lineTo(k.x+.5,ky);g.stroke()}
 const secs=3.4,ppb=ky/(secs*song.bpm/60),next=notes.find(n=>!n.hit&&!n.miss&&mine(n));
 g.font='500 13px Jost,sans-serif';g.textAlign='left';
 for(let b=Math.max(0,Math.floor(t/song.bar));b*song.bar<song.len;b++){const y=ky-(b*song.bar-t)*ppb;if(y<0)break;if(y>ky)continue;g.strokeStyle='#ffffff1c';g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();g.fillStyle='#ffffff66';g.fillText(b+1,6,y-5)}
 const live={},hint={};g.save();g.beginPath();g.rect(0,0,W,ky);g.clip();g.textAlign='center';
 for(const pass of[0,1])for(const n of notes){const k=byM[n.m];if(!k||!!pass!=!!k.b)continue;
  const y1=ky-(n.s-t)*ppb,y0=y1-n.d*ppb+3;if(y1<0||y0>ky)continue;
  const C=COL[n.h],w=k.b?k.w*.96:k.w*.74,x=k.x+(k.w-w)/2,auto=S.mode!='lyt'&&!mine(n);
  g.globalAlpha=n.miss?.25:auto?.38:1;
  const gr=g.createLinearGradient(x,0,x+w,0);gr.addColorStop(0,C[k.b?1:0]);gr.addColorStop(1,k.b?(n.h=='R'?'#3d7a0a':'#15548f'):C[1]);
  g.fillStyle=gr;rr(x,y0,w,y1-y0,Math.min(9,w/4));g.fill();g.strokeStyle=C[2];g.lineWidth=1.5;g.stroke();
  if(S.names!='0'&&y1-y0>16){const f=Math.min(22,w*.46);g.font=`600 ${f}px Jost,sans-serif`;g.fillStyle=k.b?'#fff':'#10210a';g.fillText(nm(n.m),x+w/2,Math.min(y1,ky)-7)}
  g.globalAlpha=1;
  if(t>=n.s&&t<n.s+n.d*.96&&(n.on&&!n.done))live[n.m]=n.h}
 if(waiting&&next)for(const n of notes)if(!n.hit&&mine(n)&&Math.abs(n.s-next.s)<1e-6)hint[n.m]=n.h;
 for(const m in live)glow(byM[m],live[m]);for(const m in lit)if(COL[lit[m]])glow(byM[m],lit[m]);
 for(let i=sparks.length;i--;){const p=sparks[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;p.a-=dt*1.8;if(p.a<=0){sparks.splice(i,1);continue}g.globalAlpha=p.a;g.fillStyle=COL[p.h][2];g.fillRect(p.x,p.y,3.5,3.5)}
 g.globalAlpha=1;g.restore();
 /* keyboard */
 g.fillStyle='#0c0c0d';g.fillRect(0,ky,W,kh);
 const pulse=calm?.7:.55+.35*Math.sin(now/170);
 for(const pass of[0,1])for(const k of keys){if(!!pass!=!!k.b)continue;
  const m=k.m,dn=live[m]||lit[m],red=bad[m]&&now-bad[m]<350,hc=COL[live[m]]||COL[lit[m]],y=ky+6;
  if(!k.b){const h=k.h-6-(dn?2:7);const q=g.createLinearGradient(0,y,0,y+h);
   if(red){q.addColorStop(0,'#e2606a');q.addColorStop(1,'#c9303c')}else if(hc){q.addColorStop(0,hc[1]);q.addColorStop(1,hc[0])}else if(dn){q.addColorStop(0,'#cfcdc6');q.addColorStop(1,'#dedcd5')}else{q.addColorStop(0,'#d9d7d0');q.addColorStop(.12,'#f7f5ef');q.addColorStop(1,'#fffefa')}
   g.fillStyle='#a19f98';rr(k.x+1,y,k.w-2,k.h-6,[0,0,7,7]);g.fill();
   g.fillStyle=q;rr(k.x+1,y,k.w-2,h,[0,0,7,7]);g.fill();
   if(hint[m]){g.globalAlpha=pulse;g.fillStyle=COL[hint[m]][0];g.fill();g.globalAlpha=1}
   if(S.names!='0'){const f=Math.min(26,k.w*.36);g.textAlign='center';g.fillStyle=hc||red?'#fff':'#55534e';g.font=`600 ${f}px Jost,sans-serif`;g.fillText(nm(m),k.x+k.w/2,y+h-14);if(m==60){g.fillStyle='#b3202a';g.beginPath();g.arc(k.x+k.w/2,y+h-20-f,4,0,7);g.fill()}}}
  else{g.fillStyle='#000a';rr(k.x+3,y,k.w+2,k.h+3,[0,0,6,6]);g.fill();
   g.fillStyle='#050506';rr(k.x,y,k.w,k.h,[0,0,5,5]);g.fill();
   const h=k.h-(dn?5:13),q=g.createLinearGradient(k.x,0,k.x+k.w,0);
   if(red){q.addColorStop(0,'#c9303c');q.addColorStop(1,'#8e1a24')}else if(hc){q.addColorStop(0,hc[0]);q.addColorStop(1,hc[1])}else{q.addColorStop(0,'#4a4b50');q.addColorStop(.2,'#2a2b2f');q.addColorStop(1,'#17181a')}
   g.fillStyle=q;rr(k.x+k.w*.09,y,k.w*.82,h,[0,0,4,4]);g.fill();
   if(hint[m]){g.globalAlpha=pulse;g.fillStyle=COL[hint[m]][0];g.fill();g.globalAlpha=1}
   if(S.names!='0'&&k.w>24){g.textAlign='center';g.fillStyle='#e9e8e4';g.font=`500 ${Math.min(17,k.w*.36)}px Jost,sans-serif`;g.fillText(nm(m),k.x+k.w/2,y+h-9)}}}
 g.fillStyle='#b3202a';g.fillRect(0,ky,W,6);g.fillStyle='#0006';g.fillRect(0,ky+6,W,5);
 /* score */
 if(S.mode!='lyt'&&$('go').hidden){g.textAlign='right';g.fillStyle='#f3f2ee';g.font='600 24px Jost,sans-serif';const tot=ok+wrong+miss;
  g.fillText(S.mode=='spil'?pts+' point':tot?Math.round(ok/tot*100)+'%':'',W-14,30);if(streak>2){g.font='500 17px Jost,sans-serif';g.fillStyle='#c4c3be';g.fillText(streak+' i træk',W-14,53)}}
 if(playing&&t<0&&S.mode!='ov'){g.textAlign='center';g.fillStyle='#fff';g.font='600 90px Jost,sans-serif';g.fillText(Math.ceil(-t),W/2,ky*.5)}
 if(word){word.a-=dt*1.6;if(word.a<=0)word=null;else{g.globalAlpha=Math.min(1,word.a*2);g.textAlign='center';g.fillStyle='#fff';g.font='600 22px Jost,sans-serif';g.fillText(word.w,Math.max(45,Math.min(W-45,word.x)),ky-40-(1-word.a)*30);g.globalAlpha=1}}
 mini()}
function glow(k,h){if(!k)return;const x=k.x+k.w/2,r=k.w*1.1,q=g.createRadialGradient(x,ky,0,x,ky,r);q.addColorStop(0,COL[h][2]);q.addColorStop(.35,COL[h][0]+'88');q.addColorStop(1,COL[h][0]+'00');g.fillStyle=q;g.fillRect(x-r,ky-r,r*2,r)}
function mini(){const w=rc.width,h=rc.height,L=song.len;rg.clearRect(0,0,w,h);
 if(loop){rg.fillStyle='#ffffff2e';rg.fillRect(loop[0]/L*w,0,(loop[1]-loop[0])/L*w,h)}
 let a=127,b=0;for(const n of notes){a=Math.min(a,n.m);b=Math.max(b,n.m)}
 for(const n of notes){rg.fillStyle=n.miss?'#e2606a':COL[n.h][n.s+n.d<=t?1:0];rg.fillRect(n.s/L*w,(1-(n.m-a+1)/(b-a+2))*h,Math.max(2,n.d/L*w-2),Math.max(2,h/14))}
 rg.fillStyle='#fff';rg.fillRect(Math.max(0,t)/L*w-1,0,2*dpr,h)}
let last=0;function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(playing)step(dt);draw(now,dt);requestAnimationFrame(frame)}

/* ---------- fingers ---------- */
const at=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top-ky;if(y<0)return null;
 for(const k of keys)if(k.b&&y<k.h+6&&x>=k.x&&x<k.x+k.w)return k.m;
 for(const k of keys)if(!k.b&&x>=k.x&&x<k.x+k.w)return k.m;return null};
const drop=e=>{const m=held.get(e.pointerId);held.delete(e.pointerId);if(m!=null&&![...held.values()].includes(m))lift(m)};
c.addEventListener('pointerdown',e=>{e.preventDefault();const m=at(e);if(m==null)return;try{c.setPointerCapture(e.pointerId)}catch{}held.set(e.pointerId,m);press(m)});
c.addEventListener('pointermove',e=>{if(!held.has(e.pointerId))return;const m=at(e),o=held.get(e.pointerId);if(m==null||m==o)return;
 /* slide only when the finger is clearly on the next key, so a rolling fingertip is not a mistake */
 const k=byM[o],x=e.clientX-c.getBoundingClientRect().left,far=kw*.3;if(x>k.x-far&&x<k.x+k.w+far)return;drop(e);held.set(e.pointerId,m);press(m)});
for(const v of['pointerup','pointercancel','lostpointercapture'])c.addEventListener(v,drop);
c.addEventListener('contextmenu',e=>e.preventDefault());c.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
const PC=['KeyZ','KeyS','KeyX','KeyD','KeyC','KeyV','KeyG','KeyB','KeyH','KeyN','KeyJ','KeyM','KeyQ','Digit2','KeyW','Digit3','KeyE','KeyR','Digit5','KeyT','Digit6','KeyY','Digit7','KeyU','KeyI'];
const pcm=e=>{const i=PC.indexOf(e.code),m=Math.ceil(lo/12)*12+i-(lo%12>4?12:0);return i<0||!byM[m]?null:m},pcd={};
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code=='Space'&&e.target.tagName!='BUTTON'){e.preventDefault();$('play').click();return}if(e.repeat)return;const m=pcm(e);if(m!=null){pcd[e.code]=m;press(m)}});
addEventListener('keyup',e=>{const m=pcd[e.code];if(m!=null){delete pcd[e.code];lift(m)}});
addEventListener('blur',()=>{for(const m in lit)lift(+m);held.clear()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){pause();for(const m in lit)lift(+m)}});

/* ---------- controls ---------- */
function ui(){$('ttl').textContent=song.t;$('spd').textContent=S.speed+'%';$('pi').setAttribute('d',playing?'M4 2h5v18H4zM13 2h5v18h-5z':'M5 2l15 9-15 9z');$('play').setAttribute('aria-label',playing?'Pause':'Afspil');$('loop').setAttribute('aria-pressed',!!loop);
 for(const i of['mode','hands','size','names','metro','pedal'])for(const b of $(i).children)b.setAttribute('aria-pressed',b.dataset.v==S[i]);$('hands').style.opacity=S.mode=='lyt'?.4:1}
for(const i of['mode','hands','size','names','metro','pedal'])$(i).addEventListener('click',e=>{const v=e.target.closest('button')?.dataset.v;if(!v||v==S[i])return;S[i]=v;save();
 if(i=='mode'||i=='hands'){playing=false;reset();idle()}range();ui()});
const spd=d=>{S.speed=Math.max(20,Math.min(150,S.speed+d));save();ui()};
$('slow').onclick=()=>spd(-10);$('fast').onclick=()=>spd(10);
$('play').onclick=()=>playing?pause():start();$('gb').onclick=start;
$('rew').onclick=()=>{reset();if(loop)seek(loop[0]-1);if(!playing)idle()};
$('loop').onclick=()=>{if(loop)loop=null;else{const a=Math.max(0,Math.min(Math.floor((t+1e-6)/song.bar),Math.ceil(song.len/song.bar)-4))*song.bar;loop=[a,Math.min(a+4*song.bar,song.len)]}ui()};
const jump=e=>{const b=Math.floor((e.clientX-rc.getBoundingClientRect().left)/rc.clientWidth*song.len/song.bar)*song.bar;loop=null;seek(Math.max(0,b)-(playing?1:0));$('go').hidden=true;ui()};
rc.addEventListener('pointerdown',jump);
function lib(){if(playing)pause();
 $('songs').innerHTML=SONGS.map(s=>{const a=Math.min(...s.notes.map(n=>n.m)),b=Math.max(...s.notes.map(n=>n.m)),q=32;
  return`<button data-id="${s.id}" class="${s==song?'on':''}"><svg viewBox="0 0 ${q} 30" preserveAspectRatio="none" aria-hidden="true">${s.notes.filter(n=>n.s<q).map(n=>`<rect x="${n.s+.1}" y="${26-(n.m-a)/(b-a)*23}" width="${n.d-.2}" height="1.6" fill="${COL[n.h][0]}"/>`).join('')}</svg><div><b>${s.t}</b><small><span>${s.by}</span></small><small><span>Niveau ${s.lv} af 5</span><span style="color:#ffd23f">${'★'.repeat(S.best[s.id]||0)}</span></small></div></button>`}).join('');
 $('lib').showModal();$('lib').scrollTop=0}
$('pick').onclick=$('gl').onclick=lib;
$('songs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;playing=false;load(b.dataset.id);range();$('lib').close()});
$('more').onclick=()=>{if(playing)pause();$('set').showModal()};
for(const b of document.querySelectorAll('.x'))b.onclick=()=>b.closest('dialog').close();
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target==d)d.close()});
$('full').onclick=()=>{$('set').close();const f=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();f?.catch?.(()=>{})};
load(S.song);const ro=new ResizeObserver(size);ro.observe(c);size();requestAnimationFrame(frame);
window.__k={get t(){return t},get notes(){return notes},get byM(){return byM},get ky(){return ky},get s(){return{ok,wrong,miss,playing,waiting,lo,hi,kw,kh}},S};
}
