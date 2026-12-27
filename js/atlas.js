const $=i=>document.getElementById(i),cv=$('ciel'),g=cv.getContext('2d'),rad=Math.PI/180,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NIV={t:['#f2c66d','dans un texte'],r:['#8fc7e8','selon une tradition'],h:['#7fd6b0','constat historique']};
const PT={isr:[31.8,35.2],mec:[21.4,39.8],gre:[37.7,22.7],rom:[41.9,12.5],egy:[29.9,31.2],sca:[59.9,17.6],mes:[31.3,45.6]};
const GROUPES={isr:['Abraham','Sara','Agar','Ismaël','Isaac','Jacob','Joseph (fils de Jacob)','Moïse','Aaron','Josué','David','Salomon','Jésus','Marie','Joseph (époux de Marie)','Jean-Baptiste'],mec:['Muhammad','Khadija','Fatima','Ali'],gre:['Zeus','Héra','Cronos','Rhéa','Gaïa','Ouranos','Athéna','Apollon','Arès','Aphrodite'],rom:['Jupiter'],egy:['Geb','Nout','Osiris','Isis','Seth','Horus','Anubis'],sca:['Odin','Frigg','Thor','Baldr','Loki'],mes:['Inanna','Ishtar']};
const ou=n=>PT[Object.keys(GROUPES).find(k=>GROUPES[k].includes(n))];
const DEPART={'Israël et Juda':['Abraham','Moïse','David'],'Christianisme':['Jésus'],'Islam':['Muhammad'],'Grèce':['Zeus'],'Égypte':['Osiris'],'Scandinavie':['Odin'],'Mésopotamie':['Inanna']};
const SIEGE={'Judaïsme':PT.isr,'Christianisme':PT.rom,'Islam':PT.mec,'Mésopotamie':PT.mes,'Bible':PT.isr,'Coran':PT.mec,'Histoire':PT.isr};
let W,H,year=2026,sel={},items=[],view={lat:10,lon:0,z:.5},goal={lat:30,lon:40,z:1.35};
const stars=Array.from({length:600},()=>[Math.random(),Math.random(),Math.random()]);
const an=y=>y<0?`${-y} av. n. è.`:`${y}`;
function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
function vol(p,z){goal={lat:p[0],lon:view.lon+((p[1]-view.lon+540)%360-180),z}}
function show(s){sel=s;items=[];const p=$('panel');let h='';
if(s.lieu!=null){const l=LIEUX[s.lieu];vol([l[1],l[2]],2);h=`<h3>${l[0]}</h3><p>${l[5]}</p><p class="m">Repère : ${an(l[3])} · certitude : ${l[4]}</p><div class="row">${(DEPART[l[0]]||[]).map(n=>`<button data-f="${n}">${n}</button>`).join('')||'<span class="m">Aucune figure intégrée ici pour l’instant.</span>'}</div>`}
if(s.fig){const l=LIENS.filter(e=>e[0]==s.fig||e[2]==s.fig),v=[...new Set(l.map(e=>e[0]==s.fig?e[2]:e[0]))];vol(ou(s.fig),1.5);
items=[{n:s.fig,ring:null},...v.map((n,i)=>({n,ring:i*6.283/v.length-1.571,fn:()=>show({fig:n})}))];
h=`<h3>${s.fig}</h3>`+l.map(e=>`<div class="lien" style="border-color:${NIV[e[3]][0]}"><p>${e[0]} <b>${e[1]}</b>${e[1].endsWith('’')?'':' '}${e[2]}</p><p class="m">${NIV[e[3]][1]} · ${e[4]}</p></div>`).join('')}
if(s.cmp!=null){if(s.cmp<0)h='<h3>Comparer sur la planète</h3><div class="row">'+COMPARER.map((c,i)=>`<button data-c="${i}">${c[0]}</button>`).join('')+'</div>';else{const c=COMPARER[s.cmp];vol([31,32],1.6);items=c[1].map(v=>({n:v[0],geo:SIEGE[v[0]]}));h=`<h3>${c[0]}</h3>`+c[1].map(v=>`<p><b>${v[0]} :</b> ${v[1]}</p>`).join('')}}
if(!h){LIEUX.forEach((l,i)=>{if(l[3]<=year)items.push({n:l[0],geo:[l[1],l[2]],fn:()=>show({lieu:i})})})}
if(s.lieu!=null){const l=LIEUX[s.lieu];items=[{n:l[0],geo:[l[1],l[2]]}]}
p.innerHTML=h;p.hidden=!h;p.scrollTop=0;$('retour').hidden=!h;
p.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>show({fig:b.dataset.f}));p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>show({cmp:+b.dataset.c}));
$('labels').innerHTML='';items.forEach(o=>{o.el=document.createElement('button');o.el.textContent=o.n;o.el.onclick=o.fn;$('labels').append(o.el)})}
function frame(t){const k=calm?1:.07;for(const i in view)view[i]+=(goal[i]-view[i])*k;
const top=$('hud').offsetHeight,p=$('panel'),wide=W>=900,aw=wide&&!p.hidden?W-400:W,ah=(!wide&&!p.hidden?H-p.offsetHeight:H)-top,cx=aw/2,cy=top+ah/2,R=Math.min(aw,ah)*.43*view.z;
const proj=(a,o,up=1)=>{const f=a*rad,d=(o-view.lon)*rad,q=view.lat*rad;let x=Math.cos(f)*Math.sin(d),y=Math.cos(q)*Math.sin(f)-Math.sin(q)*Math.cos(f)*Math.cos(d);const v=Math.sin(q)*Math.sin(f)+Math.cos(q)*Math.cos(f)*Math.cos(d)>0;if(!v){const n=Math.hypot(x,y)||1;x/=n;y/=n}return[cx+x*R*up,cy-y*R*up,v]};
const disc=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()};
if(window.terre3d&&terre3d(view,cx,cy,R,calm?0:t))g.clearRect(0,0,W,H);else{g.fillStyle='#050819';g.fillRect(0,0,W,H);for(const s of stars){g.fillStyle=`rgba(225,228,255,${.2+s[2]*.6})`;g.fillRect((s[0]*W-view.lon*s[2]*2+W*9)%W,s[1]*H,s[2]*1.8,s[2]*1.8)}
let q=g.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.25);q.addColorStop(0,'#5aa8ff66');q.addColorStop(1,'#5aa8ff00');disc(R*1.25,q);
q=g.createRadialGradient(cx-R*.4,cy-R*.4,R*.05,cx,cy,R);q.addColorStop(0,'#3577c2');q.addColorStop(1,'#08152f');disc(R,q);
g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();g.fillStyle='#4c8f6c';for(const a of TERRE){const s=a.map(([o,f])=>proj(f,o));if(!s.some(v=>v[2]))continue;g.beginPath();s.forEach(v=>g.lineTo(v[0],v[1]));g.fill()}
q=g.createRadialGradient(cx-R*.4,cy-R*.4,R*.3,cx,cy,R*1.1);q.addColorStop(0,'#0000');q.addColorStop(1,'#000a');disc(R,q);g.restore();}
const trace=(pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();let on=false;for(const v of pts){if(v[2])on?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]);on=v[2]}g.stroke()};
for(let a=-60;a<=60;a+=30)trace(Array.from({length:73},(_,i)=>proj(a,i*5-180)),'#ffffff18',1);
for(let o=-180;o<180;o+=30)trace(Array.from({length:37},(_,i)=>proj(i*5-90,o)),'#ffffff18',1);
if(!sel.fig&&!sel.br)ROUTES.forEach(([a,b,y],j)=>{if(y>year)return;const at=u=>proj(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,1+.1*Math.sin(Math.PI*u));trace(Array.from({length:31},(_,i)=>at(i/30)),'#f2c66dcc',2);const d=at(calm?1:(t/2500+j*.14)%1);if(d[2]){g.fillStyle='#fff';g.fillRect(d[0]-2,d[1]-2,4,4)}});
const rx=Math.min(aw*.34,280),ry=Math.min(ah*.4,230),pos=o=>o.geo?proj(...o.geo):o.ring==null?[cx,cy,true]:[cx+Math.cos(o.ring)*rx,cy+Math.sin(o.ring)*ry,true];
if(sel.fig||sel.br){disc(R,'#05081999');const par={};items.forEach(o=>par[o.n]=pos(o));
(sel.br?sel.liens:LIENS.filter(e=>e[0]==sel.fig||e[2]==sel.fig)).forEach(e=>{const a=par[e[0]],b=par[e[2]];trace([[...a.slice(0,2),1],[...b.slice(0,2),1]],NIV[e[3]][0],2);const m=[a[0]+(b[0]-a[0])*.68,a[1]+(b[1]-a[1])*.68],r=Math.atan2(b[1]-a[1],b[0]-a[0]);g.fillStyle=NIV[e[3]][0];g.beginPath();for(const d of [0,2.5,-2.5])g.lineTo(m[0]+Math.cos(r+d)*8,m[1]+Math.sin(r+d)*8);g.fill()})}
const pris=[];for(const o of items){let[x,y,v]=pos(o);o.el.hidden=!v;if(!v)continue;if(o.geo){g.fillStyle='#fff';g.beginPath();g.arc(x,y,4,0,7);g.fill();y+=6}else y-=12;
const w=o.el.offsetWidth,h=o.el.offsetHeight;let l=Math.max(4,Math.min(aw-w-4,x-w/2));const y0=y;for(let n=1;n<24&&pris.some(b=>l<b[0]+b[2]&&l+w>b[0]&&y<b[1]+b[3]&&y+h>b[1]);n++)y=y0+(n%2?1:-1)*Math.ceil(n/2)*(h+4);if(o.geo&&Math.abs(y-y0)>2){const d=pos(o);g.strokeStyle='#ffffff99';g.lineWidth=1;g.beginPath();g.moveTo(d[0],d[1]);g.lineTo(l+w/2,y+(y<d[1]?h:0));g.stroke()}pris.push([l,y,w,h]);o.el.style.transform=`translate(${l}px,${y}px)`}
requestAnimationFrame(frame)}
function temps(y){year=+y;$('an').textContent=an(year);show({})}
let drag;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]};
cv.onpointermove=e=>{if(!drag)return;view.lon-=(e.clientX-drag[0])*.3/view.z;view.lat=Math.max(-80,Math.min(80,view.lat+(e.clientY-drag[1])*.3/view.z));goal={...view};drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
cv.addEventListener('wheel',e=>{e.preventDefault();goal.z=Math.max(.7,Math.min(5,goal.z*Math.exp(-e.deltaY*.001)))},{passive:false});
let pince=0;cv.addEventListener('touchmove',e=>{if(e.touches.length<2)return;drag=null;const[a,b]=e.touches,d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pince)goal.z=Math.max(.7,Math.min(5,goal.z*d/pince));pince=d});cv.addEventListener('touchend',()=>pince=0);
$('retour').onclick=()=>{goal={lat:30,lon:40,z:1.35};show({})};$('cmp').onclick=()=>show({cmp:-1});$('frise').oninput=e=>temps(e.target.value);
addEventListener('resize',size);size();show({});requestAnimationFrame(frame);
