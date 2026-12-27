const $=i=>document.getElementById(i),cv=$('sky'),x=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,NAMES=Object.keys(V);
let W,HH,at=null,item=null,part=0,free=false,kick=0,prev=JSON.stringify(D.a),cam={x:0,y:0,z:.02},goal=cam;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;HH=innerHeight;cv.width=W*d;cv.height=HH*d;x.setTransform(d,0,0,d,0,0)}
const cache={};
function sprite(col,arms){const key=col+arms;if(cache[key])return cache[key];
const c=document.createElement('canvas');c.width=c.height=640;const g=c.getContext('2d');g.translate(320,320);g.globalCompositeOperation='lighter';
const q=g.createRadialGradient(0,0,0,0,0,300);q.addColorStop(0,'#fff');q.addColorStop(.06,col);q.addColorStop(.3,col+'30');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(-320,-320,640,640);
for(let i=0;i<5000;i++){const r=Math.pow(Math.random(),.65)*300,a=r*.022+(i%arms)*6.283/arms+(Math.random()-.5)*(.4+40/(r+30));g.globalAlpha=Math.random()*(1-r/320);g.fillStyle=i%6?col:'#ffffff';const s=Math.random()<.02?3:1.4;g.fillRect(Math.cos(a)*r,Math.sin(a)*r,s,s)}
return cache[key]=c}
const short=['Dieu personnel','Intelligence','Conscience','Fondement','Régression','Fait brut','Inaccessible','Multivers','Origine inconnue'];
const milky=document.createElement('canvas');milky.width=milky.height=1600;
{const g=milky.getContext('2d'),n=()=>Math.random()+Math.random()+Math.random()-1.5;g.translate(800,800);g.rotate(-.9);g.globalCompositeOperation='lighter';
for(let i=0;i<70;i++){const px=(Math.random()-.5)*1600,py=n()*140,r=60+Math.random()*180,c=['#6a4cc0','#2f6fb0','#a8527a','#b8904a'][i%4],q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,c+'1c');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(px-r,py-r,r*2,r*2)}
for(let i=0;i<18000;i++){g.fillStyle=`rgba(230,225,255,${Math.random()*.65})`;const s=Math.random()<.008?2.6:1;g.fillRect((Math.random()-.5)*2200,n()*(i%3?170:750),s,s)}}
const POS=[[-1300,-2600],[1300,-2000],[-1300,-300],[1300,400],[-1300,2000],[1300,2700],[-1200,3900],[1300,4500]],HUE=['#f2c66d','#b59cff','#8fc7e8','#7fd6b0','#ef8d9c','#d9d3ff','#9fe0e8','#f0b27a'];
const hubs=NAMES.map((n,p)=>({p,n,x:POS[p][0],y:POS[p][1],r:750}));
const ring=(p,l,R,r)=>l.map((n,k)=>{const a=k*6.283/l.length-1.571;return{p,k,n,x:POS[p][0]+Math.cos(a)*R,y:POS[p][1]+Math.sin(a)*R,r}});
const kids=[ring(0,S.map(s=>s[1]),850,190),ring(1,short,850,200),ring(2,['Voulu','Sans intention'],500,300),ring(3,F.map(f=>f[0]),700,190),ring(4,['L’horloger','Le sol','Deux univers','La multitude'],650,170),ring(5,['Mon carnet'],0,420),ring(6,['Expériences'],0,420),ring(7,ARGS.map(a=>a[0]),700,180)];
const planets=['La thèse','L’objection','La réplique','La limite'].map((n,k)=>({n,k}));
const mk=(o,fn)=>{o.el=document.createElement('button');o.el.className='lbl';o.el.textContent=o.n;o.el.onclick=fn;$('labels').append(o.el)};
hubs.forEach(h=>mk(h,()=>go(h.p,null)));
kids.flat().forEach(o=>mk(o,()=>go(o.p,o.p==0||o.p==1||o.p==3||o.p==7?o.k:null)));
planets.forEach(o=>mk(o,()=>{part=o.k;draw()}));
function go(p,i){at=p;item=i;part=0;free=false;if(p!=null){tab=NAMES[p];if(p==0&&i!=null)sel=i}draw();$('panel').scrollTop=0}
function look(o){
if(o.p==0){const v=D.a[o.k];return[{o:'#f2c66d',d:'#8fc7e8',n:'#ef8d9c'}[v]||'#8a7fd6',v?1:.75,1]}
if(o.p==1){const n=conflicts(H[o.k]).length;return[n?'#8a7fd6':'#f2c66d',1/(1+n*.7),1/(1+n*.25)]}
if(o.p==2){const v=O[D.o][2][D.i],w=v=='='?0:(v=='+')==(o.k==0)?1:-1;return[o.k?'#8fc7e8':'#f2c66d',.7+w*.3,1+w*.35]}
if(o.p==4)return[D.r[o.k]!=null?'#f2c66d':HUE[4],D.r[o.k]!=null?1:.6,1];
return[HUE[o.p],1,1]}
function area(){const p=$('panel');if(p.hidden)return[W,HH,W/2,HH/2+15];if(W>=900)return[W-440,HH,(W-440)/2,HH/2];const h=HH-p.offsetHeight;return[W,h,W/2,h/2+25]}
function fit(l,w,h,px,py){const X=l.map(o=>o.x),Y=l.map(o=>o.y),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);return{x:(a+b)/2,y:(c+d)/2,z:Math.min(w/(b-a+px),h/(d-c+py))}}
function aim(w,h){if(free)return;
if(performance.now()<kick)goal=fit(kids[0],w,h,600,600);
else if(at==null)goal=fit(hubs,w,h,1500,1900);
else if(item!=null){const o=kids[at][item];goal={x:o.x,y:o.y,z:Math.min(w,h)/(at==0?720:520)}}
else goal=at==5||at==6?{x:POS[at][0],y:POS[at][1],z:Math.min(w,h)/1100}:fit(kids[at],w,h,600,600)}
function frame(t){const[w,h,cx,cy]=area();aim(w,h);
const dist=Math.hypot(goal.x-cam.x,goal.y-cam.y),zt=dist>120&&!free?Math.min(goal.z,Math.min(w,h)/(dist*1.5)):goal.z,k=calm?1:.055;
cam={x:cam.x+(goal.x-cam.x)*k,y:cam.y+(goal.y-cam.y)*k,z:cam.z*Math.pow(zt/cam.z,Math.min(1,k*1.4))};
const P=o=>[(o.x-cam.x)*cam.z+cx,(o.y-cam.y)*cam.z+cy];
x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#050819';x.fillRect(0,0,W,HH);
const m=Math.max(W,HH)*(1.6+cam.z*.25);x.drawImage(milky,W/2-m/2-cam.x*.012,HH/2-m/2-cam.y*.012,m,m);
x.lineWidth=1;const line=(a,b,c,d)=>{x.strokeStyle=c;x.setLineDash(d);x.beginPath();x.moveTo(...P(a));x.lineTo(...P(b));x.stroke()};
if(at==null)for(let i=1;i<hubs.length;i++)line(hubs[i-1],hubs[i],'#4a4f8a',[3,8]);
if(at==0)for(let i=1;i<7;i++){const on=i<reach();line(kids[0][i-1],kids[0][i],on?'#f2c66d':'#4a4f8a',on?[]:[5,7]);
if(on&&!calm){const a=P(kids[0][i-1]),b=P(kids[0][i]),u=(t/1600+i*.17)%1;x.fillStyle='#fff';x.fillRect(a[0]+(b[0]-a[0])*u-2,a[1]+(b[1]-a[1])*u-2,4,4)}}
x.setLineDash([]);x.globalCompositeOperation='lighter';
const gal=(o,col,a,s,i,show)=>{const[px,py]=P(o),r=o.r*s*cam.z;x.save();x.globalAlpha=a;x.translate(px,py);x.rotate(i*.7);x.scale(1,.55);x.rotate(calm?0:t/(9000+i*600));x.drawImage(sprite(col,2+i%3),-r,-r,r*2,r*2);x.restore();
o.el.hidden=!show;if(show)o.el.style.transform=`translate(${px}px,${py+Math.min(r*.55,110)}px) translateX(-50%)`};
hubs.forEach((o,i)=>gal(o,HUE[i],at==null?.95:.14,1,i,at==null));
kids.flat().forEach((o,i)=>{const[c,a,s]=look(o);gal(o,c,at==null?a*.6:a,s,i,at==o.p&&(item==null||item==o.k))});
const o=at==0&&item!=null?kids[0][item]:null;
planets.forEach(p=>{p.el.hidden=!o;if(!o)return;const a=p.k*1.571+.6,[px,py]=P({x:o.x+Math.cos(a)*290,y:o.y+Math.sin(a)*230}),r=part==p.k?17:11;
x.globalCompositeOperation='source-over';x.globalAlpha=1;const q=x.createRadialGradient(px-r/3,py-r/3,1,px,py,r);q.addColorStop(0,'#fff');q.addColorStop(.4,HUE[(p.k+1)%5]);q.addColorStop(1,'#101338');x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,7);x.fill();
p.el.style.transform=`translate(${px}px,${py+r+2}px) translateX(-50%)`;p.el.setAttribute('aria-pressed',part==p.k)});
requestAnimationFrame(frame)}
const base=draw;
draw=()=>{if(at!=null&&NAMES[at]!=tab){at=NAMES.indexOf(tab);item=at==0?sel:null}
base();const a=JSON.stringify(D.a);if(a!=prev&&!calm)kick=performance.now()+1700;prev=a;
const v=$('v');$('panel').hidden=at==null;$('back').hidden=at==null;$('where').textContent=at==null?'Dieu existe-t-il ?':NAMES[at];
const only=f=>[...v.children].forEach(e=>e.hidden=!f(e));
if(at==0){if(item==null)only(e=>e.matches('.box'));else{const s=S[sel];v.innerHTML=`<h3>${s[0]}</h3><p class="m">${planets[part].n}</p><p>${s[2+part]}</p><div class="row">${['o','d','n'].map(k=>btn(L[k],D.a[sel]==k,`D.a[${sel}]='${k}';save();draw()`)).join('')}</div>${sel<6?btn('Galaxie suivante',false,`go(0,${sel+1})`):btn('Voir les hypothèses',false,'go(1,null)')}`}}
if(at==1||at==3||at==7){const l=[...v.querySelectorAll('article')],y=item==null?null:at!=1?l[item]:l.find(e=>e.querySelector('h3').textContent==H[item][0]);only(e=>y?e==y:!e.matches('article'));if(y&&y.querySelector('details'))y.querySelector('details').open=true}paths(v)};
function zoom(f){cam.z=Math.max(.04,Math.min(3,cam.z*f));goal={...cam};free=true}
const pts=new Map();
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY])};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const n=[e.offsetX,e.offsetY];
if(pts.size==1){free=true;cam.x-=(n[0]-p[0])/cam.z;cam.y-=(n[1]-p[1])/cam.z;goal={...cam}}else{const q=[...pts].find(v=>v[0]!=e.pointerId)[1];zoom(Math.hypot(n[0]-q[0],n[1]-q[1])/(Math.hypot(p[0]-q[0],p[1]-q[1])||1))}pts.set(e.pointerId,n)};
cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0012))},{passive:false});
$('back').onclick=()=>item!=null?go(at,null):go(null,null);
addEventListener('keydown',e=>{if(e.key=='Escape'&&at!=null)$('back').click()});addEventListener('resize',size);size();draw();requestAnimationFrame(frame);
