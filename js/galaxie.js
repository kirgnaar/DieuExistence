const cv=document.getElementById('sky'),x=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,HH;
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;HH=cv.clientHeight;cv.width=W*d;cv.height=HH*d;x.setTransform(d,0,0,d,0,0)}
const cache={};
function sprite(col,arms){const key=col+arms;if(cache[key])return cache[key];
const c=document.createElement('canvas');c.width=c.height=640;const g=c.getContext('2d');g.translate(320,320);g.globalCompositeOperation='lighter';
const q=g.createRadialGradient(0,0,0,0,0,300);q.addColorStop(0,'#fff');q.addColorStop(.06,col);q.addColorStop(.3,col+'30');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(-320,-320,640,640);
for(let i=0;i<5000;i++){const r=Math.pow(Math.random(),.65)*300,a=r*.022+(i%arms)*6.283/arms+(Math.random()-.5)*(.4+40/(r+30));g.globalAlpha=Math.random()*(1-r/320);g.fillStyle=i%6?col:'#ffffff';const s=Math.random()<.02?3:1.4;g.fillRect(Math.cos(a)*r,Math.sin(a)*r,s,s)}
return cache[key]=c}
const short=['Dieu personnel','Intelligence','Conscience','Fondement','Régression','Fait brut','Inaccessible'];
const chainG=['Quelque chose existe',...S.map(s=>s[1])].map((n,k)=>({t:'s',k,n,x:k*430,y:Math.sin(k*1.4)*280,r:150}));
const hypG=H.map((h,k)=>({t:'h',k,n:short[k],x:1500+Math.cos(k*6.283/H.length)*850,y:1650+Math.sin(k*6.283/H.length)*750,r:190}));
const testG=['Voulu','Sans intention'].map((n,k)=>({t:'v',k,n,x:1100+k*800,y:-1300,r:260}));
const all=[...chainG,...hypG,...testG];
function look(o){
if(o.t=='s'){const v=o.k?D.a[o.k-1]:'o';return{col:{o:'#f2c66d',d:'#8fc7e8',n:'#ef8d9c'}[v]||'#8a7fd6',a:v?1:.65,s:tab=='Chaîne'&&o.k==sel+1?1.35:1}}
if(o.t=='h'){const n=conflicts(H[o.k]).length;return{col:n?'#8a7fd6':'#f2c66d',a:1/(1+n*.7),s:1/(1+n*.25)}}
const v=O[D.o][2][D.i],w=v=='='?0:(v=='+')==(o.k==0)?1:-1;return{col:o.k?'#8fc7e8':'#f2c66d',a:.7+w*.3,s:1+w*.35}}
let cam,goal,free=false,kick=0,prev='';
function fit(l){const X=l.map(o=>o.x),Y=l.map(o=>o.y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);return{x:(a+b)/2,y:(c+d)/2,z:Math.min(W/(b-a+460),HH/(d-c+460))}}
function aim(){if(free)return;
if(performance.now()<kick){goal=fit(chainG.slice(0,sel+3));return}
if(tab=='Chaîne'){const o=chainG[sel+1];goal={x:o.x,y:o.y,z:Math.min(W,HH)/540}}
else if(tab=='Hypothèses')goal=fit(hypG);else if(tab=='Le test')goal=fit(testG);else if(tab=='Faits')goal=fit(chainG);
else{goal=fit(all);if(tab=='Récit')goal.z*=3-Math.min(4,D.r.filter(v=>v!=null).length)*.5}}
const stars=Array.from({length:450},()=>[Math.random(),Math.random(),Math.random()]);
const P=o=>[(o.x-cam.x)*cam.z+W/2,(o.y-cam.y)*cam.z+HH/2];
function frame(t){aim();
const dist=Math.hypot(goal.x-cam.x,goal.y-cam.y),zt=dist>80&&!free?Math.min(goal.z,Math.min(W,HH)/(dist*1.5)):goal.z,k=calm?1:.055;
cam.x+=(goal.x-cam.x)*k;cam.y+=(goal.y-cam.y)*k;cam.z*=Math.pow(zt/cam.z,Math.min(1,k*1.4));
x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#050819';x.fillRect(0,0,W,HH);
for(const s of stars){const p=s[2]*.3*cam.z;x.fillStyle=`rgba(220,225,255,${.2+s[2]*.6})`;x.fillRect(((s[0]*W-cam.x*p)%W+W)%W,((s[1]*HH-cam.y*p)%HH+HH)%HH,s[2]*1.8,s[2]*1.8)}
for(let i=1;i<8;i++){const a=P(chainG[i-1]),b=P(chainG[i]),on=i<=reach();x.strokeStyle=on?'#f2c66d':'#4a4f8a';x.setLineDash(on?[]:[5,7]);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();
if(on&&!calm){const u=(t/1600+i*.17)%1;x.fillStyle='#fff';x.fillRect(a[0]+(b[0]-a[0])*u-2,a[1]+(b[1]-a[1])*u-2,4,4)}}
x.globalCompositeOperation='lighter';x.textAlign='center';x.font='15px Newsreader,serif';
all.forEach((o,i)=>{const l=look(o),[px,py]=P(o),r=o.r*l.s*cam.z;if(px<-r||px>W+r||py<-r||py>HH+r)return;
x.save();x.globalAlpha=l.a;x.translate(px,py);x.rotate(i*.7);x.scale(1,.55);x.rotate(calm?0:t/(9000+i*500));x.drawImage(sprite(l.col,2+i%3),-r,-r,r*2,r*2);x.restore();
if(r>15){x.globalAlpha=Math.max(.5,l.a);x.fillStyle='#eae6f5';x.fillText(o.n,px,py+Math.min(r*.6,HH/3)+14)}});
requestAnimationFrame(frame)}
function zoom(f){cam.z=Math.max(.04,Math.min(3,cam.z*f));goal={...cam};free=true}
function go(o){if(o.t=='s'){sel=Math.max(0,o.k-1);tab='Chaîne'}else tab=o.t=='h'?'Hypothèses':'Le test';draw();
if(o.t=='h'){const a=[...document.querySelectorAll('#v article')].find(e=>e.querySelector('h3').textContent==H[o.k][0]);a.querySelector('details').open=true;a.scrollIntoView({block:'center'})}}
const pts=new Map();let moved=0;
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);if(!pts.size)moved=0;pts.set(e.pointerId,[e.offsetX,e.offsetY])};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const n=[e.offsetX,e.offsetY];moved+=Math.hypot(n[0]-p[0],n[1]-p[1]);
if(moved>8){if(pts.size==1){free=true;cam.x-=(n[0]-p[0])/cam.z;cam.y-=(n[1]-p[1])/cam.z;goal={...cam}}else{const q=[...pts].find(v=>v[0]!=e.pointerId)[1];zoom(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(p[0]-q[0],p[1]-q[1])||1))}}pts.set(e.pointerId,n)};
cv.onpointerup=e=>{pts.delete(e.pointerId);if(moved>8)return;const d=o=>Math.hypot(P(o)[0]-e.offsetX,P(o)[1]-e.offsetY),o=[...all].sort((a,b)=>d(a)-d(b))[0];if(d(o)<Math.max(36,o.r*cam.z*.7))go(o)};
cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012))},{passive:false});
document.getElementById('vue').onclick=()=>{free=true;goal=fit(all)};
const base=draw;
draw=()=>{base();free=false;const a=JSON.stringify(D.a);if(prev&&a!=prev&&!calm)kick=performance.now()+1800;prev=a;
if(tab=='Chaîne')document.getElementById('v').insertAdjacentHTML('afterbegin','<div class="row" aria-label="Choisir un saut">'+S.map((s,i)=>btn(i+1,i==sel,`sel=${i};draw()`)).join('')+'</div>')};
addEventListener('resize',size);size();draw();cam=fit(all);goal={...cam};requestAnimationFrame(frame);
